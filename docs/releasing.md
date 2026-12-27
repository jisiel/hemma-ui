# Versions and releases

Versions follow [Semantic Versioning](https://semver.org/). The public interface is the class names, the `data-hm-*` attributes, the CSS variables, the documented HTML structure, `window.Hemma` and the file names in `dist/`.

- **Major**: an app has to change its HTML or CSS.
- **Minor**: new components, variants, icons or variables.
- **Patch**: corrections that need no change in the app.

## Make a release

1. Set the version: `npm version 1.2.0 --no-git-tag-version`
2. Describe the changes in `CHANGELOG.md`. For a major version, say what an app has to change. While you work, the heading is `## 1.2.0 – Unreleased`, and the catalogue shows the version as unreleased. Put the date there when you release.
3. Run `npm run build` and `npm test`.
4. Run the test of the Jinja macros: `python -m unittest discover -s jinja`
5. Commit on a branch and merge it with a pull request. `main` takes no direct pushes.
6. Tag the merged commit and push the tag:

```
git switch main
git pull
git tag -a v1.2.0 -m "Hemma UI 1.2.0"
git push origin v1.2.0
```

7. The tag starts `.github/workflows/release.yml`, which makes a release on GitHub with the text from the changelog and `dist/` as a zip file. Check that it is there.

`dist/` is committed so that a tag holds everything an app needs. The build gives the same files every time from the same sources. A published version is never changed.

## Publish the catalogue

A pull request that is merged into `main` publishes the catalogue at https://hemma-ui.sirenelwing.se with GitHub Pages. The workflow is in `.github/workflows/catalogue.yml`. It uses the committed `dist/`, so changes in `src/` show after the next build is committed.

## Update an app

1. Read the changelog from the version in the app's `manifest.json` to the new one.
2. Check out the new tag and run `npm run vendor -- <folder in the app>`.
3. Look through the app in both themes and on a small screen, then commit the new copy.
