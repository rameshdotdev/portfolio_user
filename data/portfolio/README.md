# Portfolio content

The public profile, contact links, work history, and projects are bundled at build time. Edit the typed files here and run `npm run build` to publish an updated snapshot with your next deployment.

- `hero.ts` contains the two profiles in switch order.
- `contact.ts` supplies the email address and social links.
- `projects.ts` supplies the gallery, search, individual project pages, metadata, and sitemap. Keep existing IDs stable to preserve links. Set `isPinned` to move a project to the front. Projects marked `building` are excluded from the sitemap.
- `works.ts` supplies both experience lists.
- `contributions.ts` provides an initial and offline snapshot through December 29, 2026. On each homepage visit, the browser fetches the last year of activity for rameshdotdev from github-contributions-api.jogruber.de. The chart and total update together when the request succeeds.

Images live under `public/portfolio/`. Use paths beginning with `/portfolio/` in the data files. The résumé, education, and skills already use their own local content.

The browser uses `NEXT_PUBLIC_API_URL` for visitor tracking and counts at `/send` and editor activity at `/worked-for/yesterday`. The existing editor badge has a fixed offline label. Yesterday's totals do not indicate current presence.
