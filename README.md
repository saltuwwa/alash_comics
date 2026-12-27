<div align="center">

<img src="public/comic/en/01.webp" alt="ALASH: AWAKEN! — chapter one cover" width="320" />

# ALASH: AWAKEN!
### АЛАШ: ОЯН!

**One letter could change everything.**<br/>
*Бір хат бәрін өзгерте алады.*

A bilingual historical graphic novel set in Orenburg, 1917,<br/>
and the site that lets you hold chapter one in your hands, spin it and read it.

<br/>

[![Read online](https://img.shields.io/badge/Read%20chapter%20one-b5332b?style=for-the-badge&logoColor=white)](https://alash-awaken.saltanattugayeva.chatgpt.site)
[![English](https://img.shields.io/badge/EN-16%20pages-f3ebdb?style=for-the-badge&labelColor=11151a)](public/downloads/ALASH_AWAKEN_01_Release_EN.pdf)
[![Қазақша](https://img.shields.io/badge/ҚАЗ-16%20бет-f3ebdb?style=for-the-badge&labelColor=11151a)](public/downloads/ALASH_OYAN_01_Release_KK.pdf)

![Next.js](https://img.shields.io/badge/Next.js_16-000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React_19-20232a?style=flat-square&logo=react)
![three.js](https://img.shields.io/badge/three.js-000?style=flat-square&logo=threedotjs)
![GSAP](https://img.shields.io/badge/GSAP_ScrollTrigger_·_ScrollSmoother_·_SplitText-0ae448?style=flat-square&logo=greensock&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178c6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-0f172a?style=flat-square&logo=tailwindcss)

</div>

---

## The story

> **Orenburg, November 1917.** A village school is closed. Ayan carries a sealed letter through the winter to the city, where the *Qazaq* newspaper is printing the draft programme of the Alash party. At home, Aisha refuses to let the children stop learning.
>
> Two fictional teenagers. One real turning point.

<table>
<tr>
<td width="50%"><img src="public/art/ayan-original.webp" alt="Ayan" /></td>
<td width="50%"><img src="public/comic/en/13.webp" alt="Aisha teaching the children" /></td>
</tr>
<tr>
<td align="center"><b>AYAN</b><br/><sub>A letter that must reach its destination.</sub></td>
<td align="center"><b>AISHA</b><br/><sub>A promise she refuses to break.</sub></td>
</tr>
</table>

## Between the panels

<p align="center">
<img src="public/comic/en/03.webp" width="24%" alt="Page 1" />
<img src="public/comic/en/06.webp" width="24%" alt="Page 4" />
<img src="public/comic/en/13.webp" width="24%" alt="Page 11" />
<img src="public/comic/en/14.webp" width="24%" alt="Page 12" />
</p>

<p align="center"><sub>16 full-color pages · English and Kazakh editions · free to read and download</sub></p>

---

## What the site does

| | |
|---|---|
| **1900 → 1917** | A short intro counts the years up to 1917 while a wax seal draws itself, then lifts like a curtain. It plays once per session and never for readers who prefer reduced motion. |
| **A book that turns itself** | Chapter one is a real 3D model (`issue-one.glb`) with both covers printed onto it. It spins on its own and **slows down on the front cover**. Drag it and it keeps your throw, then eases back to its own pace. The sealed letter drifts beside it on its own orbit. |
| **Snow over Orenburg** | Three depth layers of canvas snow. The near flakes drift with the cursor, like wind. |
| **Words that light up** | The opening paragraph is pinned while you scroll and each word lights up in turn, then the street widens from a letterbox to full width. |
| **Two cards, stacked** | Ayan and Aisha each get a full-screen card. The second slides over the first, which shrinks back into the dark. |
| **Pages you scroll sideways** | Vertical scroll drives a horizontal strip of eight comic pages, each with its own tilt and parallax. On phones it becomes a native swipe carousel. |
| **A timeline that draws itself** | November and December 1917 light up as the line reaches them. |
| **Details** | A ticker that speeds up and leans with scroll velocity, magnetic buttons, a "Read / Drag" cursor label, count-up facts (the price counts down to 0 ₸), a giant footer wordmark and a fixed header that marks the section you're in. |
| **A reader built for comics** | A page-by-page reader with keyboard arrows, thumbnails, deep links (`/read/en?page=6`) and an end-of-chapter screen. |
| **Two languages, anonymous feedback** | Everything exists in English and Kazakh. Feedback is a five-star rating and a comment: no account, no name, no email. |
| **Respects the reader** | Smooth scrolling only on desktop pointers; phones keep native scroll. `prefers-reduced-motion` turns the motion off. WebGL and snow pause when off screen. |

## Under the hood

```
app/
├─ page.tsx · kk/page.tsx     landing, EN and KK
├─ content.tsx                shared copy and helpers (reader, PDFs)
├─ book-viewport.tsx          three.js scene: idle spin, drag inertia, floating letter
├─ snowfall.tsx               canvas snow with depth and wind
├─ landing.tsx                landing markup and its copy in both languages
├─ promo-motion.tsx           ScrollSmoother, SplitText, pinned scenes, cursor, intro
├─ promo.css                  landing design system and layout
├─ reader.tsx                 16-page comic reader
├─ feedback.tsx               anonymous rating form
├─ studio/                    private feedback inbox (noindex)
├─ api/feedback*/             server-only route handlers
└─ globals.css                design tokens, editorial layout, motion layer
public/
├─ art/                       hero art, character art, issue-one.glb
├─ comic/{en,kk}/01–16.webp   pages
├─ downloads/                 print-ready PDFs
└─ fonts/                     display + text faces (OFL)
```

**Typography.** Oswald for poster headlines, as on the cover. Old Standard TT for quotes and the manifesto: it revives the Cyrillic book and newspaper type of the 1910s, the era of the *Qazaq* newspaper, and covers every Kazakh letter. DM Sans for Latin body text, with PT Sans (ParaType) filling in Kazakh Cyrillic through `unicode-range`. All self-hosted, subset to WOFF2.

**The spin, in one line.** Angular velocity is `0.16 + 0.95·sin²(θ/2)`, where θ is the angle away from the front cover. Near the front, the book almost stops. Past the back, it speeds up. Nothing else is needed for it to feel deliberate.

## Run it locally

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build && npm start
```

Requires Node 24.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used for metadata, `robots.txt` and `sitemap.xml`. Defaults to `http://localhost:3000`. |

The site is a standard Next.js App Router project and runs on any Node host: `npm run build`, then `npm start`.

## Feedback storage

The two route handlers in `app/api/` forward feedback and Studio requests over HTTPS to the existing ALASH service, which owns the database and the Studio access key. No secret lives in this repository. To move storage elsewhere, export the existing feedback, then replace both handlers with your own persistence.

## History and fiction

In November 1917 the draft programme of the Alash party appeared in the *Qazaq* newspaper in Orenburg. Its principles included equal rights and education. The Second All-Kazakh Congress followed in December.

Ayan and Aisha are fictional, and so are their journey, their dialogue and the closing of the school. Historical figures and places are interpreted artistically. The illustrations are AI-assisted. This is a work of fiction, not an official historical account.

Sources: [The Alash Party platform (1917)](https://e-history.kz/kz/amp/news/show/50002283) · [*Qazaq* newspaper](https://e-history.kz/kz/news/show/338973)

## Rights

© 2026 ALASH editorial project. Free for personal reading and download, and you can share the link freely. Commercial reuse or redistribution of the artwork and text requires permission. Fonts are included under the SIL Open Font License (see `public/fonts/*-OFL.txt`).

<div align="center">
<br/>
<img src="public/art/orenburg-dusk.webp" alt="Orenburg at dusk, 1917" width="100%" />
<br/><br/>
<b>ALASH!</b> · <i>An independent historical graphic novel.</i>
</div>
