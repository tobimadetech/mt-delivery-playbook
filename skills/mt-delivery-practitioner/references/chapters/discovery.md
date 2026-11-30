# Discovery

> **Status:** Gold standard. Reconciled with the full CMS Register on 30 November 2026.

The Discovery phase is a short, intense period of user research, policy checking, and technical exploration. The Made Tech team uses this phase to understand a problem deeply before deciding to build a digital service. By learning fast and identifying real problems, we reduce uncertainty and de-risk future delivery.

This chapter tells a multidisciplinary team how to run a discovery well in the UK public sector, from the first day to the decision about what happens next.

## 1. Purpose and when to use it

### What this is for

Discovery reduces the risk of building the wrong thing. By the end, the client should be able to make an evidence-based decision to proceed to alpha, change direction or stop, and should understand why.

A good discovery answers five questions:

- **Who are the users, and what do they need?** Including staff, and people who help others use the service.
- **What is the whole problem?** The end-to-end service as it works today, across every channel, not just the digital part.
- **What constrains us?** Policy, legislation, contracts, technology, data, funding and time.
- **Is it worth solving, and how will we know?** The size of the opportunity and the measures of success.
- **What should happen next?** Options, a recommendation, and the riskiest assumptions for alpha to test.

Discovery does not produce a solution design, a requirements specification or a prototype of the answer.

### Where it sits in the lifecycle

Discovery is phase 3 of the seven-phase lifecycle: Advisory, Proposal, **Discovery**, Alpha, Beta, Live, Exit. It takes the outcomes agreed in Proposal and turns them into an evidenced recommendation for Alpha.

### When to use it

- A new service, or a significant change to an existing one, is being considered.
- The client has a problem or a policy intent, but the right response is not yet evidenced.
- A solution has been proposed, but nobody has tested whether it meets user needs.
- An existing service is failing and the causes are disputed or unknown.

### When not to use it

- The problem and user needs are already well evidenced by recent research. Run a short review of that evidence and move to alpha.
- The work is a like-for-like technical replacement with no change for users. A technical assessment is a better fit, with user research kept proportionate.
- The decision has already been made and cannot change. Say so plainly, and agree with the client what the team is really being asked to do.

### Entry criteria

- [ ] A signed statement of work that describes outcomes, not a fixed solution
- [ ] A named client Service Owner or senior responsible owner with time to take part
- [ ] A problem brief or hypothesis, however rough
- [ ] The team is onboarded: security clearance, accounts, equipment and building access are in place or have firm dates
- [ ] A route to users is agreed in principle, including users with access needs
- [ ] Client counterparts are identified for pairing
- [ ] Fixed dates are known: spend approvals, business case points, board or ministerial commitments

If clearance or access is not in place, do not start the clock. Run a short mobilisation period first, and record the delay in the RAID log.

### How long it takes

Plan for six weeks, and expect anything from four to eight depending on the size of the problem and how easy it is to reach users. Agree the timebox at the start. Extend it only by a recorded decision with the Service Owner, never by drift.

### Standards this supports

