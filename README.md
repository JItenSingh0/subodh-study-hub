# RU Study Hub — starter v1

A responsive static front-end starter for an independent University of Rajasthan student resource portal.

## What's included
- Responsive home page
- Course, semester, material-type and text filters
- Sample resource cards (clearly marked as sample placeholders)
- AI Exam Prep interface placeholder
- Contribution email link placeholder
- Independent student-resource disclaimer

## Run locally
Open `index.html` in a browser. No build step is required.

## Add real PDFs
1. Create a folder named `pdfs/`.
2. Add only material you have permission to share.
3. Edit `resources` in `app.js`.
4. For each resource, set `file: "pdfs/your-file.pdf"` and replace the sample title, semester, subject and description with verified details.
5. Keep source, course scheme/year and verification status in your own records.

Example:
```js
{
  title: "BCA · Semester 3 · Mathematics",
  course: "BCA",
  semester: "Semester 3",
  subject: "Mathematics",
  type: "PYQ",
  year: "2024",
  file: "pdfs/bca-sem3-maths-2024.pdf",
  description: "Previous-year question paper; source checked."
}
```

## Deploy free
1. Create a GitHub account and a new repository.
2. Upload the contents of this folder to the repository.
3. In Cloudflare, create a Pages project and connect the repository.
4. Choose the framework preset `None`; set build command blank and output directory `/` (or use Direct Upload).
5. Deploy. Cloudflare provides a public `*.pages.dev` URL.

Official docs:
- https://developers.cloudflare.com/pages/
- https://developers.cloudflare.com/pages/platform/limits/

## Important before public launch
- This is a front-end prototype, not a production backend.
- The contribution email is a placeholder; replace it with a dedicated contact address.
- There is no admin authentication or secure upload workflow yet.
- AI generation is not connected. Do not put API keys in browser JavaScript.
- Add a secure backend before accepting uploads, accounts, moderation or AI requests.
- Do not claim the site is an official University of Rajasthan service.
- Verify syllabus scheme/year against the official university source before publishing.
- Publish only resources you own, are licensed to share, or have permission to distribute.
