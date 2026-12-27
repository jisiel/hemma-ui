# Versions and releases

Versions follow [Semantic Versioning](https://semver.org/). The public interface is the class names, the `data-hm-*` attributes, the CSS variables, the documented HTML structure, `window.Hemma` and the file names in `dist/`.

- **Major**: an app has to change its HTML or CSS.
- **Minor**: new components, variants, icons or variables.
- **Patch**: corrections that need no change in the app.

## Make a release

1. Set the version: `npm version 1.2.0 --no-git-tag-version`
2. Describe the changes in `CHANGELOG.md`. For a major version, say what an app has to change.
3. Run `npm run build` and `npm test`.
4. Update the example app: `npm run vendor -- examples/flask-app/static/vendor/hemma-ui`
5. Commit, tag and push:

```
git commit -am "Release 1.2.0"
git tag -a v1.2.0 -m "Hemma UI 1.2.0"
git push --follow-tags
```

`dist/` is committed so that a tag holds everything an app needs. The build gives the same files every time from the same sources. A published version is never changed.

## Publish the catalogue

A push to `main` publishes the catalogue with GitHub Pages. The workflow is in `.github/workflows/catalogue.yml` and is skipped until Pages is turned on for the repository. It uses the committed `dist/`, so changes in `src/` show after the next build is committed.

## Update an app

1. Read the changelog from the version in the app's `manifest.json` to the new one.
2. Check out the new tag and run `npm run vendor -- <folder in the app>`.
3. Look through the app in both themes and on a small screen, then commit the new copy.
