# BrightPath Tuition Centre: demo website

A portfolio demo of the website I offer small local businesses: a fast, mobile-friendly site with an enquiry/booking form and a simple staff page. **BrightPath is not a real business.** The name, teachers, address and phone number are made up.

Built with React 19, Vite, Tailwind CSS 4 and Firebase (Firestore, Auth and Hosting).

**Live demo:** https://brightpath-tuition-demo.web.app. It runs in demo mode, so you can book a class and then open the staff page without logging in. Your test enquiries stay in your own browser.

## What it does

- **Home**: the week's timetable as the first thing parents see. Tapping a batch opens the booking form with the class, subject and time already filled in.
- **Courses**: every class and subject, with batch days and times.
- **About**: teachers, address and a map.
- **Book a free demo class**: a form with checks for name, mobile number, class, subject and time, plus a hidden spam trap.
- **Staff page** (`/admin`): log in, see enquiries (newest first), mark them contacted, download a CSV.
- Call and WhatsApp buttons. These are switched off in the demo.

## Run it on your computer

```
npm install
npm run dev
```

Open http://localhost:5173. With no Firebase settings it runs in **demo mode**: enquiries are saved in the browser's localStorage, and the staff page needs no login.

```
npm test        # 20 unit tests: form checks, phone numbers, CSV export, rules match the form
npm run build   # production build in dist/
```

## Connect Firebase and deploy (free Spark plan)

1. In the [Firebase console](https://console.firebase.google.com), create a project and add a **Web app**.
2. Turn on **Firestore** and **Authentication > Email/Password**.
3. In Authentication, add one staff user (email and password). Copy its **User UID**.
4. In Firestore, create a collection `admins` with a document whose ID is that UID. The document can be empty, or hold a field like `name`.
5. Copy `.env.example` to `.env.local` and paste in the web app's config values.
6. Deploy:

```
npx firebase-tools login
npx firebase-tools use --add
npm run build
npx firebase-tools deploy --only hosting,firestore:rules
```

The site goes live at `https://<project-id>.web.app`.

The live demo is a second Hosting site (`brightpath-tuition-demo`) inside another Firebase project, and is deployed with `--only hosting:brightpath-tuition-demo`. That way it never overwrites that project's Firestore rules. For a client, use their own Firebase project and remove the `site` line from `firebase.json`.

## Security

`firestore.rules`:
- **Anyone can create** an enquiry, but only with the expected fields, sizes and values, `status: 'new'` and the server's timestamp.
- **Only staff** (a signed-in user listed in `admins/{uid}`) can read enquiries or change their status. Nobody can delete them from the browser.
- A unit test checks that the class, subject and time lists in the rules match the form.

The CSV export puts a `'` in front of cells that start with `=`, `+`, `-` or `@`, so a value typed into the form can't run as a spreadsheet formula.

## Reusing it for a real client

1. Change `src/data/centre.js`: name, address, timetable, teachers. Set `DEMO = false`.
2. Put the client's number in `src/components/ContactButtons.jsx`.
3. Update the allowed lists in `firestore.rules` if the classes, subjects or times change (`npm test` catches a mismatch).
4. Remove the demo banner in `src/components/Layout.jsx`, and the `noindex` tag in `index.html`.

## Not included yet

- Email or WhatsApp alerts for new enquiries. This needs Cloud Functions, which needs the paid Blaze plan.
- Rate limiting for spam. Firebase App Check is the next step.
- Tests that run the rules in the Firestore emulator (needs Java). The rules have not been tested in the emulator yet.
