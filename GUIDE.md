# AFTERLIGHT: image upload and deployment guide

## Folder layout (inside public_html/)
index.html, style.css, script.js, assets/logo/afterlight.svg, assets/logo/favicon.svg, assets/images/ and assets/fonts/ (create the last two if your host lacks them).

## Add, replace or remove photos (no database, nothing uploads automatically)
1. Export JPGs about 2000 px on the long edge, under roughly 400 KB, named image-01.jpg, image-02.jpg and so on.
2. Upload them to public_html/assets/images/ with your host's File Manager or FTP.
3. Open script.js and edit the galleryImages list (src, title, caption, date, location, writing). List order is gallery order. Upload the changed script.js.
4. Refresh. If an old photo still shows, hard-refresh or add ?v=2 to its src.
Replace a photo: upload a new file with the same name, or point src at a new filename. Remove a photo: delete its entry from the list (and the file, if you like).

## Manage panel
Open yourdomain/#manage. It edits titles, captions, dates, locations, order, entries and paths in your browser only. It never uploads a photo. Press Copy manifest, paste over galleryImages in script.js, and upload script.js. Anyone can open the panel, but it cannot change your site, so it is not a security feature.

## Deploy
1. Log in to your hosting control panel and open File Manager (or connect by FTP).
2. Open public_html and upload index.html, style.css, script.js and the assets folder.
3. Visit your domain and test on a phone. A missing photo shows the file name it expects.
4. Turn on your host's free SSL so the site loads over HTTPS.

## Extras
Fonts: place woff2 files in assets/fonts/ and uncomment the @font-face line in style.css. Without them the site uses Georgia and system fonts.
Monochrome logo: change style="color:#F0EDE6" at the top of afterlight.svg. Compact mobile mark: favicon.svg.
Password gate: paste your existing gate where index.html says PASSWORD GATE. This build does not touch or secure it.