Discovery builds the first evidence for the [GDS Service Standard](https://www.gov.uk/service-manual/service-standard), especially these points:

- **1. Understand users and their needs**
- **2. Solve a whole problem for users**
- **3. Provide a joined up experience across all channels**
- **5. Make sure everyone can use the service**
- **6. Have a multidisciplinary team**
- **7. Use agile ways of working**
- **9. Create a secure service which protects users' privacy**
- **10. Define what success looks like and publish performance data**

It also starts the thinking required by the [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice): define user needs, share and reuse, make things accessible and secure, and make better use of data. The GDS guidance on [how the discovery phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) is the reference point for this chapter.

Central government services are formally assessed from alpha onwards, not at the end of discovery. Treat this chapter's stage gate as the internal check that makes the alpha assessment straightforward later.

### Sector notes

- **Central government:** find out early which spend controls and business case stages apply, and their dates.
- **Local government:** teams are often smaller and the same people run the live service. Protect their time, and plan research around service peaks.
- **Health:** check early for clinical safety, information governance and NHS service standard requirements, and involve the client's clinical safety and information governance leads from week 1.
- **Defence:** allow longer for clearance, and expect limits on where research can take place and how findings can be stored and shared.

## 2. Roles and responsibilities (DDaT RACI)

Discovery is a whole-team activity. Everyone observes research, everyone takes part in synthesis, and no discipline works in a separate stream. A typical team is a Delivery Manager, a Product Manager, a User Researcher, a Service Designer, a Business Analyst and a Tech Lead, with interaction design, content design and data skills brought in as the problem demands.

Each Made Tech role is paired with a client counterpart wherever one exists. The client Service Owner owns the problem and makes the decision at the end.

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | User Researcher | Service Designer | Interaction and Content Design | Business Analyst | Tech Lead and Engineers | Data | Client Service Owner |
|---|---|---|---|---|---|---|---|---|---|
| Agree discovery goals, scope and success measures | C | R | C | C | I | C | C | C | A |
| Mobilise the team: access, clearance, tools, ways of working | A/R | C | I | I | I | I | C | I | C |
| Plan research: questions, ethics, consent, recruitment | C | C | A/R | C | C | I | I | I | C |
| Run research and synthesise user needs | C | C | A/R | R | R | C | C | C | I |
| Include users with access needs and assisted digital needs | I | C | A/R | R | R | I | I | I | I |
| Map the as-is service end to end | I | C | C | A/R | C | R | C | C | C |
| Capture policy, legislation and business process constraints | I | C | I | C | I | A/R | I | I | C |
| Review the technology landscape and constraints | I | C | I | I | I | C | A/R | C | I |
| Review the data landscape and data quality | I | C | I | I | I | C | C | A/R | I |
| Complete DPIA screening and security triage | R | C | C | I | I | C | R | R | A |
| Baseline current support, service levels and running costs | C | C | I | C | I | R | A/R | C | C |
| Run RAID, governance, spend approvals and reporting | A/R | C | I | I | I | C | C | I | C |
| Appraise options and write the recommendation | C | A/R | C | R | C | R | R | C | C |
| Decide to proceed, change direction or stop | I | R | I | I | I | I | I | I | A |
| Build client capability and plan the handover | A/R | R | R | R | R | R | R | R | C |

Three roles sit outside the table but must be involved: the client's **Data Protection Officer** and **security lead** are consulted on DPIA screening and security triage, and the Made Tech **account or engagement lead** is kept informed of RAID, commercial position and the recommendation.

On a small discovery, one person may cover more than one column. Keep the rows: the activities still need an owner.

### What each capability does in Discovery

These lines are word for word from the Capabilities and Roles pages of the Register workbook.

| Practice | Capability | In Discovery |
|---|---|---|
| Delivery Management | Delivery and PMO | Stand up the squad, agree the sprint cadence, set up collaboration tools, and explore the problem space. |
| PMO | Delivery and PMO | Establish Kimble tracking codes, set up project financial burndowns, and align reporting schedules. |
| Software Engineering | Technology | Run technical discovery spikes, evaluate existing APIs, and assess feasibility of integration points. |
| Cloud Engineering | Technology | Audit existing cloud accounts, network topologies, security baselines, and deployment bottlenecks. |
| Technical Architecture | Technology | Map current-state system architecture, identify technical debt, and assess integration dependencies. |
| Data and AI | Technology | Audit data assets, evaluate data quality, assess regulatory compliance (GDPR/DPA), and map data flows. |
| Cyber Practice | Technology | Model threats against service scope, review client cyber posture, and evaluate regulatory constraints. |
| Business Analysis | Strategy and Design | Map current-state business processes, document pain points, conduct stakeholder interviews, and identify root causes. |
| Business Change | Strategy and Design | Identify groups impacted by change, assess organizational readiness, and uncover cultural barriers. |
| Strategy | Strategy and Design | Clarify strategic intent, evaluate market options, map value streams, and identify policy blockers. |
| Service Design | Strategy and Design | Create current-state service blueprints, map ecosystem stakeholders, and identify failure demand. |
| Product Management | Strategy and Design | Frame the problem statement, define minimum viable scope, and validate user value opportunities. |
| Interaction Design | Strategy and Design | Identify interaction pain points, explore design patterns, and sketch rough interaction journeys. |
| User Research | Strategy and Design | Conduct in-depth contextual interviews, observe citizen behaviors, and synthesize user needs into foundational insights. |
| Content Design | Strategy and Design | Audit existing content estates, analyze search logs, and research user vocabulary and mental models. |
| Support Engineering | Managed Services | Review operational support readiness requirements and audit existing client monitoring/support tools. |
| Service Delivery and Transition | Managed Services | Identify operational stakeholders, support dependencies, and client governance expectations. |

### How the disciplines work together

- **Product Manager and Delivery Manager** share leadership. The Product Manager owns what the team is trying to learn and why. The Delivery Manager owns how the team works, the plan, RAID and governance.
- **User Researcher and designers** plan research together, so that what is learned can be used directly in the service map and the opportunity areas.
- **Business Analyst and Service Designer** build one shared map of the service. Avoid a separate process model and a separate service blueprint that disagree.
- **Tech Lead and data specialists** join research sessions with staff, because back-office workarounds reveal the real system constraints.
- **Everyone** observes at least two research sessions and takes part in synthesis.

### Capability building

- Agree a pairing plan at kick-off: which client colleague pairs with which role, and on what.
- Client colleagues co-facilitate at least one research session and one show and tell before the end.
- Share methods as well as findings. Explain why the team chose an approach, not just what it found.
- Keep all working material in the client's tools and workspaces wherever policy allows, so nothing has to be migrated at the end.

## 3. Step-by-step execution and cadence

The plan below assumes six weeks. Scale the middle stage up or down for a shorter or longer timebox. The four stages stay the same.

### Before day one: mobilise

1. Check every entry criterion and record any gap in the RAID log with an owner.
2. Confirm clearance, accounts, equipment and building access for each person.
3. Gather existing research, performance data, complaints, policy documents and system documentation in one shared place.
4. Book the kick-off, the first show and tell and the final decision meeting, so the dates are fixed before diaries fill.
5. Start research recruitment. It is almost always the longest lead time.

### Week 1: frame

1. Run the kick-off with the client team, using the Discovery kick-off outline. The Discovery Runbook is the process guide for the whole phase. Each practice also has its own Discovery runbook, listed in part 4.
2. Draft the problem statement and scope, and agree them with the Service Owner.
3. List what the team already believes, and mark each belief as evidence or assumption.
4. Map stakeholders, decision makers and the governance route, including spend approvals.
5. Write the research plan: questions, methods, participants, consent and data handling. Complete the ethics screener before recruiting, and brief the recruiter with the Recruitment brief template People For Research.
6. Open the RAID log and agree the weekly review.
7. Agree the Discovery RACI matrix and the pairing plan.
8. Start DPIA screening with the client's Data Protection Officer, covering both the research itself and the service being explored.

### Weeks 2 to 4: explore

1. Run research in rounds, and synthesise after each round, not at the end. Aim to speak to every main user group, including staff and people with access needs.
2. Build the as-is service map from what users and staff actually do, across online, phone, post and face-to-face channels.
3. Review the technology and data landscape: existing systems, integrations, data quality, contracts and their end dates, and what could be reused.
4. Baseline how the current service is supported: support model, service levels, incident history, volumes and running costs. Follow the Support Engineering Discovery Runbook and the Service Delivery and Transition Discovery Runbook, and record findings in their templates.
5. Record policy, legislative and contractual constraints with their source, and test whether each one is a real constraint or a habit.
6. Gather baseline performance data: volumes, completion, time taken, cost per transaction, failure demand and satisfaction.
7. Show the work every two weeks, and update the assumptions list as evidence arrives.

### Week 5: converge

1. Prioritise user needs and pain points by evidence and impact.
2. Identify opportunity areas, and frame each as a problem to solve, not a feature to build.
3. Appraise the options. Always include doing nothing, improving the existing service, a non-digital change, and reusing or buying before building.
4. Define success measures and the baseline for each.
5. List the riskiest assumptions that alpha would need to test, in priority order.
6. Complete the security triage, and conclude whether a full DPIA is needed.

### Week 6: recommend

1. Write the discovery report in the Discovery Template. Keep it short, evidence-led and in plain English. The Discovery Example shows the expected standard.
2. Estimate alpha: scope, team shape, duration and cost, and what would be prototyped.
3. Complete the Discovery stage-gate readiness checklist.
4. Run the final show and tell, open to anyone with an interest.
5. Hold the decision meeting with the Service Owner: proceed, change direction or stop.
6. Hand over: research data, maps, logs and the report are stored in the client's workspace, and consent and retention commitments are honoured.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Stand-up | Daily | 15 minutes | Whole team, including client colleagues | Share progress, plans and blockers |
| Weekly planning | Weekly | 45 minutes | Whole team | Agree the week's learning goals and who does what |
| Research synthesis | After each research round | 60 to 90 minutes | Whole team | Turn observations into evidenced findings together |
| Service Owner check-in | Weekly | 30 minutes | Product Manager, Delivery Manager, Service Owner | Test emerging findings, unblock decisions, avoid surprises |
| RAID review | Weekly | 30 minutes | Delivery Manager, Product Manager, client lead | Keep the log honest and agree escalations |
| Show and tell | Every two weeks | 30 to 45 minutes | Open invitation | Show what has been learned and invite challenge |
| Retrospective | Every two weeks | 60 minutes | Whole team | Improve how the team works |
| Weekly note | Weekly | Written | Delivery Manager to stakeholders | A short written update: what we learned, what is next, what we need |

Governance is carried by this cadence. The weekly note, the RAID review and the show and tell replace a separate steering pack unless the contract requires one.

### Security, privacy and accessibility in the flow

- **Research ethics and consent:** get informed consent for every session, store recordings and notes only where agreed, and delete them when promised. Use the Information sheet and consent form templates guidance, with the standard consent form, or the under 16s or vulnerable adults version where it applies.
- **Data protection:** DPIA screening starts in week 1 and concludes in week 5. If research involves special category data or vulnerable people, involve the Data Protection Officer before recruiting.
- **Security:** meet the client's security lead in the first two weeks. Record the data the service handles, the likely threats and the assurance route as inputs to alpha, in line with NCSC guidance and the government's Secure by Design approach.
- **Accessibility and inclusion:** recruit participants with access needs and low digital confidence in every round, make research sessions themselves accessible, and record assisted digital needs. A service that will need to meet WCAG 2.2 AA starts with knowing who might be excluded.
- **Handling what you find:** if research surfaces a safeguarding concern or a live security weakness, stop and follow the client's reporting route. Agree that route before the first session.

## 4. Key artefacts and templates

Produce the smallest set of artefacts that lets the client make the decision. Each one exists to answer a question, not to fill a document library.

Every artefact is tagged with one of the four capability pillars, and with a practice inside that pillar, so the list can be filtered: Delivery and PMO, Technology, Strategy and Design, and Managed Services.

### Runbooks

| Runbook | Capability and practice | What it covers | Format |
|---|---|---|---|
| Discovery Runbook | Delivery and PMO: Delivery Management | Process guide for conducting discovery engagements, user research synthesis, problem validation, and technical feasibility. | PDF |
| Support Engineering Discovery Runbook | Managed Services: Support Engineering | Step-by-step guidance for conducting support engineering discovery, evaluating system architecture, technical debt, and observability. | PDF |
| Service Delivery and Transition Discovery Runbook | Managed Services: Service Delivery and Transition | Process guide for assessing existing service management practices, stakeholder requirements, and transition readiness during discovery. | PDF |

### Templates

| Template | Capability and practice | What it is for | Format |
|---|---|---|---|
| Discovery Template | Delivery and PMO: Delivery Management | Reusable discovery deliverable template for capturing problem statements, user research insights, and phase outcomes. | PDF |
| Consent form template - standard | Strategy and Design: User Research | Standard participant consent-form template for user research; linked copy template was not duplicated or modified. | Google Doc |
| ethics screener | Strategy and Design: User Research | Made Tech User Research ethics screener template for identifying and reviewing participant, safeguarding, and data-protection risks. | Google Doc |
| Information sheet and consent form templates | Strategy and Design: User Research | User Research guidance for preparing informed-consent and information-sheet documents, collecting consent, and managing retention and deletion. | Page content |
| Recruitment brief template People For Research | Strategy and Design: User Research | People For Research recruitment-brief template for specifying participant recruitment requirements; document content was not exported. | Google Doc |
| Support Engineering Discovery Template | Managed Services: Support Engineering | Standardised document template for capturing technical support findings, tooling assessments, and discovery phase recommendations. | PDF |
| Service Delivery and Transition Discovery Template | Managed Services: Service Delivery and Transition | Reusable template for documenting service discovery findings, service management landscape assessments, and transition scope. | PDF |

### Worked examples

| Worked example | Capability and practice | What it shows | Format |
|---|---|---|---|
| Discovery Example | Delivery and PMO: Delivery Management | Sample discovery phase report covering user needs, current state findings, proposed solutions, and next steps. | PDF |

### Register entries by practice

The Register holds 85 entries for Discovery: 17 runbooks, 22 templates and 27 worked examples, and 19 of other types, such as guides, references and recordings. The tables above list the 11 this chapter's steps use. Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.

| Practice | Capability | Runbooks | Templates | Worked examples | Other types |
|---|---|---|---|---|---|
| Delivery Management | Delivery and PMO | 1 | 1 | 1 | 0 |
| PMO | Delivery and PMO | 0 | 0 | 0 | 0 |
| Software Engineering | Technology | 1 | 1 | 1 | 0 |
| Cloud Engineering | Technology | 1 | 1 | 1 | 0 |
| Technical Architecture | Technology | 1 | 1 | 1 | 0 |
| Data and AI | Technology | 3 | 4 | 8 | 3 |
| Cyber Practice | Technology | 1 | 1 | 1 | 0 |
| Business Analysis | Strategy and Design | 1 | 1 | 2 | 2 |
| Business Change | Strategy and Design | 0 | 0 | 0 | 0 |
| Strategy | Strategy and Design | 0 | 0 | 0 | 1 |
| Service Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Product Management | Strategy and Design | 1 | 0 | 2 | 1 |
| Interaction Design | Strategy and Design | 1 | 0 | 2 | 0 |
| User Research | Strategy and Design | 2 | 10 | 2 | 9 |
| Content Design | Strategy and Design | 1 | 0 | 2 | 3 |
| Support Engineering | Managed Services | 1 | 1 | 1 | 0 |
| Service Delivery and Transition | Managed Services | 1 | 1 | 1 | 0 |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Discovery RACI matrix | Delivery and PMO | Who does what, and who decides? | `templates/discovery/discovery-raci.md` |
| Discovery kick-off outline | Delivery and PMO, Strategy and Design | How do we start well together? | `templates/discovery/discovery-kickoff-outline.md` |
| RAID log | Delivery and PMO | What could stop us, and who owns it? | `templates/shared/raid-log.md` |
| Discovery stage-gate readiness checklist | All four | Are we ready for the decision? | `templates/discovery/discovery-readiness-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Problem statement and scope | What problem are we solving, for whom, and what is out of scope? | Discovery Template |
| Research ethics and safeguarding risks | Is this research safe and fair for participants? | ethics screener |
| Participant consent | Has each participant agreed, knowing what will happen to their data? | Consent form template - standard, or the under 16s or vulnerable adults version |
| User needs and research insights | What do users need, and what is the evidence? | Discovery Template |
| As-is service map | How does the whole service work today? | A shared board, summarised in the Discovery Template |
| Technical support findings and tooling assessment | How supportable is what exists today? | Support Engineering Discovery Template |
| Service management landscape and transition scope | How is the service managed today, and what would a transition involve? | Service Delivery and Transition Discovery Template |
| Options, recommendation and phase outcomes | What could we do, and what should happen next? | Discovery Template |
| Risks, assumptions, issues and dependencies | What could stop us, and who owns it? | RAID log |
| Evidence for the decision | Are we ready for the stage gate? | Discovery stage-gate readiness checklist |

### Working in the open

Keep artefacts live and visible throughout, in the client's own tools. A service map that changes weekly on a shared board is worth more than a polished one delivered in week 6.

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| The solution is already chosen | The product has been bought or announced, and discovery is expected to justify it | Say it early. Reframe the work around what is still open: how to implement it well for users, or whether the evidence supports the choice |
| Discovery as requirements gathering | The expected output is a requirements document signed off by stakeholders | Agree at kick-off that the output is evidenced needs, options and a recommendation. Show an example in week 1 |
| Stakeholders speaking for users | Research is workshops with managers. "We know what users want" | Make access to real users an entry criterion. Invite stakeholders to observe sessions |
| Excluding the people who struggle most | Participants are the easiest to recruit, and nobody has access needs | Set recruitment targets for access needs and low digital confidence in the research plan, and report against them |
| Clearance and access consuming the timebox | The team is billed from day one but cannot get into systems or buildings for three weeks | Treat onboarding as a mobilisation step with its own dates. Do not start the timebox until the team can work |
| Building in discovery | The team starts prototyping the answer, or writing production code | Keep to sketches and maps that help explain the problem. Save prototyping for alpha |
| Boiling the ocean | Scope is "the whole department's customer journey" | Agree a problem statement narrow enough to research in the timebox, and record what is deliberately left out |
| Ignoring the back office | Only the public-facing journey is mapped. Staff processes, policy and legacy systems are left for later | Map front stage and back stage together, and put staff in the research plan |
| The big reveal | Nothing is shared until a long report in the final week | Show the work every two weeks and send a weekly note. The final report should contain no surprises |
| Governance as an afterthought | DPIA, security and spend approval are raised in the last week and block alpha | Start DPIA screening and the security conversation in week 1, and put approval dates in the plan |
| Outsourced thinking | Made Tech does the work while the client waits for the answer | Pair from the start, and have client colleagues present findings |
| Never recommending stop | Every discovery concludes "proceed to alpha" | Make stop and change direction real options in the decision meeting. A discovery that prevents the wrong investment has succeeded |
| Discovery without end | The timebox extends repeatedly because "we need more research" | Record what is still unknown as a risk or an alpha assumption, and make the decision on the evidence available |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

Discovery is done when the client can make an informed decision, not when the timebox runs out. Use the Discovery stage-gate readiness checklist to record the evidence for each line.

**Users and their needs**

- [ ] We can say who the users are, including staff and people who support others to use the service
- [ ] User needs are written down, and each one is traced to research evidence
- [ ] Research included people with access needs and people with low digital confidence
- [ ] What we have not yet learned is recorded as a research gap

**The whole problem**

- [ ] The problem statement and scope are agreed with the Service Owner
- [ ] The as-is service is mapped end to end across every channel
- [ ] Policy, legislative and contractual constraints are recorded with their source
- [ ] Related services and teams are identified, and we have spoken to them

**Technology, data and operations**

- [ ] Existing systems, data and integrations are documented with their constraints
- [ ] Opportunities to reuse existing platforms, components or data are identified
- [ ] The current support model, service levels and running costs are baselined
- [ ] DPIA screening is complete and the client's Data Protection Officer has seen it
- [ ] Security risks are triaged with the client's security lead and carried into the RAID log

**Value and options**

- [ ] Success measures are defined, with a baseline where data exists
- [ ] Options were appraised, including doing nothing and non-digital options
- [ ] The recommendation is clear: proceed to alpha, change direction or stop
- [ ] The riskiest assumptions for alpha to test are listed in priority order

**Readiness for what comes next**

- [ ] Alpha scope, team shape, duration and cost are estimated
- [ ] Spend approval and business case steps are known, with dates and owners
- [ ] The RAID log is current and every open item has an owner
- [ ] Findings have been shared openly through show and tells and a written report
- [ ] Client colleagues can explain the findings and continue the work without us
- [ ] Research data is stored, retained or deleted in line with the consent given

### Stage-gate decision

The client Service Owner makes the decision, on the evidence in the discovery report and the readiness checklist. There are three legitimate outcomes:

- **Proceed to alpha:** the problem is worth solving, and there are options worth testing.
- **Change direction:** the evidence points to a different problem, a different scope or a non-digital response. Agree what happens next and whether more discovery is needed.
- **Stop:** the problem is not worth solving now, or cannot be solved within the constraints. Record why, and share what was learned so others can reuse it.

Record the decision, who made it and any conditions in the decision log. If the gate is not met, agree a short, specific extension to close the named gaps, not an open-ended continuation.

### What carries forward

- The prioritised user needs and the research gaps
- The riskiest assumptions, which become alpha's first hypotheses
- Success measures and their baselines
- The RAID log, the decision log and the stakeholder map
- Technology, data, security and privacy constraints
- The pairing plan and the capability goals for client colleagues
