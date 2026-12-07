---
title: 'Barrel Wisdom 3.0 Has Arrived'
pubDate: "2026-12-06"
heroImage: "/blog/2026/bw-v3-thumb.webp"
description: "I have some incredibly mixed feelings about this."
author: "Chloe"
tags: [Site News]
---

To recap, the original Barrel Wisdom was a horrible mess of MediaWiki and WordPress. It felt really crappy to manage and I had to suffer the tooling of others, so I made my own. Without knowing much about web at all, not even CSS.

It was the worst mess of Angular and Django. Angular being the pretty parts you saw, Django being the database that provided the data. I learned a lot making this site, but it was with incredible pain.

To be clear, feature-wise, I think I did well. But the code was garbage, and I fell into bad habits getting stuff done quick. I had many, many refactorings and improvements over the years as a result. I had so many issues with the site. The worst was probably leaving `DEBUG=True` by accident on the database, but rest assured that I have had other slightly less cringe moments. I had crashes I could never quite track down. In the end I fixed that, the end state of V2 was rather stable, but I don't know what specific changes did it.

Even after all the refactorings, there were still things undone, still things left crappy. Interacting with that codebase at all was really wearing on me, even as I could be proud about the incremental achievements. Also, updating Angular was massive pain and I hated doing it, but I like up to date tooling and code. Django never betrayed me (my innumerable failings were purely on me!), but Angular usually liked to mess up something between updates. To be fair, Angular also saw MASSIVE improvements during the time I was coding with it, so the pain was worth going through.

But this horrible codebase, with terrible Angular and terrible Django, was not worth updating anymore.

For a long time, I've been thinking about a different layout, something more information-dense than the really fat card layout I stuck with. Something that can also take advantage of the size of PC monitors to the fullest extent.

But I had another, more fundamental problem with the website. It wasn't static (meaning there is no database behind the pages, they are HTML and JavaScript only), and I have learned, very well, how valuable that is. Which is really funny if you read my [previous and naive article](/blog/barrel-wisdom-20-is-here) on the 2.0 update.

So why is static so good? IT'S CHEAP GOSH DARN IT. And fast. And it doesn't crash on you for stupid reasons, it just fails to build. You don't have to have a stupid server to render pages for a vague sense of speed and for bots to consume the SEO on the page without having JavaScript enabled. Or worry about what gets built on the server side and what gets built on the user side. It's simple and beautiful and I am here for it. You don't have to rate-limit pages because bots are RUDE about data usage and putting strain on your server. There are so many fewer considerations, and static should be the tool you reach for FIRST when building a website.

There are ways to accomplish what I want to do in Angular. But honestly, tossing it all out just felt better. And if I toss it all out, I want nicer tools. With static being my goal, there was no real room for Django at all anymore.

## The big updates

This site is now built in Astro, which is an incredibly strong framework for static websites. My overall process is simpler now too. I change the code, I push to my GitHub repo, the build process begins, it updates automatically on Cloudflare Pages. Much nicer process than what I was up to before, with database updates and Docker image management.

Cloudflare Pages has a page limit of 20,000. I go past that, so I had to divide the site into several parts, under the hood. This is more of a technical detail, because to the end user they all appear as one unified Barrel Wisdom. Free tier allows up to 100 sites so it's not like I'm running out of space anytime soon, unless they change their limitations. Until that day, the site is very cheap and easy to manage.

If you look around you'll find a lot of minor changes, but the big ones are in the way I display monsters and items. I reduced the size of the card displays so more can appear on your screen at once, especially in desktop view. I also dedicated a pane to the right to displaying the full item page's data when you click on one of those cards.

I also added dropdowns filters that allow for typing, at long last. And they're alphabetized so you can actually find what you want.

I also reworked Ryza 2 from the ground up. The links are not the same anymore, I tossed it all out and started over. The original data was kinda messy, enough that I wondered if I was okay making it. I probably wasn't. It was actually my first project for 2.0, making it the origin of the sins that haunted me for years. For 3.0, it was my last project before going live. The biggest improvement you'll note are maps.

There are a couple major losses. The first is that I removed Resleri (the gacha). The game has ended service, it wasn't really worth the effort of redoing, and my data was super out-of-date. If you miss that section, I accept patches. It's a bit of a shame; I was proud of how the CSS for that turned out, and I really enjoyed the icons that whimsic_al made.

The other major loss is comments. Comments require a database to function. I could host comments on a different server, but if I'm being honest I don't want to.

## My place in the fandom

I don't love what Atelier is anymore. I particularly despise Ryza 3 and Yumia. I long for the days where Okamura was director and Inoue was producer, which are more than 10 years in the past at this point. I will give modern Gust some credit. Sophie 2 and Blue Reflection Second Light were incredible. Resleriana RW was okay.

Frankly, people matter. The people who made the games that I like are either not in leadership or have left. This even applies to music. For whatever reason Asano no longer associates with the company, and he's the best composer they ever had.

In short, I don't like series producer Junzo Hosoi's vision for the series. The big budget games (Ryza 3 and Yumia) have already been sanded down to the point that they barely even resemble the games I love. Big and uninteresting worlds with bad copypasted content, bad button mashing combat, and I don't know why they are maintaining the appearance that they care about synthesis. Well, there is *some* hope with Karia. It seems to understand Yumia went too far with how pared down synthesis was, but I don't think it acknowledges its other sins.

So, yes, my fandom is at the lowest point it has ever been. I'm stuck in the past, grouchy about the future, and demotivated.

I cannot continue to ask for donations in this state, so I have removed that page. To everyone that has donated so far, truly, thank you. Thank you for believing in me and this site. (The secondary reason for removing this option is, simply, the site is far cheaper now.)

I'm not sure what the future of this site has in store because I'm not sure whether I will still be a fan come February. I hope more than anything that Karia proves me wrong.

Regardless, I will commit to this: I will cover every mainline Atelier game from Rorona to Karia. So, Rorona, Meruru, Lulua, Ayesha, Sophie 1, Lydie & Suelle, Ryza 1, Ryza 3, and Karia. That's a lot of games. After that point, I don't know. It depends on what happens next.

The reason is rather simple. Being bitter at the current state of Atelier does not erase the love I have held for the past. Gust has been part of my life for nearly 20 years now, and love that deep doesn't just disappear.

I don't know if I will continue with the Gust of the future, but I know I will forever love the Gust of the past.

Sorry this update had to end on such an uncertain note.