# Mistakes made while working on this site and the project pages it links to

Newest first. Each entry: what happened, why, and the rule that prevents it.

## 2026-12-24: a command waited for typed input and stayed running
- What happened: while fixing the phone layout of the project pages, a shell command contained a leftover `python -`.
  It never ended (about 5 minutes, process stopped by its own task id). The same leftover was typed a second time in a
  later command; that one ended by itself.
- Why: `python -` was pasted as filler at the end of a long command instead of being removed. Sending it an empty input
  did not make it end the first time.
- Rule: code goes into a script file and runs as `python <file>`. Never write `python -`, bare `python` or bare `node`,
  also not with an empty input. Read the whole command once before running it.

## 2026-12-24: the first phone-width measurement missed pages
- What happened: only the first page of each project was measured, so `cielo` and `patch-notes-search/sources.html` and
  the sub-pages of four projects were found only in a second pass, and `one-query-world` (it starts a database in the browser) only in a third.
- Why: sub-pages were not followed, and `cielo` loads its data after the page itself, so an early measurement was too small.
- Rule: follow the links inside each project and wait until the page has loaded its data (9 seconds is
  enough for all of them) before measuring the width.
