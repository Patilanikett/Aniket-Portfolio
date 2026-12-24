# Aniket Patil — Windows XP Portfolio

A React + TypeScript + Vite portfolio adapted from the Windows XP desktop portfolio project supplied by the user. The original desktop interaction model, window system, taskbar, Start menu, navigation and XP-inspired layout have been retained and the content has been replaced with Aniket Patil's information.

## Run locally

1. Install Node.js (LTS).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` if it is not already present.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Contact form

The desktop Help & Contact dialog, the My Computer `Contact Me` item, and the mobile `Contact` tile use EmailJS. The form sends `name`, `email`, `title`, `time`, and `message` (the standard Contact Us template fields), plus `from_name`, `from_email`, and `reply_to` for templates using those names. EmailJS template placeholders must match the names used in the template. If sending fails, the form shows the service error and provides a direct email fallback.

The supplied EmailJS values are in `.env.local` for local development. If you change them, restart Vite after saving the file. For a Vercel deployment, add these same three variables under **Project Settings → Environment Variables**, then redeploy:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

In the EmailJS dashboard, set the template recipient to `patilaniket7757@gmail.com`, make sure the template uses the fields above, and allow your deployed website domain in the EmailJS security settings. Email delivery still depends on that EmailJS service and template configuration.

## Personal assets

- `public/resume.pdf` is Aniket's supplied resume.
- The profile image is currently a temporary initials/avatar illustration at `src/assets/aniket-avatar.svg`. Replace it with Aniket's own portrait when available.

## Project links

Worker GO currently links to the supplied repository under `JayeshPatil163`; verify collaborator/ownership details before presenting it as solely authored by Aniket.

## Attribution and assets

The Windows XP-inspired component structure was adapted from the source project provided by the user, with personal content replaced. Microsoft-branded boot artwork, bundled sound effects and font files were excluded; the interface uses a neutral boot mark and system fonts. Keep any attribution required by the original author's permission or the upstream repository terms when publishing.

## Latest update — 24 December 2026

- GitHub and LinkedIn desktop shortcuts now open their profiles directly in a new tab with one click. The same links in My Computer and the Start menu also open externally instead of relying on iframe embedding.
- The Blog desktop shortcut and My Computer's Blog Posts item now open an in-desktop Windows XP-style Developer Journal with Aniket's profile, learning focus and project notes.
- Internet Explorer remains a separate in-app browser shortcut; it opens Bing by default.
- Existing XP sound hook and desktop styling have been retained.

The Developer Journal is an in-portfolio introduction/notes section, not a claim that these entries have been published on an external blogging platform.

## Contact fix — 24 December 2026

- Added a real `/contact` route so the mobile Contact tile no longer navigates to the Not Found page.
- My Computer's Contact Me item now opens the Windows XP contact form directly.
- Centralized EmailJS submission and send both `from_name`/`from_email` and `name`/`email`, including `reply_to`, to support common template configurations.
- Added clearer EmailJS errors and a direct `mailto:` fallback.
