# Capability by phase matrix

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

This chapter sets out, in one place, what each of Made Tech's 17 practices does in each phase of the lifecycle. Use it to shape a team, to plan a phase, or to check that nothing has been left without an owner.

## 1. Purpose and when to use it

### What this is for

The matrix answers one question: who does what, and when? It lets a Delivery Manager or Account Lead see the whole team's contribution to a phase at a glance, and lets a practitioner see what is expected of their practice.

### When to use it

- When shaping a team for a proposal or a new phase.
- At a phase boundary, to plan what each practice will do next.
- When a practice is missing from the team, to see what will not get done.

### When not to use it

- As a task list. The lines describe what a practice contributes, not everything it does.
- As a substitute for the phase RACI, which says who is accountable for each activity.

### Entry criteria

- [ ] The phase the engagement is in, or is about to enter, is known
- [ ] The team shape is known, or is being decided

### Standards this supports

- GDS Service Standard point 6 (have a multidisciplinary team).
- The government's Digital, Data and Technology capability framework.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Head of practice | Practice lead on the engagement | Practitioners | Delivery Manager | Account Lead | Client counterpart |
|---|---|---|---|---|---|---|
| Keep each practice's line for each phase current | A/R | C | C | I | I | I |
| Use the matrix to shape the team | C | C | I | R | A/R | C |
| Turn the matrix into a plan for this engagement | I | R | R | A/R | C | C |
| Check coverage at each phase boundary | I | R | C | A/R | C | C |
| Record practices the engagement does without | I | C | I | A/R | C | C |

### How the disciplines work together

- The matrix reads across as a team: every line in a phase happens alongside the others, not after them.
- Where a practice is not on the team, someone else must cover its line or the gap must be accepted openly.

### Capability building

- Share the matrix with the client lead, and mark which lines their own people will take.
- Use it to set pairing: a client colleague next to each practice line.

## 3. Step-by-step execution and cadence

### Steps

1. Find the phase you are in, or about to enter, in the matrix in this section.
2. For each practice, read its line and decide whether the engagement needs it in this phase.
3. For each practice that is needed, name who covers it: a Made Tech practitioner, a client colleague, or someone covering a second role.
4. For each practice that is not covered, decide whether to add it, cover it another way, or accept the gap. Record accepted gaps in the RAID log.
5. Copy the result into the blank matrix below, and make each line specific to the engagement.
6. Review it at each phase boundary.

### The matrix

Each cell is word for word from the practice's tab in the legacy Playbook. The tabs cover six phases and have no line for Advisory. For Advisory, use the Advisory chapter under Delivery by phase.

#### Delivery and PMO

| Practice | Proposal | Discovery | Alpha | Beta | Live | Exit |
|---|---|---|---|---|---|---|
| Delivery Management | Shape the team structure, high-level milestone roadmap, and delivery approach behind the bid. | Stand up the squad, agree the sprint cadence, set up collaboration tools, and explore the problem space. | Run fast iterative cycles, test hypotheses through prototypes, track burn rate, and prepare for assessment. | Scale the team, deliver working accessible software, manage release governance, and coordinate showcases. | Balance ongoing feature delivery with operational support, defect resolution, and continuous improvement. | Hand over delivery ownership, project documentation, and residual risk logs to the client team. |
| PMO | Model resourcing profiles, rate cards, commercial risk baselines, and milestone assurance gates. | Establish Kimble tracking codes, set up project financial burndowns, and align reporting schedules. | Track budget burn rates, monitor contract milestones, and assure scope against Statement of Work (SoW). | Coordinate portfolio-level reporting, track cross-team dependencies, and audit change control notes (CCNs). | Reconcile monthly billing, verify SLA reporting, and manage ongoing commercial compliance. | Complete contract financial reconciliation, archive compliance records, and manage commercial closeout. |

#### Technology

