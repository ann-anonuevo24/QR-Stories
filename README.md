# Wedding Share: private photo and video albums by QR code

One album per client. Only people with that client's QR code can see or add photos and videos.
Hosted free on GitHub Pages, stored in Supabase.

## What's in this folder
- `index.html`: the whole app (guest album, couple admin, your studio)
- `config.js`: the only file you edit (your Supabase URL and key)
- `setup.sql`: one-time database setup
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Part 1: Supabase (10 minutes)
1. Go to supabase.com, sign in, and create a new project. Save the database password somewhere safe.
2. Open **SQL Editor > New query**, paste all of `setup.sql`, and press **Run**.
3. In the SQL Editor, run `select owner_key from app_config;` and copy the long value. This is your **owner key**.
   Keep it private. It opens your studio. (To choose your own, run `update app_config set owner_key = 'your-long-secret';`)
4. Open **Project Settings > API** and copy the **Project URL** and the **anon public key**
   (newer dashboards may call it the publishable key).

## Part 2: GitHub (10 minutes)
1. Create a GitHub account and a new **public** repository, for example `wedding-share`.
   (Free GitHub Pages needs a public repo. That is fine: this folder contains no secrets.)
2. Open `config.js` and paste in your Project URL and anon key.
3. In the repository, choose **Add file > Upload files** and drop in everything from this folder
   (`index.html`, `config.js`, `setup.sql`, `README.md`, `.nojekyll`, `.gitignore`). Commit.
4. Go to **Settings > Pages**. Under Build and deployment, pick **Deploy from a branch**,
   branch **main**, folder **/ (root)**, and Save.
5. After a minute or two your app is live at `https://YOUR-USERNAME.github.io/wedding-share/`.

## Part 3: Using it for a client
1. Open `https://YOUR-USERNAME.github.io/wedding-share/?studio` and enter your owner key.
2. Create an event (client name, bride, groom, caption).
3. Press **Open admin page and QR**. Print or send the QR code for the guests.
4. Send the couple **only their admin link** so they can edit their page. Keep guest QR and admin links separate.
5. If an admin link is ever shared by mistake, press **Reset admin link** in the studio.

Tip: on a phone, open the studio link and choose **Add to Home Screen** to get an app icon.

## Test before a real client
1. Create a test event and open its guest link in a private/incognito window.
2. Upload a photo and a short video, then confirm they appear.
3. Open the admin link: edit the caption, change the cover photo, and remove one item.
4. Open the site with no code at the end, and confirm it says the link isn't valid.

## Good to know
- **Privacy:** albums are private by link, like Google Photos shared links. A forwarded QR code gives access.
  Removing a photo hides it from the album, but the file stays in storage.
- **Free plan limits:** 50 MB per file, and about 1 GB of total storage. Supabase may pause free projects
  after about a week of no activity, so open the dashboard before an event, or upgrade to a paid plan for real clients.
- **Never commit** your owner key or any `service_role` key.
