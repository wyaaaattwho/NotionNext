# Analog editorial art

To reuse a cover, assign its filename to a post slug in `ANALOG_ILLUSTRATIONS` in [config.js](../../../themes/analog/config.js). These covers follow the article, not its position on the homepage. Other posts use their Notion cover or `city-study-small.webp` if unavailable. `NEXT_PUBLIC_ANALOG_HERO_IMAGE` overrides the homepage lead only. `NEXT_PUBLIC_ANALOG_TITLE` overrides the motto under the blog name.

- Original AI-generated editorial illustrations, encoded with Sharp: [reward](./reward.webp) (1536 × 1024); [daisy](./daisy.webp), [moth](./moth.webp), [clock](./clock.webp) and [camera](./camera.webp) (762 × 508 each).
- Original vector spot illustrations: [disk](./disk.svg) and [minimum](./minimum.svg). The W monogram and book ornament are reusable components in [Prints.js](../../../themes/analog/Prints.js).

## City study / 01

The earlier full-bleed photograph and [collage](./collage/README.md) remain available as assets. Earlier lo-fi variants and the scanned-paper texture are documented in [LOFI-ASSETS.md](./LOFI-ASSETS.md).

Original theme illustration generated with the built-in imagegen tool on 2026-11-13. The anonymous figure is not a portrait of the site author.

Original asset: `city-study-original.webp` (1536 × 1024, 1,638,998 bytes). Encoded directly from the original generated PNG with Sharp `webp({ lossless: true, effort: 6 })`, without resizing or filtering. Raw decoded RGB pixels were compared and are identical.

Earlier exports: `city-study.webp` (1536 × 1024) and `city-study-small.webp` (800 × 533), both lossy WebP exports of the same original image.

## Generation prompt

Use case: photorealistic-natural. Asset type: wide editorial photograph for an independent AI researcher's personal website hero, landscape 3:2 or wider. Create an ORIGINAL early-2000s analog alternative-rock editorial city photograph, inspired by the visual language of desaturated 35mm street photography and independent magazine album booklets, NOT a recreation of any album cover. A still anonymous young adult in a dark unbranded coat, seen from behind or three-quarter back, face not identifiable, stands just right of center at an ordinary broad city crossing. Passing pedestrians and a bus become natural horizontal long-exposure motion streaks around them, with architectural verticals remaining recognizable. Strong contrast between a quietly sharp individual and a fast-moving street. Wide urban environmental composition with generous atmospheric negative space in the upper and left portions. Overcast diffused daylight; washed steel blue, slate, charcoal, dusty gray, dirty off-white with one tiny muted burgundy accent. Candid imperfect 35mm film scan, fine grain, slight halation, modest soft edges, believable optical blur, sophisticated understated tonal range. Contemporary usable photography with 2002 analog mood. No celebrities, no Avril Lavigne likeness, no recognizable album cover composition or pose, no text, no logos, no borders, no watermark, no guitars, no neon, no chrome, no glossy fashion advertising. Photograph only, not a website mockup.