| Practice | Proposal | Discovery | Alpha | Beta | Live | Exit |
|---|---|---|---|---|---|---|
| Software Engineering | Assess technical feasibility, estimate architecture options, and review client legacy technology stacks. | Run technical discovery spikes, evaluate existing APIs, and assess feasibility of integration points. | Build throwaway and evolutionary prototypes, test architectural hypotheses, and evaluate tech options. | Build production-grade, accessible software meeting WCAG 2.2 AA, automate CI/CD pipelines, and implement automated tests. | Monitor error budgets, optimize application performance, resolve defects, and maintain zero-downtime deployments. | Hand over codebases, documentation, automated test suites, and repository ownership to client engineering teams. |
| Cloud Engineering | Design target cloud architectures, evaluate cloud provider costs, and assess landing zone requirements. | Audit existing cloud accounts, network topologies, security baselines, and deployment bottlenecks. | Spin up lightweight, disposable cloud environments to support rapid prototyping and automated deployment. | Provision production-ready landing zones, implement automated Terraform modules, and configure observability. | Manage infrastructure reliability, optimize cloud spending (FinOps), and conduct disaster recovery drills. | Transfer infrastructure as code repos, KMS keys, cloud account permissions, and runbooks to the client. |
| Technical Architecture | Define solution architecture options, evaluate legacy constraints, and estimate technical effort. | Map current-state system architecture, identify technical debt, and assess integration dependencies. | Design target architecture, build architectural proof-of-concepts, and document Architecture Decision Records (ADRs). | Oversee system decomposition, review technical security and data flows, and ensure Service Standard compliance. | Guide technical roadmap, monitor architectural drift, evaluate new technologies, and plan legacy deprecations. | Produce comprehensive architecture documentation, data flow diagrams, and handover architecture governance. |
| Data and AI | Define data strategy, evaluate data maturity, assess data governance, and outline ethical AI approaches. | Audit data assets, evaluate data quality, assess regulatory compliance (GDPR/DPA), and map data flows. | Prototype data pipelines, evaluate LLM prompts and embeddings, and validate machine learning hypotheses. | Build production data pipelines using dbt, establish automated data validation, and deploy scalable lakehouses. | Monitor data drift, track model accuracy, optimize query performance, and ensure ongoing data pipeline reliability. | Hand over data dictionaries, pipeline code, pipeline runbooks, and automated quality monitoring to client teams. |
| Cyber Practice | Identify security compliance obligations, assess data classification levels, and scope security controls. | Model threats against service scope, review client cyber posture, and evaluate regulatory constraints. | Embed security into prototype architectures, identify sensitive data paths, and review authentication models. | Automate security scans in CI/CD, conduct penetration testing / ITHC, and configure SIEM log monitoring. | Monitor threat intelligence, coordinate vulnerability patching, conduct incident response drills, and audit access. | Review credential rotations, hand over security logs and documentation, and deliver security sign-off reports. |

#### Strategy and Design

| Practice | Proposal | Discovery | Alpha | Beta | Live | Exit |
|---|---|---|---|---|---|---|
| Business Analysis | Analyse bid problem statements, evaluate organizational scope, and define high-level business capabilities. | Map current-state business processes, document pain points, conduct stakeholder interviews, and identify root causes. | Define to-be service journeys, draft user stories with Given-When-Then acceptance criteria, and model data requirements. | Manage the prioritized product backlog, support sprint planning, refine technical user stories, and assist user acceptance testing (UAT). | Measure operational KPI realization, evaluate business process bottlenecks, and support continuous feature refinement. | Hand over business process documentation, requirements catalogs, and operational training guides to the client team. |
| Business Change | Evaluate organizational change appetite, assess stakeholder landscape, and scope change management effort. | Identify groups impacted by change, assess organizational readiness, and uncover cultural barriers. | Prototype change interventions, test training approaches with champion groups, and build change roadmaps. | Deliver staff training, publish user guides, execute communications campaigns, and track readiness metrics. | Reinforce new ways of working, monitor adoption rates, gather feedback, and resolve resistance. | Transition change governance and ongoing continuous improvement processes to internal change leads. |
| Strategy | Define overarching strategic propositions, craft win themes, and shape commercial delivery models. | Clarify strategic intent, evaluate market options, map value streams, and identify policy blockers. | Develop HM Treasury 5-case business cases, test operating model prototypes, and model cost-benefit scenarios. | Align delivery progress with strategic outcomes, track benefits realization, and adapt strategic roadmaps. | Assess policy impact against initial strategic objectives and inform future investment cycles. | Synthesize lessons learned and produce strategic handover recommendations for senior leadership. |
| Service Design | Define service vision, map overarching citizen journeys, and identify cross-departmental touchpoints. | Create current-state service blueprints, map ecosystem stakeholders, and identify failure demand. | Co-design future-state service concepts, prototype non-digital interactions, and test end-to-end flows. | Design operational staff tools, support service transition rehearsals, and ensure multi-channel consistency. | Analyze service performance across all touchpoints, eliminate operational bottlenecks, and continuously iterate. | Hand over service blueprints, operating models, and journey maps to client service owners. |
| Product Management | Define product value propositions, evaluate market solutions, and articulate outcome metrics. | Frame the problem statement, define minimum viable scope, and validate user value opportunities. | Prioritize prototype hypotheses, test value propositions with citizens, and prepare business case evidence. | Own and prioritize the product backlog, define release increments, track product KPIs, and manage scope trade-offs. | Manage ongoing product lifecycle, iterate features based on analytics, and run experiments to improve adoption. | Transition product ownership, vision artifacts, roadmap backlogs, and metrics dashboards to client product owners. |
| Interaction Design | Prototype design concepts for bid pitches and evaluate client brand and design constraints. | Identify interaction pain points, explore design patterns, and sketch rough interaction journeys. | Build interactive prototypes using the GOV.UK Prototype Kit to test multiple design hypotheses in usability sessions. | Design production-grade UI components, audit accessibility (WCAG 2.2 AA), and refine edge-case error states. | Iterate design patterns using live user feedback, heatmaps, and funnel completion metrics. | Hand over Figma component libraries, prototype codebases, and design documentation to client designers. |
| User Research | Define user research approach, recruitment plans for diverse users, and ethical consent standards in bids. | Conduct in-depth contextual interviews, observe citizen behaviors, and synthesize user needs into foundational insights. | Run weekly usability testing sessions on interactive prototypes with representative and digitally excluded users. | Conduct accessibility testing with users with assisted digital needs, test live transactions, and measure completion rates. | Monitor ongoing user satisfaction, run periodic usability benchmarking, and research new service features. | Transfer research repository, consent archives, participant recruitment playbooks, and research findings to client researchers. |
| Content Design | Audit client public-facing content, evaluate tone-of-voice alignment, and shape bid content narratives. | Audit existing content estates, analyze search logs, and research user vocabulary and mental models. | Write and iterate microcopy, error messages, and form guidance within clickable prototype journeys. | Design production content across transactional journeys, verify reading age 9 standards, and conduct 2i peer reviews. | Analyze search queries and page analytics to identify user confusion and continually refine content clarity. | Hand over style guides, content models, vocabulary lists, and content governance workflows to client editors. |

