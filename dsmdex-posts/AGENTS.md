# DSMdex post guide

## Default for every new carousel

Use **[Entry 001 · Burnout](https://www.instagram.com/p/Dg7bvWWkh9R/)** as the template for every future DSMdex carousel unless the creator explicitly requests a different format. Start with the [five-slide preview](posts/001-burnout/slides/preview.png), [entry data](posts/001-burnout/entry.json) and [caption](posts/001-burnout/caption.txt). The saved files work offline.

Keep the five-slide order, visual identity, voice, two practical examples and final call to seek support. Create a fresh story, illustrations, actions and evidence for the new topic. The earlier three-slide drafts are historical examples only.

**One story connects the slides.** In Entry 001, a barista mixes up a familiar order. The reader then learns the morning shift lost a staff member. That detail makes both next steps specific. The barista can ask for another person on the roster, and a colleague can offer to cover the till. For each new entry, find an equally concrete link between what happened, what someone could ask for and what another person could offer.

## Purpose

Create independent, compassionate mental health education for a general audience. Use Australian English. A reader should leave with words for an experience, a better understanding of its context and one practical way to seek support.

The user chose **DSMdex** and the pixel scanner for the working identity. Keep them as the default. The user understands there is a naming concern and wants to proceed with awareness material. Keep the distinction between drafting and public distribution clear. See [the rights review](RIGHTS.md). No clinical, legal or institutional approval has been established.

## Make one entry

1. Check `posts/` and create `posts/NNN-short-title/` with the next unused three-digit number. Numbers identify stories and have no diagnostic meaning. Preserve published entries. The [held depression draft](drafts/major-depressive-disorder/Studio.html) and [archived OCD demonstration](examples/the-loop/slides/preview.png) sit outside the publishing sequence.
2. Choose **one experience and one teaching point**. Start with a concrete moment, such as a barista mixing up an order they know by heart. Allow a topic to return in a different story. Specify whether the topic is a diagnosis, a symptom or another experience. Burnout is a work-related phenomenon in [WHO’s classification](https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon). Do not turn posts into a guessing game or screening tool.
3. Read current public patient guidance before drafting. Start with [healthdirect](https://www.healthdirect.gov.au/healthcare-and-services/mental-health), [NIMH](https://www.nimh.nih.gov/health/topics) or another relevant health authority. Check the particular detail with a second authoritative or specialist source. Record which source supports each claim, the date checked, what is fictional and what remains uncertain in `sources.md`. Give readers direct source links in the caption.
4. Copy [the blank entry](templates/entry.json), set `number` to match the folder and keep `status` as `draft`. Populate **both** objects in `actions`. Store the three new illustrations beside `entry.json` and supply an accurate `artAlt` for each. The default files are `scene.png`, `prevention.png` and `help.png`. Select a pixel motif from `coffee`, `music`, `key`, `dots`, `moon`, `spark` or `heart`. Use `dots` if no object fits.
5. Write `caption.txt` and `sources.md` before rendering. From this folder run `node tools/render.cjs posts/NNN-short-title`, substituting the new folder. Always supply the path because the renderer defaults to Entry 001. Alternatively, use [Post studio](posts/001-burnout/Studio.html) offline and save a new editable copy. Replace all topic-specific text, images, image descriptions and source notes.
6. Inspect all five slides at full size and at 360 pixels wide. Read the slide text aloud, verify the picture matches the story, check the clinical claims against the links, and review alt text. Fix overflow by shortening copy. Never shrink the health information to fit.
7. Keep new work as a draft unless asked to publish. A request for a concept, asset or review does not authorise posting. Record any human or professional review accurately.

## The five slides

| Slide | Fixed job | Fields and constraints |
| --- | --- | --- |
| [1 · One possible experience](posts/001-burnout/slides/01-experience.png) | Open on a recognisable moment in everyday life. Use a short hook and three first-person observations that show what changed, how it feels and its impact. Save the topic name for slide 2. | `hook` usually runs 12–18 characters. Use exactly three single-line `signs`, ideally under 38 characters each. Pair them with a new opening scene. |
| [2 · One possible explanation](posts/001-burnout/slides/02-explanation.png) | Name the topic and explain it in plain language. Use the mint **Easy to miss** panel to reveal an overlooked detail from the story. Explain why one scene alone cannot establish a cause. | Keep this slide text-led. Allow up to two lines for `condition`, four for `meaning`, four for `insight` and three for `context`. Include relevant overlap, timing or impact without a diagnostic checklist. |
| [3 · What you can do](posts/001-burnout/slides/03-prevention.png) | Speak to the person having the experience. Give two specific steps to ease the difficulty or reduce risk where supported by evidence. Include help from others or changes to the setting when relevant. | Use `actions[0]`. Add a topic-specific label, a new scene and a mint speech bubble with a request the person could make. Only discuss prevention when appropriate for the topic. |
| [4 · How to help](posts/001-burnout/slides/04-helping-others.png) | Speak to a friend, relative or colleague. Give two steps for checking in privately, listening without judgement, offering practical support and following up. Respect the person’s choices. | Use `actions[1]`. Add a different scene, a topic-specific label and a mint speech bubble with a natural question or concrete offer the supporter could make. |
| [5 · Getting support](posts/001-burnout/slides/05-support.png) | Close with the [consultation room](brand/conversation.png), a GP or qualified mental health professional referral, an appointment starter, “This guide can’t diagnose you” and “Sources in the caption”. | Use the shared copy in [style.json](brand/style.json) and the current entry number. The [unnumbered version](templates/05-support.png) is available for reuse. Adapt support routes for urgency and location. |

On slides 3 and 4 keep the short cyan `tag` specific to the situation and the cream `title` as shown above. Each step (`first`, `second`) and the spoken example (`quote`) must fit within two lines apiece. If the subject needs more space, narrow the story and put further context in the caption or a follow-up.

## Caption and publication

- Use [the caption worksheet](templates/caption.md). Begin with a concrete moment and include `NNN · Topic`. Identify fictional examples, add context that the slides leave out, and give readers a useful way to help themselves or someone else.
- Close with the independent education and diagnostic limitation statement, an accurate illustration disclosure, direct links to the sources and a few relevant hashtags including `#DSMdex`. Keep the caption within 2,200 characters. Write five image descriptions in reading order in `alt-text.txt`.
- Entry 001’s personal launch introduction and collaborator invitation were specific to that post. Never copy its publication details into a new draft. Only publish, schedule or invite a collaborator when the creator asks. For an authorised collaboration use Instagram’s **Add collaborators** control, verify the exact handle and record the live URL and invitation status in `launch.md`.

## Visual identity

- Use [the chosen artwork](brand/selected-logo.png) as the colour and pixel reference. The layout places the small symbol beside hand-built pixel lettering. The bookmark, mint callout and numbered footer carry the identity across entries.
- Keep the 1080 × 1350 canvas, 64 px text margins, strong cream heading, 41–46 px sans-serif body and 5-step progress strip. Use [the palette](brand/style.json). Keep body text as live text until export. Use [the display grid](templates/lettering.js) only for compact headings. Use Australian spelling and sentence case in the entry data.
- Use [the shared layout](templates/layout.js) with midnight navy, cream pixel headings, cyan labels, mint callouts, paper-white body text and a red bookmark. Keep the scanner wordmark, entry number and five-step footer in the same positions.
- Generate three original 16-bit pixel scenes for slides 1, 3 and 4. Carry a recognisable location, object or character through them and show a different moment each time. Use crisp square pixels, cobalt shadows and a red focal detail. Generate artwork without lettering and add all copy through the template.
- The opening and support windows are 1080 × 490, roughly 2.2 to 1. The action scenes are 1080 × 397, roughly 2.7 to 1. Use the [art direction and prompts](brand/ART.md) for new images. Never portray people as threatening creatures, villains, broken objects or a single diagnostic stereotype. Avoid copied characters, hardware, fonts, screenshots, sounds or game interfaces.
- Do not add rarity, stats, type matchups, capture, collecting diagnoses, severity ranks or “How many did you get?” prompts. Keep the exploratory visual language.
- Use [Mindframe’s image checklist](https://cdn.mindframe.org.au/assets/src/uploads/Images_matter_checklist_interactive.pdf) and invite feedback from people with lived experience. Obtain informed consent before using identifiable stories or images. Never imply an AI illustration is a patient photograph or present invented testimony as real.

## Care, review and moderation

- Write original summaries from public sources. Do not reproduce the diagnostic manual, diagnostic criteria tables, scoring tools or APA logos. Avoid medical instructions, medication changes, claims of cure, and diagnoses of readers, public figures or their friends.
- Include a practical help-seeking step. For immediate danger, urgent situations or higher-risk topics, adapt the standard support message to the situation. Check current local guidance and emergency contacts, state the country and prioritise urgent help over routine appointments. Use [healthdirect’s crisis guidance](https://www.healthdirect.gov.au/healthcare-and-services/mental-health) and [Mindframe](https://mindframe.org.au/) in Australia. Keep graphic details out. Never present comments or DMs as clinical support.
- For complex or sensitive entries, seek qualified and lived-experience input. No review means no “clinically reviewed” label. If a source changes, date the correction in the post record and prepare corrected copy.
- For public comments, acknowledge the person, protect privacy and point to appropriate care. Never request health histories, diagnose, encourage tagging someone who “fits” or suggest a reader disclose symptoms publicly.
- Include one plain-text alternative per image with the visual meaning and all material text in reading order. A good final check is whether the reader could understand the whole sequence without seeing the artwork.

## What to return

Link the new folder, `slides/preview.png`, five numbered PNGs, `Studio.html`, `caption.txt`, `alt-text.txt` and `sources.md`. The upload set contains only `01-experience.png`, `02-explanation.png`, `03-prevention.png`, `04-helping-others.png` and `05-support.png` from `slides/`, in that order. The wide preview is for review only.

Note any unresolved issues. Keep the carousel separate from the Gatsby site, its public files and unrelated work. Never upload or send assets, change account settings or deploy as part of a drafting task.
