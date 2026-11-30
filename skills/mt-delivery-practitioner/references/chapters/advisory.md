# Advisory

> **Status:** Gold standard. Reconciled with the full CMS Register on 30 November 2026. The Register's phase description is "To be introduced", so the summary below was written for this Playbook.

Providing advisory consulting, scoping recommendations and delivery assurance.

This chapter tells a Made Tech team how to run an advisory engagement well in the UK public sector, from agreeing the question to handing over recommendations the client can act on.

## 1. Purpose and when to use it

### What this is for

Advisory helps a client make a decision they could not make confidently alone. By the end, the client should have a clear answer to a specific question, the evidence behind it, and prioritised recommendations with owners.

A good advisory engagement answers five questions:

- **What is the question?** One specific question the client needs answered, agreed in writing.
- **What is true today?** Evidence from people, documents, data and systems, not opinion.
- **What does it mean?** Findings that connect the evidence to the client's outcomes and risks.
- **What should the client do?** Options and recommendations, in priority order, with rough cost and effort.
- **Who will act?** A named client owner for each recommendation.

Advisory takes several forms in the Register: strategic recommendations and capability reviews, delivery assurance of work in flight, software engineering and architecture reviews, security risk evaluations, support engineering health checks, and service transition advice. All share the same shape. Advisory does not build or run anything.

### Where it sits in the lifecycle

Advisory is phase 1 of the seven-phase lifecycle: **Advisory**, Proposal, Discovery, Alpha, Beta, Live, Exit. It often comes before a delivery is commissioned, but it can also run alongside any later phase, for example as delivery assurance of a beta or a health check of a live service.

### When to use it

- A client needs an independent, expert view before committing money or changing direction.
- A programme or service is in difficulty and the causes are disputed.
- A client wants assurance that work in flight will meet a standard or pass an assessment.
- A client needs a strategy, a target state or a roadmap before any delivery is scoped.

### When not to use it

- The real need is to understand users and their problem. Run a discovery.
- The client has already decided and wants a report to support the decision. Say so plainly, and agree what is still open.
- The client needs people to do the work. That is a delivery engagement or staff augmentation, not advice.
- Made Tech would be reviewing its own work without disclosure. Declare it, and offer a reviewer from outside the engagement.

### Entry criteria

- [ ] A named client sponsor who owns the question and can act on the answer
- [ ] The question, scope and expected form of the answer are agreed in writing
- [ ] Access is agreed to the people, documents, data and systems the review needs
- [ ] Any conflict of interest is declared to the client, including work Made Tech delivers or may bid for
- [ ] Security clearance and information handling rules are confirmed for the material involved
- [ ] The people being reviewed know the review is happening, and why

### How long it takes

Plan for four weeks, and expect anything from two to six depending on the breadth of the question and how quickly people and documents are available. Agree the timebox at the start. If access slips, tell the sponsor that week, and agree whether to extend or to narrow the question.

### Standards this supports

Advisory uses the same standards as the rest of the Playbook, as the yardstick for what good looks like:

