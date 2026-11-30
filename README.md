# Stewart Team Website

The new website for Stewart Team Real Estate Partners (Rochester, MI), built to replace the Ylopo site at stewartteam.com.

## Status
Test site, not live on stewartteam.com yet. Listings are samples until the Realcomp IDX feed is approved, and the drawn house images are placeholders for real photography.

## Structure
- `src/pages/*.html`: the content of each page (edit these)
- `build.py`: adds the shared header, menu and footer to every page. Run `python3 build.py` after editing, then commit the generated `.html` files
- `assets/site.css`, `assets/site.js`: shared styles and script
- `img/`: logos, icons, headshots and photos

## Roadmap
1. Polish design and copy, add buyer/seller experience, community and team bio pages
2. Real photos, headshots and reviews
3. Forms (contact, home value, showing requests) create a cold lead in a separate cold-lead CRM, not the team's relationship CRM
3a. Client reviews: hand-picked Google reviews styled on the page, plus a "See more Google reviews" button to the Google profile
4. Realcomp IDX feed for live listings
5. Point stewartteam.com here and retire Ylopo
