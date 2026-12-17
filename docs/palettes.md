# Changing the homepage palette

The redesigned homepage defaults to **Ink**. The existing GitHub Pages workflow
publishes this repository's `main` branch. It builds with `_config.yml`, where
the production settings are:

```yaml
homepage_theme: "ink"
preview_theme_selector: false
```

The four earlier palettes and Ink remain in `assets/css/themes.css`:

| Palette | `homepage_theme` value |
| --- | --- |
| Ink (default) | `ink` |
| Ocean | `tidal` |
| Summer | `coastal` |
| Meadow | `forest` |
| Earth | `earth` |

To switch later, edit only `homepage_theme` in `_config.yml`, keep
`preview_theme_selector: false`, build/preview the result, and commit/push to
`main`. No layout or content changes are needed. The moon button switches to dark mode independently of the light palette. This preference is stored locally if the browser permits it.

The public site omits the comparison controls and ignores saved preview
preferences and `?theme=...` query overrides. Its palette always follows the
compiled configuration, including when JavaScript is disabled.

For a local comparison only, use a separate override file outside the published
configuration:

```yaml
# preview.yml (local use only)
preview_theme_selector: true
```

```sh
bundle exec jekyll serve --config _config.yml,preview.yml
```

Local preview URLs can then use `?theme=ink`, `?theme=tidal`, `?theme=coastal`, `?theme=forest`,
or `?theme=earth`. Do not add that override to the Pages deployment command.