- The [GDS Service Standard](https://www.gov.uk/service-manual/service-standard) is the reference for any review of a digital service or the team delivering it.
- The [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice) is the reference for technology, architecture and procurement advice.
- NCSC guidance and the government's Secure by Design approach are the reference for security reviews.
- WCAG 2.2 AA and the public sector accessibility regulations are the reference for any view on accessibility.

State in the report which standards were used and how. A finding is stronger when it shows the gap against a named standard.

### Sector notes

- **Central government:** check whether the review feeds a spend control, business case or assurance gate, and time the playback to suit it.
- **Local government:** senior time is scarce. Keep interviews short, and offer the playback to members as well as officers where that helps a decision.
- **Health:** agree early what patient or clinical information the review will see, and involve the client's information governance lead.
- **Defence:** agree the classification of the findings before writing them, and where the report can be stored and read.

## 2. Roles and responsibilities (DDaT RACI)

Advisory teams are small, often two to four people, and one person may cover several columns below. The lead adviser comes from the discipline the question belongs to, and is shown under that discipline. The Delivery Manager column covers engagement management, whoever does it.

Wherever possible, a client colleague works alongside the team, so the method stays with the client as well as the findings.

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | User Researcher | Service Designer | Interaction and Content Design | Business Analyst | Tech Lead and Engineers | Data | Client Service Owner |
|---|---|---|---|---|---|---|---|---|---|
| Agree the question, scope and what a good answer looks like | R | R | C | C | I | C | C | C | A |
| Mobilise: access, documents, interview schedule, clearance | A/R | C | I | I | I | I | C | I | C |
| Declare and manage conflicts of interest | A/R | C | I | I | I | I | C | I | C |
| Review strategy, product direction, roadmap and value | C | A/R | C | C | I | C | C | C | C |
| Review delivery, governance and ways of working | A/R | C | I | I | I | C | C | I | C |
| Review users, the service and organisation design | I | C | R | A/R | R | C | I | I | C |
| Review business processes, operating model and capability | I | C | I | C | I | A/R | C | C | C |
| Review technology, architecture, code quality and security | I | C | I | I | I | C | A/R | C | C |
| Review data, data quality and use of data | I | C | I | I | I | C | C | A/R | C |
| Synthesise findings and test them with the people reviewed | R | A/R | R | R | C | R | R | R | C |
| Develop options, recommendations and a roadmap | C | A/R | C | R | C | R | R | C | C |
| Peer review the advice before it is shared | A/R | R | I | I | I | I | R | I | I |
| Protect client information and handle sensitive findings | A/R | R | R | R | R | R | R | R | C |
| Decide what to act on, and name an owner for each recommendation | I | R | I | I | I | I | I | I | A |
| Build client capability and hand over the method | A/R | R | R | R | R | R | R | R | C |

Two roles sit outside the table but must be involved: a Made Tech **practice lead** from outside the engagement peer reviews the advice, and the Made Tech **account or engagement lead** is kept informed of conflicts of interest, commercial position and the recommendations.

Where the question is about support or service management, a Support Engineering or Service Delivery and Transition colleague leads the review, using the runbooks for those practices in part 4.

### How the disciplines work together

- **One question, one team.** Technical, design and delivery reviewers interview together where they can, so the client is asked once and the findings join up.
- **Evidence before opinion.** Every finding is traced to what the team saw, read or heard. Expert judgement is labelled as judgement.
- **No surprises.** Findings are tested with the people they concern before the sponsor sees them, and the sponsor sees emerging findings at the midpoint.
- **Independence is protected.** Recommendations are written for the client's benefit. If a recommendation could lead to work for Made Tech, say so in the report.

### Capability building

- Agree at the scoping session which client colleague will work alongside the team.
- Share the assessment framework and interview guides, so the client can repeat the review without us.
- Have the client colleague co-present the findings.
- Leave the findings log in the client's tools, so progress against recommendations can be tracked after we leave.

## 3. Step-by-step execution and cadence

The plan below assumes four weeks. Scale the middle two stages for a shorter or longer timebox. The Advisory Runbook is the process guide for the whole phase. Each practice also has its own Advisory runbook, listed in part 4.

### Before day one: mobilise

1. Check every entry criterion and record any gap in the RAID log with an owner.
2. Request documents and data in advance, and agree how they will be shared and stored.
3. Book interviews, system walkthroughs and the midpoint and final playbacks before diaries fill.
4. Confirm clearance, accounts and site access for each reviewer.
5. Brief the people being reviewed. The sponsor should send the message, not Made Tech.

### Week 1: frame

1. Run the scoping session, using the Advisory scoping session outline.
2. Write the question, scope and exclusions on one page, and agree it with the sponsor.
3. Agree the assessment framework: the standards and criteria the evidence will be judged against.
4. List what is already believed, and mark each belief as evidence or assumption.
5. Agree the Advisory RACI matrix and open the RAID log.
6. Agree how sensitive findings will be raised, including anything about security, safety or conduct.

### Weeks 1 to 2: gather evidence

1. Interview people at every level, including those who use or operate the service, not only its managers.
2. Read the documents, and check them against what people actually do.
3. Look at the real thing: the service, the code, the pipeline, the backlog, the incident history, the performance data.
4. Record each observation in the Advisory findings and recommendations log, with its source.
5. Synthesise as a team at the end of each day, and note gaps to fill.

### Week 3: analyse and test

1. Group observations into findings, and rate each for impact and confidence.
2. Test each finding with the people it concerns. Correct errors of fact, and record where views differ.
3. Hold the midpoint playback with the sponsor: emerging findings, and no recommendations yet.
4. Develop options for the most important findings, including doing nothing.
5. Estimate rough cost, effort and risk for each option.

### Week 4: recommend

1. Write recommendations in priority order, each with a rationale, a rough size and a suggested owner.
2. Sequence them into a roadmap: what to do now, next and later.
3. Write the report in the Advisory Template, or the template for the practice leading the review. Keep it short, and put the evidence in an appendix.
4. Have a practice lead from outside the engagement peer review the advice.
5. Complete the Advisory stage-gate readiness checklist.
6. Hold the final playback, and agree with the sponsor what will be acted on and who owns each action.
7. Hand over: the report, the findings log and the assessment framework are stored in the client's workspace, and client information held by Made Tech is returned or deleted.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Team sync | Daily | 15 minutes | Review team, including client colleague | Share what was learned, plan interviews, raise blockers |
| Evidence synthesis | Daily during evidence gathering | 30 to 45 minutes | Review team | Turn observations into findings and spot gaps |
| Sponsor check-in | Weekly | 30 minutes | Lead adviser, Delivery Manager, sponsor | Keep the question in focus, unblock access, avoid surprises |
| Midpoint playback | Once, around week 3 | 60 minutes | Review team, sponsor, key stakeholders | Test emerging findings before recommendations are written |
| Peer review | Once, before the final playback | 60 minutes | Lead adviser, practice lead | Challenge the evidence and the advice |
| Final playback | Once | 60 to 90 minutes | Review team, sponsor, owners of recommendations | Agree what will be acted on and by whom |
| Weekly note | Weekly | Written | Delivery Manager to sponsor | What we have seen, what is next, what we need |

Governance is carried by this cadence. Do not add a steering group for a four-week review.

### Security, privacy and accessibility in the flow

- **Handling information:** hold client documents only in agreed locations, share findings only with agreed people, and return or delete everything at the end.
- **Sensitive findings:** raise anything about a live security weakness, a safety risk or conduct through the route agreed in week 1, on the day it is found. Do not wait for the report.
- **Interview notes:** tell people how their comments will be used. Do not attribute findings to individuals without their agreement.
- **Personal data:** if the review touches personal data, agree the lawful basis and handling with the client's Data Protection Officer before access is given.
- **Accessible outputs:** write the report in plain English, in an accessible format, with a summary that stands alone.

## 4. Key artefacts and templates

Produce the smallest set of artefacts that lets the client make the decision. A short report with clear priorities is worth more than a long one.

Every artefact is tagged with one of the four capability pillars, and with a practice inside that pillar, so the list can be filtered: Delivery and PMO, Technology, Strategy and Design, and Managed Services.

### Runbooks

| Runbook | Capability and practice | What it covers | Format |
|---|---|---|---|
| Advisory Runbook | Delivery and PMO: Delivery Management | Guidance and operating procedures for providing advisory consulting, scoping recommendations, and delivery assurance. | PDF |

### Templates

| Template | Capability and practice | What it is for | Format |
|---|---|---|---|
| Advisory Template | Delivery and PMO: Delivery Management | Standardised document template for structuring client advisory reports, initial assessments, and strategic guidance. | PDF |
| Software Engineering Advisory Template | Technology: Software Engineering | Standardised document template for structuring software engineering advisory reports, code quality findings, and recommendations. | PDF |
| Technical Architecture Advisory Template | Technology: Technical Architecture | Standardised template for drafting technical architecture advisory reviews, target state models, and strategic guidance. | PDF |
| Cyber Practice Advisory Template | Technology: Cyber Practice | Standardised template for structuring cybersecurity advisory assessments, audit findings, and security remediation plans. | PDF |
| Support Engineering Advisory Template | Managed Services: Support Engineering | Standardised template for drafting support engineering advisory assessments, operational recommendations, and advisory findings. | PDF |
| Service Delivery and Transition Advisory Template | Managed Services: Service Delivery and Transition | Reusable template for structuring service delivery advisory reviews, transition readiness assessments, and management guidance. | PDF |

### Worked examples

| Worked example | Capability and practice | What it shows | Format |
|---|---|---|---|
| Advisory Example | Delivery and PMO: Delivery Management | Sample advisory engagement deliverable demonstrating strategic recommendations, capability review, and delivery roadmap. | PDF |

### Register entries by practice

The Register holds 54 entries for Advisory: 18 runbooks, 18 templates and 18 worked examples. The tables above list the 8 this chapter's steps use. Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.

| Practice | Capability | Runbooks | Templates | Worked examples | Other types |
|---|---|---|---|---|---|
| Delivery Management | Delivery and PMO | 1 | 1 | 1 | 0 |
| PMO | Delivery and PMO | 0 | 0 | 0 | 0 |
| Software Engineering | Technology | 1 | 1 | 1 | 0 |
| Cloud Engineering | Technology | 1 | 1 | 1 | 0 |
| Technical Architecture | Technology | 1 | 1 | 1 | 0 |
| Data and AI | Technology | 3 | 3 | 3 | 0 |
| Cyber Practice | Technology | 1 | 1 | 1 | 0 |
| Business Analysis | Strategy and Design | 1 | 1 | 1 | 0 |
| Business Change | Strategy and Design | 1 | 1 | 1 | 0 |
| Strategy | Strategy and Design | 1 | 1 | 1 | 0 |
| Service Design | Strategy and Design | 1 | 1 | 1 | 0 |
| Product Management | Strategy and Design | 1 | 1 | 1 | 0 |
| Interaction Design | Strategy and Design | 1 | 1 | 1 | 0 |
| User Research | Strategy and Design | 1 | 1 | 1 | 0 |
| Content Design | Strategy and Design | 1 | 1 | 1 | 0 |
| Support Engineering | Managed Services | 1 | 1 | 1 | 0 |
| Service Delivery and Transition | Managed Services | 1 | 1 | 1 | 0 |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Advisory RACI matrix | Delivery and PMO | Who does what, and who decides? | `templates/advisory/advisory-raci.md` |
| Advisory scoping session outline | Delivery and PMO, Strategy and Design | What is the question, and what do we need to answer it? | `templates/advisory/advisory-kickoff-outline.md` |
| Advisory findings and recommendations log | All four | What did we find, what is the evidence, and what should happen? | `templates/advisory/advisory-findings-log.md` |
| RAID log | Delivery and PMO | What could stop us, and who owns it? | `templates/shared/raid-log.md` |
| Advisory stage-gate readiness checklist | All four | Is the advice ready to give? | `templates/advisory/advisory-readiness-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| The question, scope and exclusions | What are we being asked? | Advisory scoping session outline |
| Observations, findings and recommendations | What did we find, and what should happen? | Advisory findings and recommendations log |
| Strategic recommendations, capability review and roadmap | What should the client do, and in what order? | Advisory Template |
| Software engineering and code quality findings | How healthy is the codebase and engineering practice? | Software Engineering Advisory Template |
| Architecture review and target state | Is the architecture fit for the future? | Technical Architecture Advisory Template |
| Security assessment and remediation plan | How exposed is the service, and what should be fixed first? | Cyber Practice Advisory Template |
| Support engineering assessment | How supportable is the service? | Support Engineering Advisory Template |
| Service delivery review and transition readiness | Is the service managed well, and is it ready to move? | Service Delivery and Transition Advisory Template |
| Risks, assumptions, issues and dependencies | What could stop us, and who owns it? | RAID log |

### Working in the open

Share emerging findings as they form. A sponsor who hears the headline in week 3 can act on it in week 4. A sponsor who hears it for the first time in the final playback will spend that meeting questioning it.

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Advice that sells | Every recommendation leads to more Made Tech work | Write for the client's benefit, declare any commercial interest, and include options the client can do alone |
| Answer first, evidence later | The conclusion was drafted before the interviews | Agree the assessment framework first, and trace every finding to evidence |
| The shelf report | A long document is delivered, praised and never opened again | Keep the report short, agree owners and next steps at the playback, and leave a log the client can track |
| Reviewing the paperwork | The team reads plans and policies, and never sees the service or speaks to the people doing the work | Look at the real thing and interview at every level, including users and operators |
| The blame audit | Findings name individuals, and the team under review becomes defensive | Review systems and practices, not people, and test findings with the team before the sponsor sees them |
| Review everything | The scope grows from one question to the whole organisation | Hold to the written question, and record other issues as possible follow-ups |
| The big reveal | The sponsor hears the findings for the first time at the final playback | Hold a midpoint playback and a weekly check-in |
| Recommendations without owners | A list of thirty actions, unranked, with nobody named | Prioritise, size each one, and agree a client owner at the playback |
| Telling the sponsor what they want to hear | Uncomfortable findings are softened until they mean nothing | Say it plainly, with evidence, and have a practice lead peer review the advice |
| Marking our own homework | Made Tech reviews a delivery it runs, without saying so | Declare it at the start, and use a reviewer from outside the engagement |
| No access | Interviews are cancelled and documents arrive in the last week | Make access an entry criterion, and escalate to the sponsor the week it slips |
| Sensitive findings in email | A security weakness is described in an unprotected message or slide | Agree the route for sensitive findings in week 1, and use it |
| Forgetting users | A technical or governance review never asks what the service is like to use | Include user and service evidence in every review, in proportion |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

Advisory is done when the client can act on the advice, not when the report is sent. Use the Advisory stage-gate readiness checklist to record the evidence for each line.

**The question**

- [ ] The question, scope and exclusions were agreed in writing, and the report answers that question
- [ ] The standards and criteria used to judge the evidence are stated
- [ ] Anything out of scope that the team noticed is recorded as a possible follow-up

**The evidence**

- [ ] Every finding is traced to evidence, and expert judgement is labelled as judgement
- [ ] Evidence came from people at every level, and from the real service as well as documents
- [ ] Findings were tested with the people they concern, and errors of fact were corrected
- [ ] Gaps in the evidence, and their effect on confidence, are stated

**The advice**

- [ ] Options were considered for the main findings, including doing nothing
- [ ] Recommendations are in priority order, each with a rationale and a rough size
- [ ] The roadmap shows what to do now, next and later
- [ ] The advice was peer reviewed by a practice lead from outside the engagement
- [ ] Any commercial interest Made Tech has in a recommendation is declared

**Action and handover**

- [ ] The sponsor has decided what will be acted on, and each action has a named client owner
- [ ] Sensitive findings were raised through the agreed route
- [ ] The report, the findings log and the assessment framework are in the client's workspace
- [ ] A client colleague can explain the findings and repeat the method
- [ ] Client information held by Made Tech has been returned or deleted

### Stage-gate decision

The client sponsor makes the decision at the final playback, on the evidence in the report and the readiness checklist. There are three legitimate outcomes:

- **Act on the recommendations:** the client accepts some or all of them, and names an owner for each. This may lead to a proposal, a discovery or a change to work in flight.
- **Look further:** a specific question remains open. Agree a short, specific follow-up that names it.
- **Do nothing:** the evidence shows no change is needed, or the client chooses not to act. Record the decision and the reasons.

Record the decision, who made it and any conditions in the decision log.

### What carries forward

- The agreed question, and the findings and evidence behind the answer
- Prioritised recommendations, each with a client owner
- The roadmap: now, next and later
- Open risks and assumptions, in the RAID log
- The assessment framework, so the review can be repeated
- Any follow-up work, clearly marked as an option and not a commitment
