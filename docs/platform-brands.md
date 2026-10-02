# Official platform brand assets

Retrieved and inspected on 2026-10-01. The selected files live in
`haolong-homepage/images/platforms/`. They preserve the downloaded originals;
none is recolored, redrawn, traced, cropped, or made theme-dependent. Image
elements should preserve their aspect ratios. The brand marks identify links
to the user's profiles and do not imply endorsement.

| Platform | Selected file | Official source page | Direct download | Version and dimensions | Original appearance |
| --- | --- | --- | --- | --- | --- |
| Google Scholar | `scholar.ico` | <https://scholar.google.com/> (its HTML favicon link) | <https://scholar.google.com/favicon.ico> | Current favicon retrieved 2026-10-01; ICO contains 4 sizes, largest 48 × 48 | Blue graduation cap, light-blue circular element, transparent background |
| OpenReview | `openreview.png` | <https://openreview.net/> | <https://openreview.net/images/openreview_logo_512.png> | Current official website asset; 512 × 512, 16-bit RGB PNG | Dark-red square, white “Open Review” and gray “.net”; the actual brand image, not the former generic book symbol |
| Twitter (classic bird) | `twitter.svg` | <https://about.twitter.com/en/who-we-are/brand-toolkit> (historical page now redirects to X) | <https://about.twitter.com/content/dam/about-twitter/en/brand-toolkit/downloads/twitter-logo-01282021.zip> | Official 2021-01-28 package; `Twitter logo/SVG/Logo blue.svg`, archive timestamp 2020-06-26, Adobe Illustrator 24.2.0; viewBox 0 0 248 204 | Classic blue bird, exact SVG fill `#1D9BF0`, transparent background |
| GitHub | `github.svg` | <https://brand.github.com/foundations/logo> | <https://brand.github.com/GitHub_Logos.zip> | Current package; `GitHub Logos/SVG/GitHub_Invertocat_Black.svg`, archive timestamp 2026-01-09; 98 × 96 | Current black Invertocat, exact SVG fill `black`, transparent background |
| LinkedIn | `linkedin.png` | <https://brand.linkedin.com/downloads> and <https://brand.linkedin.com/in-logo> | <https://content.linkedin.com/content/dam/me/business/en-us/amp/xbu/linkedin-revised-brand-guidelines/logos/in-logo.zip> | Current download package directory timestamp 2025-02-12; selected `in-logo/LI-In-Bug.png` timestamp 2019-06-10; 635 × 540 RGBA | Original blue [in] mark, white lettering, lower-right ® and transparent background |

## Visual and source verification

- Scholar, OpenReview, and LinkedIn selected files were opened directly with the image viewer.
- GitHub and Twitter SVG source was read in full. Both contain only drawing/style/clip-path content, with no script, foreignObject, external resource reference, or currentColor. The corresponding PNG from each same official archive was opened for visual verification. The selected SVGs have also been verified in the live browser preview.
- `/usr/bin/xmllint --noout` validated both SVG files successfully (exit 0).
- Alternate/legacy GitHub PNG is retained only in this research directory as `GitHub-Mark-legacy.png`; only the current SVG remains in the repository's platform directory.
- No reference code was executed and no package or font was installed.

## Brand usage provenance

These are platform trademarks/brand assets, not new original artwork and not universally MIT/CC0-licensed icons. Use them with the platforms' applicable brand guidelines. GitHub's current logo page expressly describes standalone social/profile buttons; LinkedIn's [in] page permits profile links and social-media icon lineups using its supplied colors. Twitter's historical package is retained because the user explicitly requested the classic bird, with the profile link remaining on x.com.

- GitHub guidelines: <https://brand.github.com/foundations/logo>
- LinkedIn guidelines: <https://brand.linkedin.com/in-logo>
- Historical Twitter guidelines: <https://about.twitter.com/content/dam/about-twitter/en/brand-toolkit/downloads/twitter-external-brand-guidelines-01272021.pdf>
- Scholar and OpenReview were obtained directly from their own websites. No separate permissive logo license was identified; do not describe them as public-domain or MIT artwork.

## SHA-256 of selected original files

```text
693d7abe6f899646cc2e96856723b45e95f71885a54910b2749f6decdf7e1ee1  github.svg
3c0149f26168b5fe0f43e68664abe40341a6443b3cd435d18a73e12f64f8b600  linkedin.png
03670510db59b06524e1376054b2cbdb9cd705007099c3d21bcee164ba2957ec  openreview.png
8dac42076bd03098a771ac315fa277e0b70fa3030cc708554d74ed506fa3c2de  scholar.ico
c1bd51e114753f99252a3a188249026e184becda90451dec0a1643bfcf85e297  twitter.svg
```
