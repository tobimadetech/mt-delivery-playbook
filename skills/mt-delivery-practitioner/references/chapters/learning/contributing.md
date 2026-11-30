# Contributing to the Playbook

> **Status:** Approved on 30 November 2026. A reference page, not a six-part chapter. Entries are word for word from the CMS Register workbook.

This page brings together the three legacy guides on contributing: how to write for the Playbook, how to add to it, and how to edit it.

## How to write for the Playbook

The house style in one page: how to write anything for the Playbook so it is findable, scannable and usable by someone having a bad day.

The rules below are word for word from the legacy Playbook.

### Write plainly

Reading age nine, even for experts. Sentences under 25 words. One idea per paragraph. Front-load the point. 'And', never ' and '.

### Name things so search finds them

Titles and headings name the task. Add every alias to the page's Also-known-as line and to the glossary - aliases are how the search speaks Made Tech.

### Links carry their own meaning

Link text says where it goes and the format: 'RAID log template (Google Sheet)'. Never 'click here', never a raw address.

### Structure is accessibility

Real headings in order, sections people can skip, accordions for optional detail only, and a summary line on everything.

### Our additions

- Use UK English in everything you write: organisation, prioritise, programme, artefact, licence.
- Structure every chapter in the six parts, starting from `templates/chapter-skeleton.md`.
- Follow the rules in `skill-rules.md`.

## How to add to the Playbook

The front door for contributing new artefacts to the Playbook, or requesting updates to existing live guidance. All submissions are reviewed by capability leads before publishing.

The steps below are word for word from the legacy Playbook. They are still the route for getting an artefact into the Register.

### How to submit a new artefact

To submit a new template, guide, runbook, or worked example to the Playbook:

1. **Save your file to the capability Shared Drive:** Put your artefact in the designated Google Drive Shared Drive folder for its capability (for example, Delivery Management, Software Engineering, User Research, or Data and AI). Do not store it in your personal Drive. You put it in a folder in the [The Playbook Content Submission Folder](https://drive.google.com/drive/folders/19Auxl5R3-y39wWaiX1_LKHOGj8QMQmKP)
2. **De-brand client material:** If the artefact came from client work, remove all client logos, names, commercial rates, and personal data.
3. **Copy the file link:** In Google Drive, copy the share link for your artefact. Ensure permissions allow anyone at Made Tech with the link to view or comment.
4. **Complete the submission form:** Open the [Playbook Submission Form](https://docs.google.com/forms/d/e/1FAIpQLSeiaqqyhzoAc0H2lsYYu_unS8j98kZmZ3cvdqxqsktCwz402Q/viewform?usp=header) and fill in the details:
 - Artefact title and one-line summary
 - Capability, practice, and project phase
 - Format (Google Doc, Sheet, Slides, Miro, etc.)
 - Paste the Google Drive link to your file
5. **Review and publishing:** Your submission routes automatically to the capability leads in their dedicated practice Slack channel. The lead reviews the submission and approves or rejects it. Once approved, the artefact appears automatically in the Playbook Register and on the homepage under What is new.

### Requesting changes to a live artefact

If an existing artefact in the Playbook needs updating, correcting, or retiring, use the live change request process:

1. **Open the form:** Complete the [Live Change Request Form](https://docs.google.com/forms/d/e/1FAIpQLSfGU3A_Ov4oViMLLAeZHQRv9kIVvOIeU4dcvKtFtPNK08JpGg/viewform?usp=header).
2. **Provide the artefact details:**
 - Paste the link to the existing artefact in the Playbook or Shared Drive
 - State the capability and title of the artefact
 - Clearly describe what you want to change (for example: updating obsolete guidance, replacing a superseded template, fixing a broken link, or changing ownership)
3. **Approval:** The change request routes directly to the capability lead for review. Once approved, the updates are published directly to the live Register.

### What to check before submitting

Before you submit your artefact or change request, verify these four checks:

- **De-branding complete:** Check that client names, project codenames, sensitive commercial rates, and personal details have been removed.
- **Correct Shared Drive:** Your file must reside in the official capability Shared Drive folder, not a personal Google Drive or temporary folder.
- **Working permissions:** The link must be accessible to everyone at Made Tech with Viewer or Commenter access.
- **Clear summary:** Write one or two plain English sentences explaining what the artefact is, what problem it solves, and when to use it.

Before you submit, run through the Playbook submission checklist, held as a blank template at `templates/learning/playbook-submission-checklist.md`.

## How to edit the Playbook

The legacy Playbook was edited through a Google Sheet, and its editing guide describes that sheet. This version of the Playbook is edited differently.

| To change | Edit | Then |
|---|---|---|
| The words in a chapter | The chapter's Markdown file in `src/chapters/` | Run `npm test` |
| A blank template | The file in `templates/` | Run `npm test` |
| A Register entry, a recording, a glossary term, an FAQ, a learning path or a community | The CMS Register workbook, through the submission and change request forms above | Run `python3 scripts/export-register.py`, then `node scripts/generate-part4.mjs`, then `npm test` |
| The structure of the site | `src/content.js` | Run `npm test` and `npm run build` |

Do not edit `src/registerData.js` or the Register tables in part 4 of a phase chapter by hand. Both are generated.

A change to a locked chapter needs the Playbook owner's agreement.

