# Orvena

React, Vite and Tailwind CSS.

    npm install
    npm run dev      # local site
    npm run build    # production files in dist/

- Pages: `/`, `/family`, `/doctor`, `/chemist`, `/lab`, `/corporate` (`/company` redirects to it) (routes in `src/App.jsx`)
- Wording and contact details: `src/data/content.js`
- Module lists taken off the pages, kept for reference: `src/data/modules.js`
- Year planner and HR dashboard, taken off `/corporate` and kept for reference: `src/components/extras/YearProgramme.jsx`, `HealthDashboard.jsx` and `src/data/year.js` (sample dashboard numbers, plan rules and what each perk means): `src/data/year.js`
- Guided demo steps: `src/data/flows.js`
- Colours and fonts: the `@theme` block in `src/index.css`

## Videos

In `public/video/`: `without.mp4` and `with.mp4` (home page), `app.mp4` (family page), `clinicos.mp4` (doctor page).
To replace one, keep the same file name.

## Photos

Page photos are in `public/img/` (`corporate.webp`, `family.webp`, `doctor.webp`, `lab.webp`, `chemist.webp`), 2400 px wide.
The versions from before they were sharpened are in `photo-originals/`, which is not published.

The benefit cards on `/corporate` use `public/img/benefits/`. Four come from our own videos and photos. `nutrition` and `yoga` are cut from the three-photo picture supplied for this section, and `home-care` from the earlier card design.

The small photos in `public/img/benefits/thumbs/` were used by the choices in the enquiry form. The form no longer has them; the files are kept.

## Enquiry form (Firebase)

The form on `/corporate` saves to `enquiries` in the Realtime Database of the Firebase project `orvena-website-app`.
No API key is needed. The address is `CONTACT.database` in `src/data/content.js`; if it is empty, the form opens an email instead.

- Read enquiries: Firebase console > Realtime Database > Data.
- Rules: `database.rules.json`. Visitors can send enquiries but not read, change or delete them. If you change the form's fields or company sizes, change the rules too.
- Publish the rules: `firebase deploy --only database`
- Publish the site: `firebase deploy --only hosting` (builds first, then uploads `dist` to https://orvena-website-app.web.app)
