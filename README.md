# Stewart Team Website

The new website for Stewart Team Real Estate Partners (Rochester, MI), built to replace the Ylopo site at stewartteam.com.

## Status
Test site, not live on stewartteam.com yet. Listings are samples until the Realcomp IDX feed is approved, and the drawn house images are placeholders for real photography.

## Structure
- `src/pages/*.html`: the content of each page (edit these)
- `build.py`: adds the shared header, menu and footer to every page. Run `python3 build.py` after editing, then commit the generated `.html` files
- `assets/site.css`, `assets/site.js`: shared styles and script
- `img/`: logos, icons, headshots and photos

## To-do list
Done so far: multi-page site, logo and tab icon, team headshots, mission and values, Google reviews, HAUS photo collage, open houses (sample), listing alerts, mortgage calculator, mobile menu.

1. Photos: hero, home value section, listing pillars, community tiles
2. Agent bios and contact info from the Buyers/Sellers Packets (Nov 2026), plus "When you hire one of us, you get all of us"
3. "How it works" pages from the packets: 9-step home buying process (Appointment to Utilities & Insurance) and 9-step home selling process (Consultation to Post Closing), each step with a photo
3a. Buyer and seller FAQs from the packets
3b. Buyer resources: "Details to consider" house-hunting checklist and "Know what you want" worksheet (could become a form that feeds the lead CRM)
3c. Seller resources: marketing (West & Main photography, social, email, yard signs, MLS reach), service comparison checklist, moving checklist
3e. Decided (Dec 2026): use "19+ years"; MLS reach "98%"; leave Ylopo-dependent claims (ad campaigns on 100+ websites, 24/7 AI) off the site; team cards show each agent's cell; no vendor info on the website
4. Forms (contact, home value, showing requests, open house RSVPs, listing alerts) create a cold lead in a separate cold-lead CRM, not the team's relationship CRM. DONE for now (Dec 2026): every form posts to the "Website Leads" Google Sheet and emails Kevin and Adriana (scripts/leads-apps-script.gs). Later: send website leads into Follow Up Boss (FUB stays as the cold-lead CRM; the new CRM holds the sphere). FUB has a built-in API for website leads; needs an API key from a FUB admin. ON HOLD: Adriana talking to Kevin first (Dec 10, 2026)
5. Realcomp IDX feed for live listings
6. Open houses page shows ALL open houses (every brokerage), not just ours. DONE with sample data (Dec 23, 2026): grouped by day, opens on "This weekend" with Next 7 days / All upcoming, filters for city, min/max price, beds, baths, type and "Stewart Team listings only", RSVP, "Listing courtesy of" brokerage line on each home (required by IDX rules). Still to do once the Realcomp feed is approved: fill it from the MLS (a scheduled job refreshing data/open-houses.json), add to calendar, and a map view (Leaflet + OpenStreetMap pins from each listing's latitude/longitude). The old `open-houses-live` branch is outdated; don't merge it
7. Point stewartteam.com here and retire Ylopo
8. Agent pages (agent-*.html, from data/agents.json), trial added Dec 10, 2026; remove if Adriana doesn't like them. Bios copied from the current stewartteam.com team pages (Dec 10, 2026); agents can update them; more reviews for Brody (shows team reviews until he has his own); agent-page messages currently email Kevin and Adriana only, later also email that agent (needs an Apps Script update)
