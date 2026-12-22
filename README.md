# Chih-Kai Wang — portfolio

This is the source of my portfolio site, my CV and my GitHub profile README.

[Live portfolio](https://chih-kai-wang.github.io/) · [Profile](https://github.com/Chih-Kai-Wang) · [CV](https://chih-kai-wang.github.io/Chih-Kai-Wang-CV.pdf) · [履歷](https://chih-kai-wang.github.io/Chih-Kai-Wang-CV-zh.pdf)

## Local development

Use Node 24. Run `npm ci`, then `npm run dev`. `npm run build` checks that the generated profile is current and writes the site to `dist/`; `npm run preview` serves that output.

## The site

The site is one hand-written page, `index.html`, in plain HTML, CSS and JavaScript, built with Vite. It ships in English and Traditional Chinese: `?lang=en` or `?lang=zh-Hant` picks a language, then the visitor's last choice, then the browser language.

The engraved seals are drawn from SHA-256 hashes. The hero seal is the hash of the headline, so editing one character engraves a different seal. Each project's seal is the hash of its Chinese description. All motion stops under `prefers-reduced-motion`.

Fonts are self-hosted and the page makes no third-party requests. The Chinese fonts are subset to the characters the page uses; after changing its Chinese text, run `python scripts/subset-fonts.py`.

## The CV

`python cv/build_cv.py` renders both one-page PDFs into `public/`, from content written in that script. The published copies carry no phone number. To make a private copy that does, set `CV_PHONE` and give an output folder outside this repository.

## The profile README

`src/data/projects.json` (schema version 2) holds every project record, the profile text, the competition results and the four featured projects. After editing it, run:

- `npm run profile` to regenerate `public/profile/`: the profile README in three languages and its images. The Simplified Chinese text is produced from the Traditional text with opencc-js.
- `npm run profile:sync -- --to ../profile` to mirror `public/profile/` into a checkout of the profile repository.

The images use the site's seals and colours. All lettering is drawn as outlines, because an image on GitHub cannot load fonts, and motion stops under `prefers-reduced-motion`.

## Share cards

Each folder in `work/` is a short page about one result or project with its own preview image from `public/assets/cards/`, made for link previews on LinkedIn and elsewhere.

The Pages workflow builds on pull requests and deploys the main branch only after a successful build. `public/examples/rigorgraph/` is the static example linked from the RigorGraph record and its case study.
