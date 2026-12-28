# CS Prime

Catalyst, a study app for CS Professional: Learn, Practice, Review, draft drills, the Section List, a Study page with timers, and Achievements. Plain files, no build step.

```
index.html           the page; loads everything below in order
js/                  the app. app.js is the shell, store.js the saved progress, study.js, learn.js, practice.js, drafts.js the sections
js/prime.js          the one place for the online address and publishable key; empty means progress stays in the browser
js/cloud.js          Continue with Google and sync; js/merge.js joins two devices' progress
js/host.js, login.js login, not registered and joining pages; host.js holds what is Catalyst's own
js/demo.js, sample.js Look around first: the app with made-up progress that is never stored, and a tour
rivalry/             the Rivalry page; api.js talks to the backend, sample.js is a made-up pair
sw.js                phone notifications for Rivalry; stores nothing
content/learn        topics; content/practice: questions; content/acts: official text of the Acts and regulations
css/, sky/, icons/   looks
tests/               node --test tests/
```

Published by Cloudflare Pages on every push to `main`; `_headers` holds the page rules.

Without an address in `js/prime.js` the login button opens the app only on this computer (localhost), and Rivalry shows a made-up pair. Once there is an address, both use it. The backend answers `rv_load_progress` with `not registered` for an address that is not on the list and `not a member` for one that has not joined yet.
