# DSMdex post kit

Open [Post studio](posts/001-burnout/Studio.html) in a browser. Everything needed to edit the five slides is embedded in that file. It works offline. Entry 001 is **It’s only 6 am**, a story about workplace burnout. It follows a barista facing another morning rush alone. [View the published carousel](https://www.instagram.com/p/Dg7bvWWkh9R/).

[Preview all five slides](posts/001-burnout/slides/preview.png) · [Standard slide 5](templates/05-support.png) · [Editorial instructions](AGENTS.md) · [Rights review](RIGHTS.md) · [Pinned introduction draft](START-HERE.md)

[Instagram profile](brand/PROFILE.md) · [Launch notes](posts/001-burnout/launch.md) · [Saved depression draft](drafts/major-depressive-disorder/Studio.html) · [Earlier OCD example](examples/the-loop/slides/preview.png)

The earlier drafts keep their original numbers outside the post sequence. Burnout is the only active Entry 001. Use the numbered files in the launch notes for Entry 001.

## Make the next post

1. Open the studio. Change the three-digit entry number and choose a pixel detail. Save a new editable copy for the next entry. Keep the DSMdex switch on for the selected identity. Switching it off removes the scanner and name from the slides.
2. In **The experience**, replace the opening phrase and three observations. Choose a new scene from your device and describe it for someone who can’t see the image. The source image stays local.
3. In **The explanation**, enter the topic, meaning, an overlooked detail and context. Insert a line break for long names. If the text does not fit, the previous preview stays visible and export controls pause until the new copy fits.
4. In **Prevention** and **Helping others**, update the artwork, its description, the two steps and the example of what to say. Check **Getting support** for the audience. Use the default referral and example unless the topic calls for a different support route. The [unnumbered support slide](templates/05-support.png) is ready for reuse.
5. Replace **Caption and sources** with the new post’s material. The editor updates slide descriptions automatically. Check the caption manually. **Text** downloads both the caption and alt text.
6. Select **Save editable copy** to download the entire draft with its new art. The original file stays unchanged. There is no autosave. Use the individual **PNG** buttons for 1080 × 1350 images, or **SVG** for scalable layouts with embedded artwork. Each SVG keeps body copy live and draws display lettering as paths. Change the heading in the studio.
7. Use the numbered files in order. The horizontal preview is for review only. Keep the work local until approved to share.

## Files for entry 001

- [01 · Experience](posts/001-burnout/slides/01-experience.png) · [02 · Explanation](posts/001-burnout/slides/02-explanation.png) · [03 · Prevention](posts/001-burnout/slides/03-prevention.png) · [04 · Helping others](posts/001-burnout/slides/04-helping-others.png) · [05 · Support](posts/001-burnout/slides/05-support.png)
- [Caption](posts/001-burnout/caption.txt) · [Alt text](posts/001-burnout/alt-text.txt) · [Clinical sources and scope](posts/001-burnout/sources.md) · [Unbranded preview](posts/001-burnout/unbranded/preview.png)
- [Colour system](brand/style.json) · [Artwork and prompts](brand/ART.md) · [Blank input](templates/entry.json) · [Caption worksheet](templates/caption.md)

## Optional source workflow

The studio above requires no installation. The programmatic workflow uses the enclosing website workspace’s existing Node.js dependencies, including Sharp for rendering and Puppeteer for the optional offline integration check. No website build or deployment is involved.

From this directory, use a new, unused directory for each entry. Fill its entry JSON, add the local image named in the JSON, and write a caption and source record. An exported entry JSON contains the filename. The saved HTML copy embeds the image. The support text is shared through `brand/style.json` in this workflow. Per-copy edits to the support message live in the saved HTML.

```sh
mkdir posts/002-your-topic
cp templates/entry.json posts/002-your-topic/entry.json
# Fill the fields, add scene.png, prevention.png, help.png, caption.txt and sources.md before rendering.
node tools/render.cjs posts/002-your-topic
```

The renderer replaces generated previews, slides, alternative text and Studio.html **inside the selected entry**. Keep manually saved versions under distinct filenames. The following commands regenerate the first entry and the unnumbered support slide, then run the tests.

```sh
node tools/render.cjs posts/001-burnout --shared
node tools/check.cjs
node tools/test-studio.cjs
```

The shared layout lives in `templates/layout.js`. The studio HTML source is `templates/studio.html.in`. Edit the source and regenerate when making structural changes. The five-slide sequence is deliberate. Keep additional reading and source information in the caption.

The Instagram profile is live. Check the entry’s launch notes for publication status. The pinned introduction is a separate draft. Neither a clinician nor a legal adviser has signed off on it.
