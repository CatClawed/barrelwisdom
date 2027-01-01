import { LanguageData } from "@app/localization/localization";
import type { NavItem } from "@app/localization/localization";
import { gameNames, other_games_translation } from "@app/localization/game-names";
import { defaultBreadcrumbs } from "@app/localization/breadcrumbs";

function firstNavUrl(items: NavItem[]): string | undefined {
  for (const item of items) {
    if (item.url) return item.url;
    const childUrl = item.children && firstNavUrl(item.children);
    if (childUrl) return childUrl;
  }
}

async function addOtherGames(
  items: NavItem[],
  gameId: string,
  lang: string,
): Promise<NavItem[]> {
  if (gameId === "default" || gameId === "global") return items;

  const children: NavItem[] = [];
  for (const [otherGame, supportedLanguages] of Object.entries(LanguageData.languages)) {
    if (
      otherGame === "default" ||
      otherGame === gameId ||
      !supportedLanguages.includes(lang)
    ) {
      continue;
    }

    const defaultBreadcrumb = defaultBreadcrumbs[otherGame];
    let url = defaultBreadcrumb
      ? `/${otherGame}/${defaultBreadcrumb[0]}${defaultBreadcrumb[1] ? `/${lang}` : ""}`
      : undefined;

    if (!url) {
      const navModule = await import(`@app/localization/navigation/${otherGame}.ts`);
      const gameNav = navModule[lang] ?? navModule.en;
      url = firstNavUrl(gameNav);
    }

    if (!url) continue;

    children.push({
      name: gameNames[otherGame]?.[lang] ?? gameNames[otherGame]?.en ?? otherGame,
      url,
    });
  }

  if (children.length === 0) return items;

  return [
    ...items,
    {
      name: other_games_translation[lang] ?? other_games_translation.en,
      children,
      svg: "main.svg?v=1#flask"
    },
  ];
}

export function parseUrl(pathname: string) {
  const parts = pathname.split('/').filter(Boolean);
  const gameId = parts[0]
    ? parts[0] === 'tags' ||
      parts[0] === 'blog' ||
      !Number.isNaN(Number(parts[0]))
      ? 'default' : parts[0]
    : 'default';
  const lastPart = parts[parts.length - 1];
  const gameLanguages = LanguageData.languages[gameId] ||
    LanguageData.languages.default;

  // A page only has the game's translations if its URL ends in one of that
  // game's language codes (/ryza2/items/en). Pages without one (/ryza2/faq)
  // exist in the default languages only.
  const hasLangSegment =
    !!lastPart && lastPart.length === 2 && gameLanguages.includes(lastPart);

  return {
    lang: hasLangSegment ? lastPart : 'en',
    gameId,
    languages: hasLangSegment ? gameLanguages : LanguageData.languages.default,
  };
}

export async function getNavForGame(pathname: string, languageOverride?: string) {
  const { lang: pageLang, gameId } = parseUrl(pathname);
  const lang = languageOverride ?? pageLang;

  try {
    const navModule = await import(`@app/localization/navigation/${gameId}.ts`);
    return addOtherGames(navModule[lang] || navModule.en, gameId, lang);
  } catch (e) {
    const navModule = await import(`@app/localization/navigation/default.ts`);
    return navModule.en;
  }
}

export const HTML_LANG_MAP: Record<string, string> = {
  en: 'en',
  ja: 'ja',
  ko: 'ko',
  de: 'de',
  es: 'es',
  fr: 'fr',
  ru: 'ru',
  sc: 'zh-Hans',
  tc: 'zh-Hant',
};

export function getHtmlLang(pathname: string): string {
  const { lang } = parseUrl(pathname)
  return HTML_LANG_MAP[lang] || 'en';
}
