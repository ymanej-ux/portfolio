# PROGRESS.md

Where I am in my web development course, so the next session can continue without re-reading old chats.
Last updated: 2026-12-14. Course: Level 3 (Claude Code power tools), prompts 26–40.

## What we built

**Portfolio** (this repo, live at https://ymanej-ux.github.io/portfolio/)
- Hero: my photo (round, blue ring), "Open to developer roles" status pill, gradient name, grid and glow background, entrance animations
- Skills in 4 groups; tech tags on every project; bento grid (Pickleball and Template cards are big)
- 6 projects: Pickleball, Water Refilling (video), Pharmacy POS, Small Business Template (+3 demos), English tutoring landing page, this portfolio
- Header: "E" badge logo + full name, hamburger menu on phones, "you are here" marker (`aria-current`), `--header-height` variable
- Favicon, Content-Security-Policy, CSS-only scroll reveal, `prefers-reduced-motion` respected
- `CLAUDE.md` (project memory with my "How I work" rules)

**Other repos** (all on GitHub Pages under `ymanej-ux`)
- `carinderia`: reusable small business template (site.json + menu.json); opt-in animations, photo slider, autoplay with Pause
- `demo-salon-cebu`, `demo-resort-elnido` (with animations), `demo-tutoring-davao`
- `demo-english-tutoring`: "Sinag English" landing page + `COPYWRITING.md` (12 copywriting rules and a client checklist)

**Tools**
- Claude Code installed in the terminal (`claude`), signed in, manual permission mode
- `C:\Users\Yman\explore\todo`: someone else's todo app, read and given a "Clear completed" button (study only, not committed)

**Lessons done:** 23–29 (demo sites, animations, landing page, CLAUDE.md, stopping Claude, reading other people's code, @ mentions)

## Not finished

- Facebook share image (`images/share.png`) still shows the old design without my photo. Planned for after the course, then "Scrape Again" in the Facebook Sharing Debugger.
- Google Search Console: sitemap showed "Couldn't fetch". Check again; use URL Inspection → Request indexing if still stuck.
- Practise pressing **Esc** in the terminal to stop Claude mid-task (lesson 27 was done in the desktop app).
- `demo-salon-cebu` and `demo-tutoring-davao` use the older template files (fine, the new features are opt-in).

## Next three steps

1. Prompt 31 of the course.
2. Open the live portfolio on my real phone: check the hamburger menu, the blue "you are here" bar, and that project cards are one per row.
3. In the terminal: try `/context`, `/memory` and `/resume`, and practise Esc on a small change.

## Problems we found (and what fixed them)

- **Phone layout bug (fixed in `d40dd38`):** after the hamburger change, part of the phone CSS ended up inside a too-small `@media` block, so phones 371–700px wide showed two card columns and a page wider than the screen. Lesson: when adding a new `@media` block, check where the old block's `}` is; test real screen width with `visualViewport.width`, not `innerWidth`.
- **`claude` not recognized:** the install worked but `C:\Users\Yman\.local\bin` was not in PATH. Added it to the user PATH, then opened a new PowerShell.
- **Admin PowerShell:** opened in `C:\WINDOWS\system32`. Never trust that folder in Claude Code. Open a normal PowerShell with Win+R → `powershell`.
- **Disk full** during the first install (`ENOSPC: no space left on device`). The next try worked (14 GB free afterwards). Keep an eye on free space on C:.
- **Messenger shows only the link** (no preview) even though the Facebook Debugger works: normal for a new `github.io` site; the site itself is fine.
- **Images slow on phone:** lazy loading on mobile data; they appear after a moment. Not a bug.
- **Never paste login codes, passwords or keys into a chat.** Paste them only where they are asked for (the terminal).
