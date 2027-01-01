# Versions and releases

Versions follow [Semantic Versioning](https://semver.org/). The public interface is the class names, the `data-hm-*` attributes, the CSS variables, the documented HTML structure, `window.Hemma` and the file names in `dist/`.

- **Major**: an app has to change its HTML or CSS.
- **Minor**: new components, variants, icons or variables.
- **Patch**: corrections that need no change in the app.

## Make a release

1. Set the version: `npm version 1.2.0 --no-git-tag-version`
2. Describe the changes in `CHANGELOG.md`. For a major version, say what an app has to change. While you work, the heading is `## 1.2.0 – Unreleased`, and the catalogue shows the version as unreleased. Put the date there when you release.
3. Run `npm run build`, and commit the files it makes.
4. Take in the corrections of the main site, so that `stable` can move on to the new version. They are in `main` already, so this changes no file:

```
git fetch origin
git merge -s ours origin/stable -m "Take in the history of stable"
```

   Then push the branch and merge it with a pull request, as a merge commit and not squashed. `main` takes no direct pushes.
5. Run all tests in the three browsers on GitHub: `gh workflow run tests.yml --ref main`. Go on when they have passed.
6. Tag the merged commit. Push the tag, and set the branch `stable` to the same commit:

```
git switch main
git pull
git tag -a v1.2.0 -m "Hemma UI 1.2.0"
git push --atomic origin v1.2.0 HEAD:stable
```

`stable` publishes the new version as the main site, see "Publish the catalogue". GitHub refuses the push if the tests have not passed for that commit, or if step 4 was left out. Then neither the tag nor `stable` is changed. Do not force it.

7. The tag starts `.github/workflows/release.yml`, which makes a release on GitHub with the text from the changelog and a zip file. The text begins with which file to download, since GitHub always adds "Source code" too. `scripts/package.mjs` decides what is in it: `dist/` as `hemma-ui/`, the files and guides for Flask and Django, and the licence. Check that it is there, and that the main site shows the new version.

`dist/` is committed so that a tag holds everything an app needs. The build gives the same files every time from the same sources. A published version is never changed.

## Tests

GitHub runs the tests with `.github/workflows/tests.yml`: the browser tests in Chromium, the Jinja macros, and that `dist/` is built from the sources. They run for every pull request, which cannot be merged until they have passed. The rules for `main` and `stable` name the jobs "Browser tests (chromium)" and "Jinja macros", so change them in the settings of the repository too if a job gets another name. Started by hand, they run in Firefox and WebKit too, which is enough before a release.

While you work, run only what covers the change, for example `npx playwright test --project=chromium -g banner`. Add another browser when the change is likely to differ there. For the macros, run `python -m unittest discover -s jinja`, which needs `pip install flask django`.

## Publish the catalogue

GitHub Pages publishes two versions of the catalogue:

| Address | Shows | Comes from |
| --- | --- | --- |
| https://hemma-ui.sirenelwing.se | The latest release | `stable` |
| https://hemma-ui.sirenelwing.se/preview/ | What is being made for the next release, with a bar that says so | `main` |

A push to either branch publishes both, with `.github/workflows/catalogue.yml`. A merge into `main` therefore only changes the preview. The exception is a version that has its date in the changelog but no tag yet: GitHub Pages keeps the first site it gets for a commit, so that one is published when `stable` is set. The catalogue uses the committed `dist/`, so changes in `src/` show after the next build is committed. Search engines are asked to leave out the preview. `robots.txt`, `sitemap.xml` and `llms.txt` at the root of the main site tell search engines and AI tools what is there. They are written from the pages in `catalogue/components/` every time the site is built, so they are never edited by hand. Older versions are not published, since every zip file has the guide and the components of its version.

`npm run catalogue -- --preview` shows both on this computer, with the preview at http://localhost:4173/preview/. Both are then made from the files you have.

### Correct a text on the main site

A correction that is also true for the latest release does not have to wait for the next one. Merge it into `main` as usual, with the text in one commit and the built files in another. Then copy the commit with the text:

```
git fetch origin
git switch -c correct-a-text origin/stable
git cherry-pick -x <commit>
git push -u origin correct-a-text
gh pr create --base stable
```

Merge the pull request when the tests have passed.

Do not copy the commit with the built files. `dist/` in `stable` has to be the same as in the release, so that the site never shows something that cannot be downloaded. The workflow stops if it is not.

### What is protected

| | Cannot be |
| --- | --- |
| `main` | Deleted, overwritten, or changed without a pull request with passed tests |
| `stable` | Deleted, overwritten, or moved to a commit without passed tests |
| Tags that begin with `v` | Moved or deleted |

The rules are in the settings of the repository and hold for its owner too. If the main site is wrong anyway, take back the change with `git revert` on a branch from `stable`, and a pull request to `stable`. The files of a release are not affected.

## Update an app

1. Read the changelog from the version in the app's `manifest.json` to the new one.
2. Download the zip file of the new version from [Releases](https://github.com/jisiel/hemma-ui/releases) and unpack it.
3. Delete the folder `static/vendor/hemma-ui/` in the app and put the new `hemma-ui` folder in its place.
4. In an app that uses the macros, also replace `templates/hemma/` and `hemma_ui.py` or `hemma_ui_django.py` with the new ones in `flask/` or `django/`. If you have changed them, move your changes over. Keep `base.html`, `error.html`, `hemma_texts.html` and `app.css`, which are the app's own. The changelog says if they need a change.
5. Look through the app in both themes and on a small screen, then commit the new copy.

## Copy from the source code

This is for those who develop Hemma UI and want to try a change in an app. It needs Node.js. The command puts `dist/` in the app and replaces an earlier copy:

```
npm run vendor -- ../my-app/static/vendor/hemma-ui
```

The files for Flask and Django are in `jinja/`. Another framework gets a guide of its own only if there are files for it here and a test that follows the steps. Until then "In any framework" in `src/GUIDE.md` covers it.
