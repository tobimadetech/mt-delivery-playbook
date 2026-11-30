# Commercial, ethics and data

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

The safety nets that ensure our projects remain commercially viable, legally compliant, and ethically responsible.

Our non-negotiables: Deliver against our Statement of Work (SOW) and manage changes transparently through formal controls. Respect public money and strictly refuse to compromise user privacy or data ethics.

## 1. Purpose and when to use it

### What this is for

This chapter keeps an engagement commercially sound, lawful and ethical. It gives a team the checks to run at the start, and the lines it must not cross.

### What the legacy Playbook says

The text under the headings in this section is word for word from the legacy Playbook page.

#### Frameworks and routes to market

The commercial frameworks Made Tech sells through (Crown Commercial Service DOS, G-Cloud 14, Digital Outcomes), framework day-rate ceilings, and legal terms binding public sector buyers.

#### Ethics in delivery

The ethical line we hold: we do not build public services that harm citizens. Adhere to the UK Government Data Ethics Framework, ODI Data Ethics Canvas, and ethical refusal guidelines.

#### Consent

Research participants must give informed consent using standardized information sheets and consent agreements. Participants have the right to withdraw at any time without consequence.

#### Managing project and research data

Strict rules for managing project and user research data: mandatory pseudonymisation, restricted Google Drive folder permissions, secure cloud storage, and scheduled data deletion.

#### Data protection

UK GDPR compliance across all technical and design artifacts. Approved rules for using Gemini and AI assistants safely without exposing client confidential or personal data.

### When to use it

- At the start of every engagement, before research or data access begins.
- Whenever the team plans to collect, store or share personal data.
- Whenever someone wants to use an AI assistant on client material.
- When asked to do work the statement of work does not cover.

### When not to use it

- For the detail of raising a change. Use the Change control chapter.
- For legal advice. Ask Commercial and Legal.

### Entry criteria

- [ ] The statement of work and the framework terms have been read by the Delivery Manager
- [ ] The client's Data Protection Officer is known

### Standards this supports

- UK GDPR and the Data Protection Act 2018.
- The UK Government Data Ethics Framework.
- GDS Service Standard point 9 (create a secure service which protects users' privacy).
- The Technology Code of Practice: make privacy integral.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | Design and Research | Tech Lead and Engineers | Account Lead | Client Service Owner |
|---|---|---|---|---|---|---|
| Know what the statement of work and framework commit us to | A/R | C | I | C | R | C |
| Run the ethics check before work starts and when scope changes | R | A/R | R | R | C | C |
| Get informed consent from research participants | I | C | A/R | I | I | I |
| Store, restrict and delete project and research data | A/R | C | R | R | I | C |
| Complete the DPIA for the service | R | C | C | R | I | A |
| Follow the approved rules for AI assistants | A/R | R | R | R | I | C |

### How the disciplines work together

- The User Researcher owns consent. The Delivery Manager owns where data is stored and who can reach it.
- Anyone on the team can raise an ethical concern, and the Account Lead must hear it.

### Capability building

- Share the ethics and data handling checklist with client colleagues, and complete it together.
- Show client colleagues how consent and data deletion are handled, so they can continue after we leave.

## 3. Step-by-step execution and cadence

### Steps

1. Read the statement of work and the framework call-off terms, and note what they say about data, intellectual property and rates.
2. Complete the ethics and data handling checklist below before research or data access starts.
3. Agree with the client's Data Protection Officer who is the controller and who is the processor, and whether a DPIA is needed.
4. Set up storage with restricted permissions, and write down the deletion date for each kind of data.
5. Use only approved AI assistants, and never put client confidential or personal data into one that is not approved.
6. If asked to do something outside the statement of work, raise it as a change before starting.
7. If asked to do something that could harm the public, stop and escalate to the Account Lead the same day.

### In each phase

These lines are word for word from the legacy Playbook page. It has no line for Advisory.

| Phase | What this means |
|---|---|
| Proposal | Confirm framework rate cards, call-off schedules, and baseline data processing clauses. |
| Discovery | Implement participant consent forms, complete Data Privacy Impact Assessments (DPIAs), and verify ethical boundaries. |
| Alpha | Ensure prototype testing uses synthetic or strictly anonymised data; avoid PII in non-production environments. |
| Beta | Monitor live data flow security, enforce role-based access controls, and adhere to UK GDPR retention schedules. |
| Live | Conduct annual data protection audits, review third-party sub-processors, and manage data subject requests. |
| Exit | Securely delete or return all client data, revoke system access, and sign off data disposal certificates. |

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Ethics and data check | At the start, and at each phase boundary | 45 minutes | Delivery Manager, Product Manager, User Researcher, Tech Lead | Complete or update the checklist |
| Data deletion review | Monthly | 15 minutes | Delivery Manager, User Researcher | Delete what is due and confirm permissions |

### Security, privacy and accessibility in the flow

- Pseudonymise research data, and keep the key separate.
- Use made-up or anonymised data outside production.
- Give participants information and consent forms in formats they can use, and make withdrawing easy.

## 4. Key artefacts and templates

### Register entries the legacy page names

The legacy page links to 2 Register entries. Titles and descriptions are word for word from the Register.

| Entry | Type | Capability and practice | What it covers | Format |
|---|---|---|---|---|
| Commercial & Ethics | Guide | Strategy and Design: Strategy | Provides guidance on Commercial & Ethics and the practices teams can apply. In the Commercial & Ethics section, it supports meeting contractual obligations while handling public money, privacy and data ethics responsibly. | Google Doc |
| Ethical Standards, Integrity & Public Compliance | Policy | Strategy and Design: Strategy | Sets expectations and compliance requirements for Ethical Standards, Integrity & Public Compliance. In the Commercial & Ethics section, it supports meeting contractual obligations while handling public money, privacy and data ethics responsibly. | Google Doc |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Ethics and data handling checklist | Delivery and PMO, Strategy and Design, Technology | Is this engagement lawful, ethical and inside its commercial terms? | `templates/universal/ethics-and-data-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Commercial, ethical and data checks | Are we inside the lines? | Ethics and data handling checklist |
| Privacy risks of the service | What could go wrong with personal data? | The client's DPIA |
| Work outside the statement of work | Has this been agreed? | Change control log |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Helpful scope creep | The team does extra work to be helpful, without agreeing it | Raise it as a change first, however small |
| Consent as a form | Participants sign without understanding what happens to their data | Explain it in plain English, and check understanding |
| Data kept just in case | Recordings and notes stay in shared drives for years | Set a deletion date when the data is created, and review monthly |
| Real data in test | Production data is copied into a prototype or a test environment | Use made-up or anonymised data |
| Pasting into AI tools | Client material is put into an unapproved assistant to save time | Use approved tools only, and say so in the team charter |
| Staying quiet | Someone is uneasy about the work but does not know who to tell | Name the route for concerns in week 1 |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] The Delivery Manager has read the statement of work and framework terms
- [ ] The ethics and data handling checklist is complete and reviewed at each phase boundary
- [ ] Every research participant has given informed consent
- [ ] Every kind of data held has an owner, restricted access and a deletion date
- [ ] DPIA screening is complete, and a DPIA exists where one is needed
- [ ] The team uses only approved AI assistants
- [ ] Any ethical concern raised has a recorded outcome

### Stage-gate decision

The Delivery Manager confirms the checklist with the client's Data Protection Officer. The Account Lead decides on any ethical concern that cannot be resolved in the team.

### What carries forward

- The completed checklist
- Consent records and deletion dates
- The DPIA
