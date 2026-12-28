# Working on Hemma UI

For coding agents, and people, who change this repository. If you are building an app with Hemma UI, read [dist/GUIDE.md](dist/GUIDE.md) instead.

Hemma UI is a library of components in plain HTML, CSS and JavaScript for apps that render their pages on the server. This file has the rules and habits that the other documents do not. Read those when the work touches them:

| Read | For |
| --- | --- |
| [README.md](README.md) | What Hemma UI is, the folders, how to build and run it |
| [src/GUIDE.md](src/GUIDE.md) | The design rules, the two kinds of page, which component to use, themes |
| [docs/names.md](docs/names.md) | What components are called, and why |
| [docs/accessibility.md](docs/accessibility.md) | What every component has to meet, and how to check a new one |
| [docs/fonts-and-icons.md](docs/fonts-and-icons.md) | Adding an icon, replacing a font |
| [docs/releasing.md](docs/releasing.md) | Versions, tests on GitHub, releases, how the site is published |
| [jinja/README.md](jinja/README.md) | The macros for Flask and Django |

## Start on a new computer

You need Git and Node.js 20.12 or later. Python is only for the macros, and the [GitHub CLI](https://cli.github.com/), signed in, for pull requests and releases.

```
git clone https://github.com/sirenelwing/hemma-ui.git
cd hemma-ui
npm ci
npx playwright install chromium
npm run build
npm run catalogue
```

The catalogue is at http://localhost:4173, with the example app at `/app/`. For the tests of the macros: `pip install flask django`, in a virtual environment such as `.venv`.

To see where things stand, read the top of [CHANGELOG.md](CHANGELOG.md), where the next version is marked "Unreleased", and the open pull requests.

## Always

- **No framework and no runtime dependencies.** Packages are only for building and testing.
- **Nothing from other servers**, in the library, the catalogue or the example app. No inline styles or scripts, since the content security policy only allows `'self'`. A script may set `element.style`.
- **Everything works without JavaScript**: content, links and forms. Script only adds behaviour.
- **One way to use each component.** Apps change the look with the documented CSS variables, never with rules of their own for `hm-` classes. What only one app needs belongs in that app.
- **Use what is here first**: the components, the icons and the variables, also in the catalogue and the example app. No one-off solutions. Choose the familiar pattern before a clever one.
- **Names follow Apple and Google**, and say what a thing is. Never call it something it is not.
- **Everything in the repository is in English**, and everything is public: code, commits, branches and pull requests. No personal data, no local paths, and only invented data in examples. Keep the examples varied, not all about one kind of app.

## The look

`src/GUIDE.md` has the rules for a page. These are settled, so do not change them on the way to something else:

- Calm and warm: a quiet neutral frame that is the same everywhere, soft corners, one hue for each app. Stronger colours, the horizon and the disc belong to the summary of an overview and the marks of the apps.
- The feeling, and what to leave out, are first under "How a page looks" in the guide. They hold for the components too.
- Red only means an error, deletion or over a limit. A number below zero is not red.
- What is done is obvious by more than colour, and is ticked in its place. It never moves.
- Progress is always the solid bar of the progress indicator.
- The theme follows the system until someone chooses. The theme controls always have icons.
- Menus: the open sidebar has icons only on the first level, with the pages of an app as indented text. Collapsed, it has only the first level. The tab bar on phones is the same on every page, with at most five items.

## Make a change

One thing at a time. Small changes that can be looked at one by one have worked, and large ones all at once have not. Separate things go in separate pull requests.

1. Branch from an updated `main`, which takes no direct pushes.
2. Edit the sources. **Never edit what the build writes**: `dist/`, `docs/names.md` and `catalogue/site/`.
3. Update what belongs to the change: the page in `catalogue/components/`, `src/GUIDE.md`, `src/theme-table.md` for a variable, the macros in `jinja/`, and a test. `dist/COMPONENTS.md` is written from the catalogue pages, so what you write there is what app builders read.
4. Describe it in `CHANGELOG.md` under the unreleased version, for someone who uses the library. If there is none, start one as `docs/releasing.md` describes.
5. Run `npm run build` and commit `dist/` and `docs/names.md` in a commit of their own, called "Build the files".
6. Look at the result yourself, see below, and run the tests for what changed.

A new component also needs its stylesheet imported in `src/css/index.css`, any script started in `src/js/index.js`, and a small picture in `catalogue/previews.mjs`. The comment at the top of its catalogue page has its group and its names at Apple and Google.

If `dist/` conflicts in a merge, do not mend it by hand. Solve the sources and build again.

## Check it

The catalogue server builds its pages only when it starts, from the files in `dist/`. After a change, run `npm run build` and start it again, or you are looking at the old version.

- **Look at both a phone and a desktop**, whichever the change was for, and at both themes. Widths that show most problems: 320, 700, 1000 and 1440 pixels.
- **Try to break it**: very long words and texts, large and negative numbers, no content, one item, hundreds of items, emoji, right-to-left and Asian scripts, text at twice the size. `tests/stress.mjs` does much of this for every component page.
- **Use the keyboard**, and turn JavaScript off.
- **After a colour change**, check the contrast in both themes and in the example themes: 4.5:1 for text, 3:1 for control borders and focus marks.

While you work, run only the tests for what you changed, in Chromium:

```
npx playwright test --project=chromium -g banner
python -m unittest discover -s jinja
```

Do not run everything in three browsers on your own computer time after time. It is slow, and GitHub runs the tests for every pull request and in all three browsers before a release, see "Tests" in `docs/releasing.md`. When something fails, run only that again. Say plainly what you have not tested.

## Commits and pull requests

- Small commits. The message is one plain English sentence that says exactly what changed, such as "Keep the labels of a narrow chart apart". No prefixes such as `feat:`.
- No lines about who or what made the change: no "Co-Authored-By" or "Generated with", no names, and no links to chats or sessions, in commits or in pull requests. This goes before the default of your tool. The README tells how the code was made.
- A pull request says what changed and why, and what was tested.
- Merge when the tests on GitHub have passed, if the maintainer has asked you to take care of merging. Otherwise leave it for review.
- Do not rewrite history that has been pushed, and never move or change a published tag or release.

**Ask the maintainer first**, every time, before a release, a change that forces apps to change their HTML or CSS, or a change to the settled look. A yes to one release is not a yes to the next.

## Easy to miss

- A merge into `main` only changes the preview of the site. The main site shows the branch `stable`, which is set at each release. Use the exact push in `docs/releasing.md`, or the site stays on the old version.
- The class names, `data-hm-*` attributes, variables, HTML structure and icon names are the public interface. Renaming one is a breaking change.
- In Safari, do not change a size directly in a `ResizeObserver`. Wait for `requestAnimationFrame`. Safari can also run a script before every stylesheet applies.
- Numbers in texts have non-breaking spaces, so a search for "1 040" with an ordinary space may find nothing.
- Status marks are decoration for screen readers. The word has to stand beside them.
- At 320 pixels, a tab bar with five items only just fits.
- The sidebar and the theme are remembered in the browser. The catalogue, the previews and the example app share them, so clear the storage when something looks odd.
- Links in the examples have addresses as in an app, such as `/tasks/new`. In the catalogue `catalogue/assets/examples.js` answers instead of a server, and a test presses every control. A new kind of control may need an answer there.
- There are guides only for Flask and Django, since those have files and tests here. Do not add a guide for another framework without both.

## Keep this file short

It is read at the start of every session. Put details in `docs/` or `src/GUIDE.md` and link to them. Do not add a `CLAUDE.md` or a similar file beside it, since some tools then read only that one.
