# Metadata Anomaly

Build a responsive, single-page scrollytelling case study with smooth anchor nav, using the attached images and the copy in MetaData_Spoofing_Build.md. Ignore that file's "Prompt" intro and "Phases". The changes below override it.

STATIC ONLY: no Lovable Cloud, database, auth, AI features or generated images.

STYLE: editorial neo-brutalist. Off-white #F4F4F2, ink #111, muted #6E6E6B, one accent #B8FF00 (never as text on light backgrounds). 1px hairline grid, numbered sections 01-05. Fonts: Inter (headlines/body), Instrument Serif italic (emphasis), Pixelify Sans (labels). Subtle fade-in only.

SECTIONS

01 Hero: headline, gif, 2-sentence summary, CBR link, 4 KPIs: "1 of 8 episodes dated 2026", "+10 year discrepancy", "#3 in Western TV shows", "0 new episodes observed".

02 The anomaly: Recharts chart of release year for episodes 1-8 (E1 = 2026, E2-E8 = 2016), E1 highlighted. No traffic or search-interest data.

03 Evidence: cover, synopsis, gallery EX-01 to EX-07 with the file's captions and a lightbox. Don't crop screenshots.

04 Integrity: Prime Video logo, the 2023 documents paragraph, "The lack of Integrity".

05 SQL audit: Spot it, Match it, Measure it. Then a read-only code block and its result row (season 1, episode 1, 2026-07-10, source_year 2016):

SELECT season, episode, release_date, source_year

FROM episodes

WHERE show_title = 'Jericho'

  AND EXTRACT(YEAR FROM release_date) <> source_year;

WORDING: call this a "metadata anomaly". Define metadata spoofing as a related risk, and state that the cause here is unknown and there is no evidence of deliberate manipulation. Don't claim the date caused the ranking.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/024ef797-8368-45bb-94f9-e0e1ab0d85e4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