#### Managed Services

| Practice | Proposal | Discovery | Alpha | Beta | Live | Exit |
|---|---|---|---|---|---|---|
| Support Engineering | Define service level agreements (SLAs), support coverage hours (24/7/365 or 9-5), and on-call pricing models. | Review operational support readiness requirements and audit existing client monitoring/support tools. | Provide operational feedback on prototype maintainability, logging standards, and observability requirements. | Execute service transition checklists, configure monitoring alerts (PagerDuty, Datadog), and establish on-call rotas. | Active incident management, P1-P4 triage, defect patching, disaster recovery drills, and SLA reporting. | Transition live service support runbooks, monitoring dashboards, and escalation procedures to client in-house operations. |
| Service Delivery and Transition | Scope service level agreements (SLAs), operational KPI definitions, and governance reporting cadences. | Identify operational stakeholders, support dependencies, and client governance expectations. | Define operational acceptance criteria (OAC) and support requirements for future production release. | Manage early life support (ELS), conduct operational readiness reviews (ORR), and verify support readiness. | Lead monthly service reviews, report SLA performance, manage client escalations, and oversee continual service improvement. | Lead smooth handover of service management responsibilities and documentation back to the client or incoming supplier. |

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Coverage check | At team shaping, and at each phase boundary | 45 minutes | Delivery Manager, Account Lead, practice leads on the engagement | Agree who covers each line |

### Security, privacy and accessibility in the flow

- Check that the Cyber Practice, User Research and design lines are covered in every phase. They carry security, inclusion and accessibility.
- Where they are not covered by a specialist, name who covers them.

## 4. Key artefacts and templates

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Capability by phase matrix, blank | All four | Who covers each practice in each phase of this engagement? | `templates/capabilities/capability-by-phase-matrix.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Who covers each practice in each phase | Is anything left without an owner? | Capability by phase matrix, blank |
| What one practice will do in detail | What will this practice do here? | Practice engagement plan |
| Gaps the engagement accepts | What are we doing without? | RAID log |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| The matrix as a staffing order | Every practice is added to every phase | Decide what the phase needs, and say what is not needed |
| Silent gaps | A practice is missing and nobody says who covers its line | Name the cover, or record the gap |
| Reading down, not across | Each practice plans alone | Plan the phase as a team, reading across the row |
| Set once | The team shape is never revisited | Review at each phase boundary |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] The matrix has been completed for the current phase
- [ ] Every practice the phase needs has a named person covering it
- [ ] Every gap is recorded, with who accepted it
- [ ] The security, research and design lines are covered
- [ ] The client lead has seen the matrix and marked the lines their people take
- [ ] The matrix was reviewed at the last phase boundary

### Stage-gate decision

The Account Lead and Delivery Manager agree the coverage with the client lead. Accepted gaps are recorded as risks.

### What carries forward

- The completed matrix for the engagement
- Accepted gaps, in the RAID log
