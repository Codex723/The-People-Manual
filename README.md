# The People Manual

Understand People. Navigate Life.

The People Manual is a digital knowledge and publishing brand. This
repository contains its public storefront: practical ebooks and educational
resources on relationships, family, communication, human psychology and
personal development.

Live site: https://thepeoplemanual.vercel.app

## Catalogue

The catalogue in `src/content.js` lists the real books only: no sample or
placeholder titles, and no invented prices or testimonials.

- **Understanding Attraction, Dating & Intimacy**: a short, respectful
  17-page primer on attraction, dating, consent and closeness, for adults
  18+. $4.99, with checkout and delivery handled by the store linked from
  the book page.
- **The Art of Understanding People**: human behaviour, emotional
  intelligence, communication and the psychology behind why people do what
  they do. 68 pages. $9.99 one time, with checkout and delivery handled by
  the store linked from the book page.

- **Understanding Family & Parenting**: connection, listening, boundaries,
  routines and repair in family life. 63 pages. $9.99 one time, with
  checkout and delivery handled by the store linked from the book page.
- **Understanding Communication**: practical speaking, writing and
  difficult-conversation scripts for real situations. 69 pages. $9.99 one
  time, with checkout and delivery handled by the store linked from the
  book page.
- **Understanding Personal Development**: goals, habits, time and systems
  that fit real life. 65 pages. $9.99 one time, with checkout and delivery
  handled by the store linked from the book page.

Categories without a published ebook show an honest coming-soon state.

Paid ebook files are never kept in this repository. Only public cover and
site images live under `public/`.

## Contact

There is no connected contact or newsletter form yet, and the site says so
plainly. For an order, use the store account you bought with. When a real
contact route exists, set `email` and/or `formEndpoint` in `src/content.js`.

## Running locally

Requires Node 18 or newer.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Stack and layout

- React 18 and Vite, with GSAP and Lenis for motion (reduced-motion
  preferences are respected).
- `src/content.js`: site settings, categories and the book catalogue. Edit
  books, prices and store links here, and only with confirmed values.
- `src/App.jsx`: hash routing, library, book pages, legal pages and contact.
- `src/Home.jsx`, `src/About.jsx`, `src/Footer.jsx`, `src/Pic.jsx`: page
  sections and shared pieces.
- `public/images/`: public site and cover images. `IMAGE-PROMPTS.md`
  records the briefs for those images.

Continuous integration runs a production build on pushes and pull requests.

## Note

Content from The People Manual is educational. It is not a substitute for
professional medical, psychological or legal advice.

© 2026 The People Manual. All rights reserved.
