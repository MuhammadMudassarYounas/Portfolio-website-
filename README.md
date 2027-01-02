# Muhammad Mudassar Younas – Portfolio

Personal portfolio of an Associate Software Engineer working in Salesforce and full-stack development. Built with React 18 and Vite.

## Run it

```
npm install
npm run dev
```

`npm run build` creates the production site in `dist/`. `npm run lint` checks the code.

## Edit the content

All text lives in `src/data/`. The components read from it.

| File | Contents |
|---|---|
| `profile.js` | Name, roles, introduction, about text, contact links |
| `skills.js` | Salesforce and full-stack skills |
| `experience.js` | Companies, positions, durations, responsibilities |
| `projects.js` | Projects, categories, links, screenshots, CRM concepts |
| `education.js` | Education, leadership, certifications |
| `highlights.js` | Number strip, working practices, process steps |
| `booking.js` | Booking hours, or a link to your own Cal.com page |
| `testimonials.js` | Testimonials; each one appears once its quote is filled in |

- **Certifications** appear on the site once `certifications` in `education.js` has an entry. Pictures go in `public/images/certificates/`.
- **Project screenshots** go in `public/images/projects/`. WebP at 1200px wide works well.
- **Resume:** replace `public/images/Muhammad_Mudassar_CV.pdf`, keeping the file name.
- **Profile photo:** set `portrait` in `profile.js`.
- **Animations** are in `src/styles/motion.css` and turn off for visitors who prefer reduced motion.
- **Colors and fonts** are set in `src/styles/tokens.css`.

## Contact form

The form sends through EmailJS and needs `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`.
