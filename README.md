# WhistleCasebook

An interactive referee training casebook. The preview uses fictional match records and prepared synchronized camera views. The proposed AI workflow is illustrated with sample data. Instructor decisions and feedback are stored locally in the browser. Example downloads contain fixed fictional records.

## Deploy to Vercel

Import this repository as a new Vercel project. Use the repository root and the Other framework preset. The committed Vercel configuration skips the build and serves the static files from `dist`. No environment variables are required.

After deployment, open `/#/cases` to browse the records or `/#/clinic/sample` to try the learner exercise. Routes use URL fragments and support direct links and refreshes.

## Run locally

Serve the contents of `dist` with a static HTTP server supporting byte-range requests for video playback.
