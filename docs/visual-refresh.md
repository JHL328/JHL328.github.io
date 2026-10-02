# Academic homepage visual refresh — version 3

This change stays on the existing Jekyll / GitHub Pages stack. The homepage uses
`_layouts/academic.html`, `assets/css/academic.css`, and `assets/js/academic.js`.
Content remains in `_pages/about.md`; profile links remain in `_config.yml`.

## Design and content

- A 222px profile column keeps the naturally proportioned portrait, name,
  Rutgers identity, location, email, and academic profiles together. The main
  column follows a traditional academic reading order: About me, Research
  interests, News, Selected publications, and Contact. The profile becomes a
  compact photo/name row with wrapping links on phones.
- A navy masthead, blue headings, teal links and section markers, white canvas,
  and pale teal collaboration note provide a more visible color hierarchy.
  System sans-serif type replaces the first version's large serif display.
- K2-V2 is presented as a complete open research entry, with the
  original title, team attribution, and paper/model/code destinations.
- News and contact information remain without empty template sections. The
  collaboration and internship invitation is a compact note below the bio.
- Google Scholar, X, GitHub, and LinkedIn remain available. OpenReview is added.
- Advisor, undergraduate, honors, and experience placeholders are preserved in
  a Liquid comment in `about.md`; they are not emitted into the rendered HTML.
- The paper is labeled **2025 / revised 2026**, matching its arXiv history.
  The original SVG contained a December 2024 date and unlabelled benchmark bars.
  It stays in the repository, while the new navy/teal graphic shows the training
  stages and parameter count without a quantitative benchmark comparison.
- Navigation points only to populated sections. Legacy `#-news` and
  `#-publications` anchors and `/about/`, `/about.html` redirects are retained.
- Citation hooks are still supported if citation elements are added. The feed
  is not requested when the page does not display counts. Analytics is included
  only when a tracking ID is configured.

## References inspected

The actual source and documentation were read; neither reference project was run.

