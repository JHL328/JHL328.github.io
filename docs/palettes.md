# Changing the homepage palette

The published homepage uses **Ocean**. The existing GitHub Pages workflow
publishes this repository's `main` branch. It builds with `_config.yml`, where
the production settings are:

```yaml
homepage_theme: "tidal"
preview_theme_selector: false
```

All four approved palettes remain in `assets/css/themes.css`:

| Palette | `homepage_theme` value |
| --- | --- |
| Ocean (current) | `tidal` |
| Summer | `coastal` |
| Meadow | `forest` |
| Earth | `earth` |

To switch later, edit only `homepage_theme` in `_config.yml`, keep
`preview_theme_selector: false`, build/preview the result, and commit/push to
`main`. No layout or content changes are needed. Brand logos keep their original
colors in every palette.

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

Local preview URLs can then use `?theme=tidal`, `?theme=coastal`, `?theme=forest`,
or `?theme=earth`. Do not add that override to the Pages deployment command.
