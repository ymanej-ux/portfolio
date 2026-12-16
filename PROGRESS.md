# PROGRESS.md

Where I am in my web development course, so the next session can continue without re-reading old chats.
Last updated: 2026-12-16. Course: Level 3 (Claude Code power tools), prompts 26–40.

## What we built

**Portfolio** (this repo, live at https://ymanej-ux.github.io/portfolio/)
- Hero: my photo (round, blue ring), "Open to developer roles" status pill, gradient name, grid and glow background, entrance animations
- Skills in 4 groups; tech tags on every project; bento grid (Pickleball, CE Empanada and Template cards are big)
- 7 projects: Pickleball, Water Refilling (video), Pharmacy POS, CE Empanada (real business, live site), Small Business Template (+3 demos), English tutoring landing page, this portfolio
- Header: "E" badge logo + full name, hamburger menu on phones, "you are here" marker (`aria-current`), `--header-height` variable
- Favicon, Content-Security-Policy, CSS-only scroll reveal, `prefers-reduced-motion` respected
- **Light / dark mode switch** (lesson 31, `c5601ab`, live): last item of the menu (icon on computers, a row in the phone menu). All colors are CSS variables; `:root[data-theme="light"]` swaps them (contrast checked). `theme.js` loads in `<head>` without `defer` (no flash). I wrote `getStartingTheme()` myself: saved choice → device setting → dark.
- `CLAUDE.md` (project memory with my "How I work" rules)

**Other repos** (all on GitHub Pages under `ymanej-ux`)
- `carinderia`: reusable small business template (site.json + menu.json); opt-in animations, photo slider, autoplay with Pause. Has its own `PROGRESS.md` (pushed, `3873192`).
- `demo-salon-cebu`, `demo-resort-elnido` (with animations), `demo-tutoring-davao`
- `demo-english-tutoring`: "Sinag English" landing page + `COPYWRITING.md` (12 copywriting rules and a client checklist)

**Tools**
- Claude Code installed in the terminal (`claude`), signed in, manual permission mode
- `C:\Users\Yman\explore\todo`: someone else's todo app, read and given a "Clear completed" button (study only, not committed)

**Lessons done:** 23–38
- 23–29: demo sites, animations, landing page, CLAUDE.md, stopping Claude, reading other people's code, @ mentions
- 30: PROGRESS.md and the context window (`/context`, `/compact`, `/clear`, new session, `/resume`)
- 31: Learning output style (Claude leaves a `TODO(human)` for me, then checks my code). Built the light/dark switch.
- 32: `/model` and `/usage`
- 33: Skills. Made `/new-client-site` in `carinderia/.claude/skills/new-client-site/SKILL.md` (commit `0583068`, not pushed). It asks 6 questions, copies the template to `C:\Users\Yman\demo-<type>-<city>`, fills `site.json` and `menu.json`, checks contrast, tests, and commits. Tried on 2026-12-15 with a real business: CE Empanada (live).
- 34: Subagents. Three reviewers (accessibility, SEO, phone speed) worked at the same time and reported 11 problems. Fixed the top five: "Remote Web Developer" in the visible text, small thumbnail copies (`*-small.webp`, 1,065 KB → 231 KB), no more page jump while loading (`has-js` is now set on `<html>` by `theme.js`), screenshots stay readable when zoomed in, and the phone menu scrolls on low screens.
- 35: Safe permissions. Wrote `carinderia/.claude/settings.json`: read-only git commands run without asking; deleting, installing and uploading always ask.
- 36: Hooks. After Claude edits an HTML, CSS, JS or JSON file in this project, Prettier formats that file automatically. Files: `.claude/settings.json` (turns the hook on), `.claude/hooks/format.mjs` (the script), `.prettierrc.json` (120 characters per line). Prettier 3.10.3 is installed globally (`npm install -g prettier@3.10.3`), so this repo has no `package.json`.
- 37: MCP. Added Mozilla's MDN server (`mdn`) to this project with local scope: web docs and browser support data. No download, account or key. The setup is saved in `C:\Users\Yman\.claude.json`, not in this repo. Tested: Claude looked up `animation-timeline: view()` (Safari 26+, Firefox 159+, Chrome 115+).
- 38: Branches and pull requests. Installed GitHub's command-line tool (`gh` 2.106.1). Built a testimonials section ("Reviews" in the menu) on the branch `add-testimonials`, with clearly labelled sample text. Do not merge it until the quotes are real.

**What I learned about branches and pull requests (lesson 38)**
- Branch = my own copy of the project where I can try things. `main` = the finished version, and for this site `main` is the live website.
- Commit = save a snapshot on my computer. Push = upload my commits to GitHub. Pull request (PR) = "please look at my change before it goes into `main`". Review = read the "Files changed" tab. Merge = put the change into `main` (here it also publishes the site).
- A draft PR cannot be merged until I click "Ready for review". Good for work that is not finished.
- Formatting goes in its own commit first, so the real change stays small and easy to review.
- Adding one menu link can break the header on tablets. Always test the widths between phone and computer too.
- After a merge: `git switch main`, `git pull`, then `git branch -d add-testimonials`.

**What I learned about MCP (lesson 37)**
- Claude is the phone, MCP servers are the apps: each one gives Claude new tools. My claude.ai connectors (Gmail, Drive, Calendar...) are MCP servers too.
- Scopes: local = only me, only this project (default); project = `.mcp.json` in the repo, shared with everyone (never put keys in it); user = only me, all my projects.
- Check: `claude mcp list`, or `/mcp` inside `claude` in the terminal. Remove: `claude mcp remove mdn -s local`. A new server shows up in a new session.
- Risks: a server can see what Claude sends it, and a local server runs on my computer. Text that a server returns can hide instructions for Claude (prompt injection): read before I approve. Install only from sources I trust, and remove what I don't use.
- The MDN server is an experiment: Mozilla stores data about the questions and may stop it any time. Never put passwords or client data in a question.

**What I learned about hooks (lesson 36)**
- A hook is a command that Claude Code runs by itself when something happens. `PostToolUse` = after Claude uses a tool; the matcher `Edit|Write` = only file edits. It does not run when I edit a file myself in VS Code.
- The first edit of an old file can reformat the whole file. Tested on copies: `contact.js` stays the same, but `index.html` and `style.css` change a lot (big `git diff`). Good habit: format such a file in its own commit first.
- See the hooks with `/hooks` in the terminal `claude`. Turn all hooks off: `"disableAllHooks": true` in `.claude/settings.local.json`.

**What I learned about permissions (lesson 35)**
- Order: deny, then ask, then allow. An ask rule wins even if another file allows the same command.
- Manual = asks before most changes. Accept edits = file edits run without asking, and so does `rm` inside the project folder (unless an ask rule stops it). Plan = reads and plans first, changes nothing until I agree.
- Tested in a temporary folder in Accept edits mode: without the rules `rm a.txt` deleted the file; with the rules it was stopped.
- Rules match the text of the command. They are a safety net, not a wall: a script can still delete files.
- The rules work only in the project folder that has the file (now: carinderia).

**What I learned about subagents (lesson 34)**
- A subagent is a helper Claude with its own chat. It gets one clear job and sends back only a report.
- Good for big work that splits into separate parts. Not needed for small fixes (three helpers use more of my limit).
- Always check a report before using it: one suggested fix was incomplete.

**What I learned about models (lesson 32)**
- Haiku = fastest, uses the least of my limits. Sonnet = everyday work. Opus = smart, for planning and hard bugs. Fable = smartest, costs the most (may not be on my Pro plan).
- Typo → Haiku. New page → Sonnet. Planning a big app or a hard bug → Opus.
- `/usage` shows the 5-hour limit and the weekly limit (the weekly one matters more). On 2026-12-15: 5-hour 9%, weekly 20%, extra usage off.
- A long chat uses up the limit faster (every message re-sends the whole conversation), so a new session also saves usage.

**What I learned about JavaScript (lesson 31)**
- JavaScript is case sensitive: `"light"` and `"LIGHT"` are different. Use `===`.
- `return` gives the answer AND stops the function. The order of the `if`s is the decision.

## Not finished

- Testimonials (branch `add-testimonials`): ask clients for a real quote and permission to publish it, replace the samples, delete the "Sample" labels and their CSS rule, then merge.
- Facebook share image (`images/share.png`) still shows the old design without my photo. Planned for after the course, then "Scrape Again" in the Facebook Sharing Debugger.
- Google Search Console: sitemap showed "Couldn't fetch". Check again; use URL Inspection → Request indexing if still stuck.
- Practise pressing **Esc** in the terminal to stop Claude mid-task (lesson 27 was done in the desktop app).
- `demo-salon-cebu` and `demo-tutoring-davao` use the older template files (fine, the new features are opt-in).

- Left from the lesson 34 review: hide-and-fade of the hero text slows the first view; links inside text need an underline; keyboard focus can hide under the header; the lightbox caption is not read aloud on Next/Previous; one page per system for Google; a "Website by" link on the demo sites.
- CE Empanada moved to Cloudflare Pages on 2026-12-15: https://ce-empanada.pages.dev/ (updates by itself after each push). Reason: my home Wi-Fi provider cannot reach GitHub Pages over IPv6, so pages took minutes to open. The old github.io address stays on. Facebook link changed, Search Console added and sitemap sent. Photos and video made lighter (first load about 186 KB in a lab test). Still to do: Request Indexing for the new address from 2026-12-16 (daily quota was used up), report the IPv6 and DNS problems to the provider.
- Light mode not yet checked on my real phone.
- Carinderia repo: 4 untracked files (`googlecd25d86c76499040.html`, `images/usermanagement*.webp`, `images/waterrefillingvideo.mp4`), and the new "portfolio" entry in `carinderia/.claude/launch.json` is not committed.
- Output style is still **Learning**. Switch back to Default when I just want the work done.

## Next three steps

1. ~~Start a new session and prompt 33~~ Done 2026-12-15. In that session Claude checked the **live** site at phone width (375px) in its browser: one card per row, page not wider than the screen, hamburger menu opens, light/dark switch works and is remembered after reload, no Console errors. (A real phone is still the final test, see step 2.)
1b. ~~Try the skill and prompt 34~~ Done 2026-12-15. Prompts 35, 36, 37 and 38 done too. Next: prompt 39 of the course.
2. Open the live portfolio on my real phone: light/dark switch (Menu → "Switch to light mode", close and reopen the browser: it should stay light), hamburger menu, "you are here" bar, one card per row.
3. In the terminal: try `/context`, `/model`, `/usage` and `/resume`, and practise Esc on a small change.

## Problems we found (and what fixed them)

- **Phone layout bug (fixed in `d40dd38`):** after the hamburger change, part of the phone CSS ended up inside a too-small `@media` block, so phones 371–700px wide showed two card columns and a page wider than the screen. Lesson: when adding a new `@media` block, check where the old block's `}` is; test real screen width with `visualViewport.width`, not `innerWidth`.
- **`claude` not recognized:** the install worked but `C:\Users\Yman\.local\bin` was not in PATH. Added it to the user PATH, then opened a new PowerShell.
- **Admin PowerShell:** opened in `C:\WINDOWS\system32`. Never trust that folder in Claude Code. Open a normal PowerShell with Win+R → `powershell`.
- **Disk full** during the first install (`ENOSPC: no space left on device`). The next try worked (14 GB free afterwards). Keep an eye on free space on C:.
- **Messenger shows only the link** (no preview) even though the Facebook Debugger works: normal for a new `github.io` site; the site itself is fine.
- **Images slow on phone:** lazy loading on mobile data; they appear after a moment. Not a bug.
- **Preview opened the wrong site:** a session started in the `carinderia` folder reads `carinderia/.claude/launch.json`, so "portfolio" opened the carinderia site. Fixed by adding a "portfolio" entry there (port 8003, `--directory C:/Users/Yman/portfolio`). Simpler: start the session in the portfolio folder.
- **Screenshot showed pale colors right after switching theme:** only the 0.2s CSS transition still running. Check the real color with `getComputedStyle`, not a screenshot taken too early.
- **Never paste login codes, passwords or keys into a chat.** Paste them only where they are asked for (the terminal).