- [PRISM](https://github.com/xyjoey/PRISM): restrained color hierarchy and complete
  publication metadata. The second version favors smaller sans-serif headings
  and a traditional profile/content layout in response to user feedback.
- [academic-homepage-template](https://github.com/w-r-s/academic-homepage-template):
  wide biography/portrait pairing, complete publication rows, and date-led news.
- [K2-V2 on arXiv](https://arxiv.org/abs/2512.06201): first submission on
  December 5, 2025; revision on September 17, 2026.

## Comparison with version 1

Version 1 used a warm off-white canvas, burgundy accent, large serif name,
right-aligned portrait, and editorial section labels. Version 2 instead uses
an academic profile column, distinct research-interest section, date-led news
before publications, larger author/metadata text, tighter section spacing, and
blue/teal publication links. The large conversational contact headline is gone.

The first iteration's source, screenshots, standalone HTML, patch, and QA report
are preserved in the sibling `version-1-backup` directory. Library replacements
retain each existing file identity and the prior revision. The first version is
not removed from the working history or those deliverables.

## Standard local preview

With Ruby 3.1 and the Gemfile dependencies installed:

```sh
bundle exec jekyll build
bash run_server.sh --host 127.0.0.1 --port 4000
```

Open <http://127.0.0.1:4000/>. `run_server.sh` now invokes the standard Jekyll
`serve --livereload` command; the former `liveserve` command was not provided
by the repository's dependencies.

For this Mac's isolated environment, use the sibling script:

```sh
bash ../homepage-runtime/preview.sh
```

That script uses the already installed Ruby 3.1.6 and task-local gems. It does
not alter system Ruby or require accepting the Xcode license. Its preview-only
configuration disables live GitHub metadata requests and uses a localhost URL.
The production config keeps `https://jhl328.github.io` as its canonical URL.

No remote push, pull request, merge, or deployment is part of this change.

## Version 3: controlled palette comparison

Four coordinated themes use the supplied palettes while keeping the same
structure, dimensions, biography, papers, education, and experience:

- `?theme=tidal`: Ocean Sunset — deep teal, mint, and a small warm highlight.
- `?theme=coastal`: Summer Dream — a light cream header, cyan-blue headings,
  and a coral navigation indicator. Body links use a darker companion shade.
- `?theme=forest`: Meadow Green — deep blue, turquoise rules, pale green notes.
- `?theme=earth`: Earthy Tones — brown headings, copper rules, warm paper.

The theme selector is gated by `preview_theme_selector`, which defaults to
`false` in the site configuration and is enabled only by the local preview
override. Add `&preview=off` to any theme URL for a clean comparison. To select
one final theme, set `homepage_theme` and leave the preview flag false; no
layout rewrite is needed. Explicit theme URLs override saved preferences.

Version 3 adds verified publication and career data in `_data/publications.yml`
and `_data/career.yml`. See [content-sources.md](content-sources.md) for exact
sources, author-version distinctions, and the unresolved PhD start-month
conflict. The prior two versions are kept in the sibling `version-1-backup`
and `version-2-backup` folders and in the existing Library file histories.

## Version 4: local accent palettes

The current preview follows the observed color placement on
[Yujin Tang's homepage](https://yyyujintang.github.io/): white page and navigation,
dark body text and headings, color on short section underlines, active navigation,
links, and small metadata labels. The reference was inspected in the browser;
no reference project code was executed or personal content copied.

All four palettes now keep the same white canvas and neutral typography.
Primary and secondary palette colors appear only in section rules, topic tags,
publication metadata, resource buttons, date labels, and the existing paper
illustration. The four theme query parameters remain unchanged. The comparison
control is still preview-only, and `&preview=off` hides it.

The career section now says **Internship**, with only IFM MBZUAI Silicon Valley
Lab displayed. All four RA/visiting entries remain in `_data/career.yml` with
`visible: false`. The navigation points to `#internship`; `#experience`,
`#internships`, and `#background` remain valid legacy anchors. Education and
verified publications are unchanged. The preceding full-page color treatments
and canonical deliverables are preserved in the sibling `version-3-backup`.

## Version 5: original figures and a narrower framed layout

Two user-provided reference screenshots were downloaded to this Mac and inspected
as pixels. The updated page uses a 980px maximum content width, a 216px desktop
profile column, and a 32px column gap. Thin neutral borders frame the profile,
biography, paper thumbnails, and compact education/internship rows. The white
canvas and four local accent palettes are unchanged.

Every publication now uses the actual Figure 1 cropped from its source PDF;
see [paper-figures.md](paper-figures.md). Images are contained within consistent
thumbnail frames without cropping or recoloring. Activating a figure opens a
keyboard-accessible dialog with a fit-to-window view, an actual-size scrollable
view, and its source PDF link. Without JavaScript the link opens the source PDF
at the relevant page. The former K2 overview illustration is retained in source
but is no longer displayed.

Profile links use locally embedded SVGs with visible text labels, including
Google Scholar, OpenReview, and X. [profile-icons.md](profile-icons.md) records
the exact sources, licenses, and the semantic book icon used for OpenReview.
No third-party script or icon-font service is required. V4 canonical assets
and edited source snapshots are retained in the sibling `version-4-backup`.
# V6 — official institution and platform marks

Education now displays small, original marks for Rutgers–New Brunswick, UCSC,
and Fudan. Internship displays MBZUAI's compact mark from the IFM official
website beside the exact IFM lab name. The two-column date/content arrangement
is retained, with the mark beside the institution name and degree or role.
On phones, the dates stack above the logo and text so the names keep enough room.
Sources and the choice of compact web marks are documented in
`docs/institution-logos.md`.

The profile's platform marks use local, original branded artwork with fixed
brand colors, including the owner's requested classic Twitter blue bird while
keeping the X profile URL. Visible platform names remain the accessible link
labels. Institutional and platform images are decorative beside those names.
Email keeps its neutral envelope, since it identifies a contact method rather
than a particular mail service. The four page themes continue to control only
the site's existing local accents.
