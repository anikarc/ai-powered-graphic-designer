# Release checks · Anik Learning 5.0

## Review scope

The review covered beginner instructions, the design practice for returning learners, the approved editorial layout, Bangla and English typography, the supplied light-background wordmark, the illustrated chapter path, local progress and Studio exports.

## Chrome checks

- Compared the desktop opening and the two poster variations with the approved Option 01 direction. Checked the header, navigation, author text and feedback route.
- Tested the layout at 320, 390, 430 and 810 CSS pixels using browser frames, plus a desktop window. The book, Studio, first task, progress view, workbench and chapter path fit the sampled widths without horizontal page overflow.
- Changed the time, reloaded the page, confirmed the custom time and selected emphasis, then restored the example. Started Motion preview. Confirmed separate browser download events for `cha-title.png` and `cha-time.png`. Both use the same 1080 × 1080 canvas.
- Checked the first task, reloaded and verified the chapter and overall counts. Switched experience level, added a Bengali note and a bookmark, reloaded and verified all three. Confirmed the progress backup download.
- Opened Chapter 02 from a search for Type & Layout. Checked navigation between the book and Studio, and from Studio to Share feedback. No feedback was sent.
- Created four starter briefs, verified distinct brand names, changed one brand, and checked that the copied prompt pack contained the selected project ID. Reopened the separate Studio entry point and downloaded the brief.

## Source and release checks

- Tested the reader migration with a version 4 sample containing a name, selected level, tasks, notes, bookmarks, scores, skills, saved position and event details. Checked the original invitation time and a separate custom time.
- `python3 build.py` generates both HTML files and the project, prompt and resource documents. `python3 verify.py` checks anchors, labels, duplicate IDs, expected lesson parts, personal links, embedded fonts, artwork references, document counts and entry-point parity. The JavaScript syntax check runs if Node.js is present.
- To check a release archive, extract it into an empty folder, run both commands, then compare both rebuilt HTML files byte for byte with the versions inside the ZIP.

## Limits

The responsive checks used Chrome frames. Physical iOS and Android devices, every installed font combination, third-party AI output and a deployed GitHub Pages URL were outside this check. Local progress depends on browser storage. Use the JSON backup to move between devices or addresses.
