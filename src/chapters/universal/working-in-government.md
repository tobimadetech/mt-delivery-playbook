# Working in government

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

We build public services that impact millions of citizens. Everything we create must adhere strictly to the Central Digital and Data Office (CDDO) and Government Digital Service (GDS) Service Standards.

Our non-negotiables: Accessibility is a legal and ethical requirement from day one, not a late checkbox. We design services to pass GDS peer reviews and ensure they are secure, inclusive, and user-centric.

## 1. Purpose and when to use it

### What this is for

This chapter helps a team understand the public sector setting it is working in, so that the service it builds can pass assessment, survive scrutiny and be used by everyone who needs it.

### When to use it

- At the start of any public sector engagement.
- When someone joins from a commercial background.
- When planning for a service assessment or a spend approval.

### When not to use it

- For the detail of preparing for an assessment. Use the GOV.UK service assessments chapter under Delivery by phase.

### Entry criteria

- [ ] The client organisation, its sponsoring department and its governance route are known
- [ ] The team knows which standards and assessments apply to this service

### Standards this supports

- The GDS Service Standard, all 14 points, and the Technology Code of Practice.
- WCAG 2.2 AA and the public sector accessibility regulations.
- The Civil Service Code, where Made Tech people work alongside civil servants.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | Design and Research | Tech Lead and Engineers | Account Lead | Client Service Owner |
|---|---|---|---|---|---|---|
| Find out which standards, assessments and spend controls apply | A/R | R | C | C | C | C |
| Understand the policy, political and organisational context | R | A/R | R | C | C | C |
| Design and build to the Service Standard from day one | C | A/R | R | R | I | C |
| Meet accessibility requirements from day one | C | C | A/R | R | I | C |
| Agree governance and how the team works alongside civil servants | A/R | R | I | C | C | C |

### How the disciplines work together

- The Product Manager and the client Service Owner keep the team informed of policy and political changes that affect the service.
- Designers and engineers treat accessibility as shared work, tested by both.

### Capability building

- Explain the Service Standard to client colleagues who are new to it, using the service itself as the example.
- Involve client colleagues in gathering assessment evidence, so they can present it.

## 3. Step-by-step execution and cadence

### Steps

1. In week 1, complete the government context checklist below with the client.
2. Identify the assessments, spend approvals and business case stages that apply, with dates.
3. Map the governance route: who decides what, and which boards the service reports to.
4. Agree how sensitive periods, such as a pre-election period or a ministerial announcement, will be handled.
5. Gather evidence against the Service Standard every sprint.
6. Review the context whenever ministers, senior sponsors or policy change.

### In each phase

These lines are word for word from the legacy Playbook page. It has no line for Advisory.

| Phase | What this means |
|---|---|
| Proposal | Cite compliance with the CDDO Service Standard and Technology Code of Practice in bid responses. |
| Discovery | Research against Points 1 to 4 of the Service Standard (user needs, context, and problem definition). |
| Alpha | Prepare for and pass the formal Alpha GDS Assessment before building production software. |
| Beta | Meet all 14 Service Standard points, ensure WCAG 2.2 AA accessibility, and pass the Beta assessment for public launch. |
| Live | Maintain continuous compliance with service standards, security monitoring, and regular service audits. |
| Exit | Provide clear service documentation, architectural decision logs, and civil service operational handover. |

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Context review | In week 1, then quarterly | 45 minutes | Delivery Manager, Product Manager, Service Owner | Keep the checklist current |
| Service Standard evidence check | Every sprint | 15 minutes, in sprint review | Whole team | Note the evidence gathered this sprint |

### Security, privacy and accessibility in the flow

- Accessibility is a legal requirement for public sector services. Plan the audit and the accessibility statement from the start.
- Follow the client's security classification and information handling rules for everything the team produces.
- Check clearance requirements before anyone starts, and allow for the lead time.

## 4. Key artefacts and templates

### Register entries the legacy page names

The legacy page links to 5 Register entries. Titles and descriptions are word for word from the Register.

| Entry | Type | Capability and practice | What it covers | Format |
|---|---|---|---|---|
| Our Purpose & Mission in the Public Sector | Guide | Delivery and PMO: Delivery Management | Provides guidance on Our Purpose & Mission in the Public Sector and the practices teams can apply. In the Our Purpose & Mission in the Public Sector section, it supports applying public-sector standards, user needs, governance, procurement and co-delivery practices. | Google Doc |
| The Delivery Lifecycle & GDS Alignment | Guide | Delivery and PMO: Delivery Management | Provides guidance on The Delivery Lifecycle & GDS Alignment and the practices teams can apply. In the The Delivery Lifecycle & GDS Alignment section, it supports applying public-sector standards, user needs, governance, procurement and co-delivery practices. | Google Doc |
| Governance & Co-Delivery | Guide | Delivery and PMO: Delivery Management | Provides guidance on Governance & Co-Delivery and the practices teams can apply. In the Co-delivery, Commercials & Governance section, it supports applying public-sector standards, user needs, governance, procurement and co-delivery practices. | Google Doc |
| The Political Landscape & Operational Guardrails | Reference | Delivery and PMO: Delivery Management | Provides background or decision context on The Political Landscape & Operational Guardrails. In the Procurement Frameworks section, it supports applying public-sector standards, user needs, governance, procurement and co-delivery practices. | Google Doc |
| Government Context in Action | Worked example | Delivery and PMO: Delivery Management | Shows an example of Government Context in Action to illustrate how this kind of engagement material can be presented. In the Blueprint Case Studies section, it supports applying public-sector standards, user needs, governance, procurement and co-delivery practices. | Google Doc |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Government context checklist | Delivery and PMO, Strategy and Design | What does working in this part of government require of us? | `templates/universal/government-context-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Standards, assessments and approvals that apply | What does this setting require? | Government context checklist |
| Evidence against the Service Standard | Can we show we meet each point? | The team's evidence log, by Service Standard point |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Assessment as an afterthought | The team learns in the final month that an assessment is required | Find out in week 1, and book it |
| Accessibility as a late checkbox | An audit is run days before launch | Design, build and test for accessibility from the first sprint |
| Ignoring the politics | A ministerial change or announcement takes the team by surprise | Ask the Service Owner what is coming, and review the context quarterly |
| Commercial habits in a public setting | The team optimises for speed and ignores scrutiny, records and fairness | Explain public accountability to new joiners, and keep decisions recorded |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] The standards, assessments and approvals that apply are listed, with dates
- [ ] The governance route is mapped and the team knows who decides what
- [ ] Clearance and information handling requirements are met for everyone on the team
- [ ] Evidence against the Service Standard is gathered every sprint
- [ ] Accessibility work started in the first sprint
- [ ] The context has been reviewed in the last quarter

### Stage-gate decision

The client Service Owner confirms the checklist. Formal gates are the service assessments and spend approvals it lists.

### What carries forward

- The government context checklist
- Service Standard evidence, ready for assessment
