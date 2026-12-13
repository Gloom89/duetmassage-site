DUET MASSAGE - WEBSITE (static files)

UPLOAD
Upload everything inside this folder (not the folder itself) to the web root of your hosting,
usually "public_html" or "www". Keep the folder structure as it is. index.html must sit in the root.
No database, PHP or Node is needed. Works on any hosting, including Netlify / Vercel / GitHub Pages
(drag and drop the folder).

.htaccess is a hidden file with compression and caching rules for Apache / LiteSpeed hosting.
If your Mac hides it, it is still in the archive. Safe to delete if your host is not Apache.

CONTENTS
index.html            the page (content is prerendered, so it shows and is indexed even before scripts run)
css/site.css          styles
js/site.js            page sections (texts, masseuse data, links)
js/design-system.js   UI components
js/vendor/            React 18.3.1, Lucide icons (bundled, no external CDN)
img/                  logo, silhouette, masseuse photos
favicon-32.png, apple-touch-icon.png   site icons
robots.txt, sitemap.xml               for search engines

THINGS TO CHECK OR CHANGE
1. Domain. The page assumes https://duetmassage.pl/ . If the site goes on another domain, replace
   "https://duetmassage.pl/" in index.html (canonical, og:url, og:image, JSON-LD), robots.txt and sitemap.xml.
2. New Year decoration (falling lights + garland). To switch it off after the holidays, open index.html
   and change  window.DUET_NEW_YEAR = true;  to  window.DUET_NEW_YEAR = false;
3. Beata's profile has no age / height / weight / bust / languages yet; empty fields are hidden.
   They are in js/site.js (search for key: 'beata').
4. Fonts (Google Fonts) and the map (Google Maps embed) load from Google.

NOT INCLUDED
- Google Tag Manager / analytics from the old site (GTM-NZCL98C4) and a cookie consent banner.
- A separate English URL (/en/). English is a client-side switch on the same page.
