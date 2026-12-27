# CS Prime

Catalyst, a study app for CS Professional: Learn, Practice, Review, draft drills, the Section List, a Study page with timers, and Achievements. Plain files, no build step.

```
index.html           the page; loads everything below in order
js/                  the app. app.js is the shell, store.js the saved progress, study.js, learn.js, practice.js, drafts.js the sections
js/prime.js          the one place for the online address and publishable key; empty means progress stays in the browser
js/cloud.js          Continue with Google and sync; js/merge.js joins two devices' progress
content/learn        topics; content/practice: questions; content/acts: official text of the Acts and regulations
css/, sky/, icons/   looks
tests/               node --test tests/
```
