# Hermes — use-hermes.github.io

Landing page for [Hermes](https://github.com/netovieira/hermes) by THEROVERSE:
run your Mac apps anywhere, like they're native. Individual macOS windows
streamed to Ubuntu, Windows, Android and iOS over your local network.
Open source, GPLv3.

- Live site: https://use-hermes.github.io
- Real Hermes icon and crimson/cosmos identity from `netovieira/hermes`
  (`apps/desktop/public/hermes-icon.png`, `DESIGN.md`).
- Three languages: pt-BR, English and Spanish (auto-detected, switchable).
- The visitor's OS (macOS, Ubuntu/Linux, Windows, Android, iOS) is detected
  and the main download button points at that platform's build.
- Downloads always resolve to the latest release of
  [netovieira/hermes](https://github.com/netovieira/hermes/releases/latest)
  via the GitHub API; without the API they fall back to `/releases/latest`,
  never to a pinned old version.
- Plain static HTML/CSS/JS — no build step. GitHub Pages serves the repo root.
- Community section: GitHub star call-to-action (live star count from the
  GitHub API) and an email newsletter sign-up backed by Firebase/Firestore.

## Newsletter (Firebase) — activation

The sign-up form writes to the Firestore collection
`newsletter_subscribers` (document id = SHA-256 of the email, so the same
address never duplicates). To activate it:

1. Create/open the Hermes project in the Firebase console and enable
   Firestore.
2. Paste the web config `apiKey` + `projectId` into `FIREBASE` in
   `assets/app.js` (these are public web identifiers, not secrets).
3. Firestore rules — public create-only, nobody can read the list:

   ```
   match /newsletter_subscribers/{id} {
     allow create: if request.resource.data.keys().hasOnly(
       ['email','lang','source','status','createdAt'])
       && request.resource.data.email is string
       && request.resource.data.email.size() < 254
       && request.resource.data.status == 'subscribed';
     allow read, update, delete: if false;
   }
   ```

4. Sending: Firebase alone stores the list; the email itself goes out
   server-side when a new feature ships — e.g. the Firebase "Trigger Email"
   extension (writes to a `mail` collection) or a Cloud Function triggered
   by a GitHub release, using your SMTP/SendGrid account. Until step 2 is
   done, the form honestly says sign-ups are almost ready and points to
   the GitHub star instead of pretending to subscribe anyone.
