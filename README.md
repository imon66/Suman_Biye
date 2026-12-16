# শুভ বৌভাত · সুমন ও মোনালিসা — Invitation website

A Bengali Bou Bhat (reception) invitation built with React + Vite.
Works on small phones, large phones, phones held sideways, tablets and laptops.

## Run it on your computer

```
npm install
npm run dev
```

Then open the address it prints (usually http://localhost:5173).

## Change any text, date or address

Everything is in one file: `src/data.js`.
Edit the Bengali text there and save — the page updates by itself.

- Countdown time: `countdownTarget` (now set to 24 Feb 2027, 12:00 AM).
  When the reception time is fixed, change the `T00:00:00` part, e.g. `T19:00:00` for 7 PM.
- Photos: put new photos in `public/photos/` and change the file names in `src/data.js`.
- Music: `public/music/song.m4a` (small, used first) and `song.mp3` (backup).

## Music

The song starts when the guest taps the envelope, and loops forever.
Phones do not allow any website to play sound before the first tap, so it can
not start earlier than that. The round button at the bottom-right pauses / plays it.

## Make it live (share a link on WhatsApp)

```
npm run build
```

This creates a `dist` folder. Upload that folder to any static host
(for example Vercel or Netlify — both have a free plan with drag-and-drop upload).

After it is live, change `og:image` in `index.html` to the full link of the photo
(for example `https://your-site.vercel.app/photos/couple-frame.jpeg`) so WhatsApp
shows the photo in the link preview.
