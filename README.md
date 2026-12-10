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
3d. Preferred vendors page (get each vendor's OK before publishing their contact info)
3e. Check before publishing: years of experience (18+ vs 19+), MLS reach (98% vs 100%), and any claims tied to Ylopo (ad campaigns on 100+ websites, 24/7 AI) that end when Ylopo is cancelled
4. Forms (contact, home value, showing requests, open house RSVPs, listing alerts) create a cold lead in a separate cold-lead CRM, not the team's relationship CRM
5. Realcomp IDX feed for live listings
6. Open houses page updated live from the MLS: every open house in the area, grouped by day, with filters (this weekend, city, price, beds, our listings), RSVP and add to calendar. Work started on the `open-houses-live` branch (page reads data/open-houses.json; a scheduled job will refresh it from Realcomp)
7. Point stewartteam.com here and retire Ylopo
