import {
  copyFile,
  lstat,
  mkdir,
  readFile,
  readdir,
  rm,
  writeFile,
} from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cloudflareShards } from './cloudflare-shards.mjs';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, '..');
const sourceDir = path.resolve(process.argv[2] ?? path.join(projectRoot, 'dist'));
const outputDir = path.resolve(
  process.argv[3] ?? path.join(projectRoot, 'cloudflare-dist'),
);
const markerName = '.generated-by-barrelwisdom-cloudflare-split';
const fileBudget = Number(process.env.CF_FILE_BUDGET ?? 18_000);
const zoneName = process.env.CF_ZONE_NAME?.trim() || 'barrelwisdom.com';
const siteHost =
  process.env.CF_SITE_HOST?.trim() || `test.${zoneName}`;

if (outputDir === sourceDir || outputDir.startsWith(`${sourceDir}${path.sep}`)) {
  throw new Error('Cloudflare staging output must not be inside the Astro build directory.');
}

if (!Number.isInteger(fileBudget) || fileBudget < 1 || fileBudget > 20_000) {
  throw new Error('CF_FILE_BUDGET must be an integer between 1 and 20000.');
}

if (
  siteHost.includes('://') ||
  siteHost.includes('/') ||
  zoneName.includes('://') ||
  zoneName.includes('/')
) {
  throw new Error('CF_SITE_HOST and CF_ZONE_NAME must be hostnames without a scheme or path.');
}
if (siteHost !== zoneName && !siteHost.endsWith(`.${zoneName}`)) {
  throw new Error(
    `CF_SITE_HOST must match CF_ZONE_NAME or be a subdomain of CF_ZONE_NAME (for example ${zoneName} or test.${zoneName}).`,
  );
}

function resolveWorkerPrefix() {
  const explicitPrefix = process.env.CF_WORKER_PREFIX?.trim();
  if (explicitPrefix) {
    return explicitPrefix.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
  }
  if (siteHost === zoneName) return 'barrelwisdom';
  const subdomain = siteHost
    .slice(0, -`.${zoneName}`.length)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `barrelwisdom-${subdomain}`;
}

const workerPrefix = resolveWorkerPrefix();
if (!workerPrefix) {
  throw new Error('Could not resolve a valid Cloudflare Worker name prefix.');
}

async function collectFiles(directory, relativeDirectory = '') {
  const entries = await readdir(path.join(directory, relativeDirectory), {
    withFileTypes: true,
  });
  const files = [];

  for (const entry of entries) {
    const relativePath = path.posix.join(relativeDirectory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectFiles(directory, relativePath)));
    } else if (entry.isFile()) {
      files.push(relativePath);
    }
  }

  return files;
}

function shardForPath(relativePath) {
  return cloudflareShards.find(({ routePrefixes }) =>
    routePrefixes.some(
      (prefix) =>
        relativePath === `${prefix}.html` ||
        relativePath === prefix ||
        relativePath.startsWith(`${prefix}/`),
    ),
  );
}

async function resetOutputDirectory() {
  try {
    await lstat(outputDir);
    const markerPath = path.join(outputDir, markerName);
    const marker = await readFile(markerPath, 'utf8').catch(() => '');
    if (marker !== 'generated output; safe to replace\n') {
      throw new Error(
        `Refusing to replace ${outputDir}: it is not marked as generated output.`,
      );
    }
    await rm(outputDir, { recursive: true });
  } catch (error) {
    if (error?.code !== 'ENOENT') throw error;
  }

  await mkdir(outputDir, { recursive: true });
  await writeFile(
    path.join(outputDir, markerName),
    'generated output; safe to replace\n',
  );
}

const sourceFiles = await collectFiles(sourceDir);
if (sourceFiles.length === 0) {
  throw new Error(`No build files found in ${sourceDir}. Run the Astro build first.`);
}
if (!sourceFiles.includes('404.html')) {
  throw new Error(`Astro build output is missing 404.html in ${sourceDir}.`);
}

await resetOutputDirectory();

const pageFiles = [];
const shardFiles = new Map(
  cloudflareShards.map((shard) => [shard.name, []]),
);

for (const relativePath of sourceFiles) {
  const shard = shardForPath(relativePath);
  const destination = shard
    ? path.join(outputDir, 'workers', shard.name, 'assets', relativePath)
    : path.join(outputDir, 'pages', relativePath);

  await mkdir(path.dirname(destination), { recursive: true });
  await copyFile(path.join(sourceDir, relativePath), destination);

  if (shard) {
    shardFiles.get(shard.name).push(relativePath);
  } else {
    pageFiles.push(relativePath);
  }
}

const fallbackPage = path.join(sourceDir, '404.html');
for (const shard of cloudflareShards) {
  const assetsDir = path.join(outputDir, 'workers', shard.name, 'assets');
  await mkdir(assetsDir, { recursive: true });
  await copyFile(fallbackPage, path.join(assetsDir, '404.html'));

  const routes = siteHost
    ? shard.routePrefixes.flatMap((prefix) => [
        {
          pattern: `${siteHost}/${prefix}`,
          zone_name: zoneName,
        },
        {
          pattern: `${siteHost}/${prefix}/*`,
          zone_name: zoneName,
        },
      ])
    : [];
  const config = {
    name: `${workerPrefix}-${shard.name}`,
    compatibility_date: '2026-11-17',
    workers_dev: !siteHost,
    assets: {
      directory: './assets',
      not_found_handling: '404-page',
    },
    ...(routes.length > 0 ? { routes } : {}),
  };
  await writeFile(
    path.join(outputDir, 'workers', shard.name, 'wrangler.jsonc'),
    `${JSON.stringify(config, null, 2)}\n`,
  );
}

const counts = [
  ['Pages', pageFiles.length],
  ...cloudflareShards.map((shard) => [
    shard.name,
    shardFiles.get(shard.name).length + 1,
  ]),
];

for (const [name, count] of counts) {
  console.log(`${name}: ${count.toLocaleString()} files`);
  if (count > fileBudget) {
    throw new Error(
      `${name} exceeds the ${fileBudget.toLocaleString()}-file deployment budget.`,
    );
  }
}

console.log(`Workers will route game paths on https://${siteHost}.`);
