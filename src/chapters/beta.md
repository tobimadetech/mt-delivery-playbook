# Beta

> **Status:** Gold standard. Reconciled with the full CMS Register on 30 November 2026.

The Beta phase is where the Made Tech team turns a validated Alpha concept into a working, production-ready digital service. We use this phase to build a secure, accessible, and scalable product. By rolling out the service to real users, we gather live data and performance trends so we can iterate and improve the product before it goes fully live.

This chapter tells a multidisciplinary team how to run a beta well in the UK public sector, from the first release to the decision to go live.

## 1. Purpose and when to use it

### What this is for

Beta reduces the risk of launching a service that does not work for users or cannot be run. By the end, the client should have a real service, used by real users, with the evidence and the operating model to decide whether to go live.

A good beta answers five questions:

- **Does it work for real users?** The service is released early to a small group and widened in stages.
- **Can everyone use it?** It meets WCAG 2.2 AA, and the assisted digital route is running.
- **Is it safe?** Security and privacy controls are built in, tested and assured.
- **Can it be run?** Monitoring, support, incident response and service levels are in place and owned.
- **Is it delivering the outcome?** Performance data shows whether the service is meeting its measures of success.

Beta has two stages. In **private beta** the service is open to a limited, invited group. In **public beta** it is open to everyone, usually alongside the service it replaces. Beta does not end with a launch date. It ends when the evidence shows the service is ready to be run as a live service.

### Where it sits in the lifecycle

Beta is phase 5 of the seven-phase lifecycle: Advisory, Proposal, Discovery, Alpha, **Beta**, Live, Exit. It takes the tested direction and the beta plan from Alpha, and hands a working, supported service to Live.

### When to use it

- Alpha has recommended proceeding, with a tested direction and a credible plan.
- Any required alpha assessment has been met, or the Service Owner has confirmed none is required.
- Funding, the team and the governance for a production build are in place.

### When not to use it

- The direction has not been tested with users. Run an alpha first.
- The team is being asked to turn the alpha prototype into the live service. Prototype code is disposable, and beta starts a fresh build.
- There is no plan or owner for running the service. Agree the operating model before building something nobody can support.

### Entry criteria

- [ ] An alpha recommendation to proceed, agreed by the client Service Owner
- [ ] The alpha assessment is met, or the Service Owner has confirmed in writing that none is required
- [ ] Funding and approval for beta are confirmed, including hosting and third-party costs
- [ ] A named client Service Owner and Product Manager with time to lead the service
- [ ] The beta scope is defined as thin slices, with a first release small enough to reach users early
- [ ] The private beta approach is agreed: who is invited, how many, and how it grows
- [ ] An outline support and operating model, a named owner for running the service, and Support Engineering or Service Delivery and Transition colleagues named for the team
- [ ] Environments, accounts and the security assurance route are agreed with the client
- [ ] A route to research participants is in place, including users with access needs
- [ ] Client counterparts are identified for pairing, including the people who will run the service

### How long it takes

Beta has no standard length, because it depends on the size of the service. As a planning baseline, allow three months to open private beta and six months to reach public beta, and expect anything from four to twelve months to public beta. Plan and commit one release at a time, not the whole phase. Reaching real users within the first three months matters more than any other date.

### Standards this supports

Beta is where a service has to meet every point of the [GDS Service Standard](https://www.gov.uk/service-manual/service-standard) in practice, not as a plan. Two assessments normally apply: one before moving from private to public beta, and one before going live. The points that most often decide the result in beta are these:

- **5. Make sure everyone can use the service**
- **8. Iterate and improve frequently**
- **9. Create a secure service which protects users' privacy**
- **10. Define what success looks like and publish performance data**
- **11. Choose the right tools and technology**
- **12. Make new source code open**
- **13. Use and contribute to open standards, common components and patterns**
- **14. Operate a reliable service**

Points 1 to 7 still apply. The panel expects to see that research, design and multidisciplinary working have continued through the build, not stopped when it began.

The [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice) applies in full: be open and use open source, use open standards, use cloud first, make things secure, make privacy integral, share and reuse, integrate and adapt technology, and meet the Service Standard. The GDS guidance on [how the beta phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-beta-phase-works) is the reference point for this chapter.

Public sector websites must also meet the accessibility regulations. Plan an independent accessibility audit and publish an accessibility statement before public beta.

### Sector notes

- **Central government:** book both assessments early, and confirm the route for a GOV.UK start page and service domain well before public beta.
- **Local government:** there may be no formal assessment. Run peer reviews against the Service Standard at the same two points, and use the stage gates in this chapter.
- **Health:** clinical safety, information governance and NHS service standard requirements must be met before real patients or staff use the service. Involve the client's clinical safety officer from the first sprint.
- **Defence:** agree the accreditation or assurance route and the hosting environment before the first line of production code, because both shape the architecture.

## 2. Roles and responsibilities (DDaT RACI)

Beta is a whole-team activity in which design, research, engineering and operations work on the same release at the same time. A typical team is a Delivery Manager, a Product Manager, a User Researcher, a Service Designer, an Interaction Designer, a Content Designer, a Business Analyst, a Tech Lead with several engineers, and data, cloud and security skills as the service demands.

Each Made Tech role is paired with a client counterpart wherever one exists. The client Service Owner owns the service, presents at assessment and makes each go or no-go decision.

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | User Researcher | Service Designer | Interaction and Content Design | Business Analyst | Tech Lead and Engineers | Data | Client Service Owner |
|---|---|---|---|---|---|---|---|---|---|
| Own the roadmap and prioritise thin slices of user value | C | A/R | C | C | C | C | C | C | C |
| Mobilise the team: environments, access, ways of working, assessment bookings | A/R | C | I | I | I | I | R | I | C |
| Build, test and release the service through an automated pipeline | I | C | I | I | C | C | A/R | C | I |
| Design and iterate the service with users | I | C | R | R | A/R | C | R | I | I |
| Research with users every sprint, including users with access needs | C | C | A/R | R | R | I | C | I | I |
| Join up the end-to-end service: offline steps, staff processes and assisted digital | I | C | C | A/R | R | R | C | C | C |
| Implement business rules, process change and staff readiness | C | C | I | C | C | A/R | C | C | C |
| Migrate data, assure data quality and publish performance data | I | R | I | I | I | C | R | A/R | C |
| Implement security controls, commission penetration testing and fix findings | C | C | I | I | I | I | A/R | C | C |
| Keep the DPIA current and publish the privacy notice | R | C | C | I | R | C | R | R | A |
| Meet WCAG 2.2 AA, commission the audit and publish the accessibility statement | C | C | R | C | A/R | I | R | I | C |
| Build operational readiness: monitoring, support, incident response and service levels | R | C | I | C | I | C | A/R | I | C |
| Run the private beta rollout and the move to public beta | R | A/R | R | C | C | C | R | C | C |
| Run RAID, governance, budget, spend approvals and reporting | A/R | C | I | I | I | C | C | I | C |
| Prepare for the beta and live assessments | R | R | R | R | R | R | R | R | A |
| Decide go or no-go for each stage: private beta, public beta and live | R | R | I | I | I | I | R | I | A |
| Build client capability and hand over to the team that will run the service | A/R | R | R | R | R | R | R | R | C |

Four roles sit outside the table but must be involved: the client's **Data Protection Officer** and **security lead** are consulted on the DPIA, security controls and assurance, the client's **service desk or operations lead** is consulted on operational readiness from the first sprint, and the Made Tech **account or engagement lead** is kept informed of RAID, commercial position and each go or no-go decision.

The Register holds no Managed Services entries for Beta. Operational readiness still needs an owner, so the Tech Lead is accountable for it here. Support Engineering and Service Delivery and Transition colleagues are embedded in the team from beta planning onward, and stay until the service is handed to the team that will run it.

### What each capability does in Beta

These lines are word for word from the Capabilities and Roles pages of the Register workbook.

| Practice | Capability | In Beta |
|---|---|---|
| Delivery Management | Delivery and PMO | Scale the team, deliver working accessible software, manage release governance, and coordinate showcases. |
| PMO | Delivery and PMO | Coordinate portfolio-level reporting, track cross-team dependencies, and audit change control notes (CCNs). |
| Software Engineering | Technology | Build production-grade, accessible software meeting WCAG 2.2 AA, automate CI/CD pipelines, and implement automated tests. |
| Cloud Engineering | Technology | Provision production-ready landing zones, implement automated Terraform modules, and configure observability. |
| Technical Architecture | Technology | Oversee system decomposition, review technical security and data flows, and ensure Service Standard compliance. |
| Data and AI | Technology | Build production data pipelines using dbt, establish automated data validation, and deploy scalable lakehouses. |
| Cyber Practice | Technology | Automate security scans in CI/CD, conduct penetration testing / ITHC, and configure SIEM log monitoring. |
| Business Analysis | Strategy and Design | Manage the prioritized product backlog, support sprint planning, refine technical user stories, and assist user acceptance testing (UAT). |
| Business Change | Strategy and Design | Deliver staff training, publish user guides, execute communications campaigns, and track readiness metrics. |
| Strategy | Strategy and Design | Align delivery progress with strategic outcomes, track benefits realization, and adapt strategic roadmaps. |
| Service Design | Strategy and Design | Design operational staff tools, support service transition rehearsals, and ensure multi-channel consistency. |
| Product Management | Strategy and Design | Own and prioritize the product backlog, define release increments, track product KPIs, and manage scope trade-offs. |
| Interaction Design | Strategy and Design | Design production-grade UI components, audit accessibility (WCAG 2.2 AA), and refine edge-case error states. |
| User Research | Strategy and Design | Conduct accessibility testing with users with assisted digital needs, test live transactions, and measure completion rates. |
| Content Design | Strategy and Design | Design production content across transactional journeys, verify reading age 9 standards, and conduct 2i peer reviews. |
| Support Engineering | Managed Services | Execute service transition checklists, configure monitoring alerts (PagerDuty, Datadog), and establish on-call rotas. |
| Service Delivery and Transition | Managed Services | Manage early life support (ELS), conduct operational readiness reviews (ORR), and verify support readiness. |

### How the disciplines work together

- **Product Manager and Delivery Manager** share leadership. The Product Manager owns the roadmap and what goes into each release. The Delivery Manager owns flow, budget, RAID and governance.
- **Designers, the User Researcher and engineers** work on the same slice in the same sprint. Research findings change the backlog within a sprint or two, not at the next phase.
- **Tech Lead and operations colleagues** build the service to be run: monitoring, alerting, runbooks and support routes are part of each release, not a final work package.
- **Business Analyst and Service Designer** prepare the people and processes around the service: staff guidance, training, back-office changes and the assisted digital route.
- **Data and the Product Manager** make sure every release collects the performance data needed to judge it.
- **Everyone** observes research regularly, including once the service has real users.

### Capability building

- Agree a pairing plan at kick-off that covers running the service, not only building it.
- Client engineers commit to the codebase and take part in releases and incident drills from private beta onwards.
- Client colleagues lead ceremonies and present at assessments before public beta.
- The team that will run the service takes over support during public beta, with Made Tech in support, so handover is tested before live.
- Keep code, documentation, runbooks and research in the client's own repositories and tools from day one.

## 3. Step-by-step execution and cadence

The plan below is organised by stage, not by week, because the length of a beta varies. Work in two-week sprints throughout. The Beta Runbook is the process guide for the whole phase. Each practice also has its own Beta runbook, listed in part 4.

### Before day one: mobilise

1. Check every entry criterion and record any gap in the RAID log with an owner.
2. Brief anyone new on the discovery and alpha evidence, including what was tried and dropped.
3. Confirm environments, accounts, repositories and the security assurance route with the client.
4. Book the beta assessment, and note the likely window for the live assessment.
5. Order anything with a long lead time: hosting, licences, the accessibility audit, penetration testing and the service domain.
6. Keep research recruitment running, including participants with access needs.

### Stage 1: foundations

Aim to finish in the first two to four weeks.

1. Run the kick-off, using the Beta kick-off outline.
2. Agree the Beta RACI matrix and the pairing plan.
3. Build the delivery pipeline first: source control, automated tests, automated deployment and separate environments.
4. Release a walking skeleton: the thinnest end-to-end slice of the service, deployed through the pipeline to a production-like environment.
5. Agree the definition of done for a user story, including accessibility, security, tests, documentation and monitoring.
6. Set up monitoring, logging and alerting from the first deployment.
7. Agree coding in the open: what is published, and what must stay private, such as secrets and configuration.
8. Update the threat model and the DPIA for the real build, with the client's security lead and Data Protection Officer.

### Stage 2: build towards private beta

1. Deliver thin slices of user value, each one designed, built, tested and releasable.
2. Research with users every sprint, using the real service in a test environment as soon as it exists.
3. Build accessibility in: use design system components, test with assistive technology every sprint, and fix issues as they are found.
4. Build the supporting service: staff guidance, back-office processes, the assisted digital route and user support channels.
5. Build the performance framework into the service, so the measures of success are collected automatically.
6. Write operational runbooks as features are built, and run the first incident drill.
7. Complete the Beta release readiness checklist, and hold the go or no-go meeting for private beta.

### Stage 3: private beta

1. Invite a small group of real users, and widen the group in planned steps.
2. Watch the service in use: performance data, support contacts, errors and research, reviewed together every week.
3. Release improvements frequently and in small increments.
4. Run the assisted digital and support routes for real, and adjust them from what is learned.
5. Commission the independent accessibility audit and the penetration test, and plan time to fix what they find.
6. Prepare the public beta essentials: accessibility statement, privacy notice, cookie information, service domain and start page.
7. Attend the beta assessment, with the client Service Owner leading.
8. Complete the Beta release readiness checklist again, and hold the go or no-go meeting for public beta.

### Stage 4: public beta

1. Open the service to everyone, and show clearly that it is a beta.
2. Scale in steps, and test load, failover, backup and restore before each step up in volume.
3. Keep iterating from performance data and research. A public beta that has stopped changing is a live service without support.
4. Move support to the team that will run the service, with Made Tech in support.
5. Agree the plan to retire or integrate the service being replaced, with dates and owners.
6. Confirm the live operating model: team, funding, service levels, on-call and continuous improvement.

### Stage 5: assess and recommend

1. Write the beta report in the Beta Template. The Beta Example shows the expected standard. Each Technology practice records its own outcomes in its Beta template: Software Engineering, Technical Architecture, Cyber Practice and Cloud Engineering.
2. Complete the Beta stage-gate readiness checklist.
3. Attend the live assessment, with the client Service Owner leading.
4. Hold the decision meeting with the Service Owner: go live, continue in beta or stop.
5. Hand over: code, documentation, runbooks, research and the backlog are in the client's repositories and tools, access is transferred, and Made Tech's own access is reviewed.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Stand-up | Daily | 15 minutes | Whole team, including client colleagues | Share progress, plans and blockers |
| Sprint planning | Every two weeks | 60 to 90 minutes | Whole team | Agree the sprint goal and the slices to deliver |
| Backlog refinement | Weekly | 60 minutes | Product Manager, designers, engineers, Business Analyst | Keep the next two sprints ready and small |
| User research | Every sprint | One to two days | User Researcher leads, whole team observes | Test the service with users |
| Performance and support review | Weekly from private beta | 30 minutes | Product Manager, Data, Tech Lead, support lead | Review data, contacts, errors and incidents together |
| Release | At least every sprint, more often from private beta | As needed | Engineers, Product Manager | Put working software in front of users |
| Service Owner check-in | Weekly | 30 minutes | Product Manager, Delivery Manager, Service Owner | Test direction, unblock decisions, avoid surprises |
| RAID and budget review | Weekly | 30 minutes | Delivery Manager, Product Manager, client lead | Keep the log and the burn honest, and agree escalations |
| Show and tell | Every two weeks | 30 to 45 minutes | Open invitation | Show working software and what was learned |
| Retrospective | Every two weeks | 60 minutes | Whole team | Improve how the team works |
| Incident drill | Before each stage gate | 60 to 90 minutes | Engineers, support lead, Delivery Manager | Practise detecting, responding to and recovering from failure |
| Weekly note | Weekly | Written | Delivery Manager to stakeholders | A short written update: what we released, what we learned, what we need |

Governance is carried by this cadence. The weekly note, the RAID and budget review and the show and tell replace a separate steering pack unless the contract requires one. Agree a change process with the client that allows frequent small releases: automated tests and a recorded go or no-go for each stage, not a board meeting for each deployment.

### Security, privacy and accessibility in the flow

- **Security in every story:** threat modelling is updated as the design changes, and security checks run in the pipeline: dependency scanning, static analysis and secret detection.
- **Assurance:** commission penetration testing early enough to fix the findings before public beta, and follow the client's assurance route, in line with NCSC guidance and the government's Secure by Design approach.
- **Real data:** once real users arrive, the service holds real personal data. Keep it out of test environments, restrict production access, and log who uses it.
- **Data protection:** update the DPIA before private beta and before public beta, and publish the privacy notice and cookie information before real users arrive.
- **Accessibility:** test with assistive technology every sprint, commission an independent audit against WCAG 2.2 AA during private beta, fix what it finds, and publish the accessibility statement before public beta.
- **Assisted digital:** the support route for people who cannot use the digital service runs for real in private beta, and is measured like the rest of the service.
- **Open source:** code in the open from the start, with secrets and sensitive configuration kept out of the repository.

## 4. Key artefacts and templates

Working software, used by real users, is the main artefact of beta. Produce the smallest set of documents that lets the client run the service, pass the assessments and make each go or no-go decision.

Every artefact is tagged with one of the four capability pillars, and with a practice inside that pillar, so the list can be filtered: Delivery and PMO, Technology, Strategy and Design, and Managed Services.

### Runbooks

| Runbook | Capability and practice | What it covers | Format |
|---|---|---|---|
| Beta Runbook | Delivery and PMO: Delivery Management | Operational playbook for private and public beta delivery, iterative software build, deployment, and service scaling. | PDF |

### Templates

| Template | Capability and practice | What it is for | Format |
|---|---|---|---|
| Beta Template | Delivery and PMO: Delivery Management | Structured template for reporting beta progress, release milestones, user feedback metrics, and live readiness criteria. | PDF |
| Software Engineering Beta Template | Technology: Software Engineering | Standardised template for capturing beta software sprint reviews, bug tracking matrices, and deployment readiness checklists. | PDF |
| Cloud Engineering Beta Template | Technology: Cloud Engineering | Standardised template for specifying beta cloud environment topologies, release pipelines, and infrastructure runbooks. | PDF |
| Technical Architecture Beta Template | Technology: Technical Architecture | Standardised template for detailing beta system architecture, integration interfaces, and technical review checklists. | PDF |
| Cyber Practice Beta Template | Technology: Cyber Practice | Standardised template for logging beta security remediation plans, vulnerability tracking, and security sign-off reviews. | PDF |

### Worked examples

| Worked example | Capability and practice | What it shows | Format |
|---|---|---|---|
| Beta Example | Delivery and PMO: Delivery Management | Sample beta phase milestone report detailing feature rollout, service performance metrics, and operational readiness. | PDF |
| DHSC: Get Adult Social Care Data **[Internal case study — verify client approval before external sharing]** | Technology: Data and AI | Internal case study for DHSC’s Get Adult Social Care Data portal within the Data Access Project. It describes fragmented social-care datasets and uneven data maturity, the goal of a trusted portal for providers, commissioners, researchers and policy users, success criteria for improving access, and an Azure solution using a web app, Data Factory, Databricks, data lakes and a medallion architecture. Delivery uses a blended team with DHSC and a partner. | Page content |

### Register entries by practice

The Register holds 48 entries for Beta: 14 runbooks, 8 templates and 22 worked examples, and 4 of other types, such as guides, references and recordings. The tables above list the 8 this chapter's steps use. Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.

| Practice | Capability | Runbooks | Templates | Worked examples | Other types |
|---|---|---|---|---|---|
| Delivery Management | Delivery and PMO | 1 | 1 | 1 | 0 |
| PMO | Delivery and PMO | 0 | 0 | 0 | 0 |
| Software Engineering | Technology | 1 | 1 | 1 | 0 |
| Cloud Engineering | Technology | 1 | 1 | 1 | 0 |
| Technical Architecture | Technology | 1 | 1 | 1 | 0 |
| Data and AI | Technology | 3 | 3 | 5 | 1 |
| Cyber Practice | Technology | 1 | 1 | 1 | 0 |
| Business Analysis | Strategy and Design | 1 | 0 | 2 | 0 |
| Business Change | Strategy and Design | 0 | 0 | 0 | 0 |
| Strategy | Strategy and Design | 0 | 0 | 0 | 0 |
| Service Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Product Management | Strategy and Design | 1 | 0 | 2 | 1 |
| Interaction Design | Strategy and Design | 1 | 0 | 2 | 0 |
| User Research | Strategy and Design | 1 | 0 | 2 | 0 |
| Content Design | Strategy and Design | 1 | 0 | 2 | 2 |
| Support Engineering | Managed Services | 0 | 0 | 0 | 0 |
| Service Delivery and Transition | Managed Services | 0 | 0 | 0 | 0 |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Beta RACI matrix | Delivery and PMO | Who does what, and who decides? | `templates/beta/beta-raci.md` |
| Beta kick-off outline | Delivery and PMO, Strategy and Design, Technology | How do we turn the alpha direction into a release plan? | `templates/beta/beta-kickoff-outline.md` |
| Beta release readiness checklist | Technology, Delivery and PMO, Managed Services | Is this release safe to put in front of more users? | `templates/beta/beta-release-checklist.md` |
| RAID log | Delivery and PMO | What could stop us, and who owns it? | `templates/shared/raid-log.md` |
| Beta stage-gate readiness checklist | All four | Are we ready for the live assessment and the decision to go live? | `templates/beta/beta-readiness-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Beta progress, release milestones and user feedback | What have we released, and what are users telling us? | Beta Template |
| Sprint reviews, defects and deployment readiness | Is the software ready to release? | Software Engineering Beta Template |
| System architecture, integrations and technical reviews | How is the service built, and what does it depend on? | Technical Architecture Beta Template, with decision records in the repository |
| Security remediation, vulnerabilities and sign-off | Is the service secure, and who has confirmed it? | Cyber Practice Beta Template |
| Environments, release pipelines and infrastructure runbooks | What does it run on, and how is it deployed and operated? | Cloud Engineering Beta Template |
| Go or no-go evidence for each stage | Is this release safe to put in front of more users? | Beta release readiness checklist |
| Live readiness | Is the service ready to be run as a live service? | Beta Template and the Beta stage-gate readiness checklist |
| Risks, assumptions, issues and dependencies | What could stop us, and who owns it? | RAID log |

### Working in the open

Keep the roadmap, the backlog, performance data and the code visible throughout, in the client's own tools. Show and tells show working software, not slides, and include what went wrong since the last one.

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Big-bang launch | Nothing reaches users until everything is built, then the whole service opens on a fixed date | Release a thin slice to a small private beta group early, and widen in steps |
| Waterfall in sprints | The backlog is the alpha design cut into tickets, and nothing changes in response to research | Keep researching every sprint, and let findings and performance data reorder the backlog |
| Hardening the prototype | The alpha prototype is extended into the production service | Start a fresh build with production standards. Keep the prototype for testing ideas |
| Research stops when build starts | The User Researcher rolls off, and "user acceptance testing" at the end replaces research | Keep research in every sprint, and test with real users of the real service from private beta |
| Accessibility at the end | The audit is booked for the week before launch and finds issues there is no time to fix | Build with accessible components, test every sprint, and audit during private beta |
| Security at the end | Penetration testing happens days before launch, and findings are accepted as risks to hit the date | Run security checks in the pipeline, test early, and plan time to fix |
| Nobody to run it | There is no support team, no on-call and no funding for live, and the delivery team becomes permanent support by default | Agree the operating model at entry, involve operations colleagues throughout, and move support to the run team in public beta |
| Manual releases | Deployments need a weekend, a checklist and a change board | Build the pipeline first, automate tests and deployment, and agree a change process that suits small frequent releases |
| Heavy change control | Every deployment waits for a weekly board, so releases are batched and risky | Agree with the client that the automated pipeline and the stage go or no-go are the control |
| Private beta that never widens | The invited group stays tiny because nobody wants to risk more users | Set the steps and the evidence needed for each one in advance, and review them at every go or no-go |
| Public beta for ever | The beta label stays for years because live funding and ownership are unresolved | Agree the live operating model and the criteria for going live before public beta starts |
| The old service never closes | The replaced service keeps running alongside, doubling cost and confusing users | Agree a retirement or integration plan with dates and owners during public beta |
| Flying blind | The service is in use, but nobody is collecting or reading performance data | Build measurement into each release, and review data weekly with support contacts and research |
| Output over outcome | Progress is reported as features delivered against a fixed list | Report against the measures of success, and be willing to drop features that do not move them |
| Knowledge locked with the supplier | Only Made Tech engineers can deploy, debug or explain the service | Pair from the first sprint, keep everything in the client's tools, and have client engineers release and respond to incidents |
| Closed by default | Code is kept private "until it is finished" | Code in the open from the start, with secrets kept out of the repository |
| Assessment as a cram | Evidence is assembled in the last fortnight, and Made Tech fronts the panel | Gather evidence each sprint, run mock assessments, and have the Service Owner and client team present |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

Beta is done when the service is ready to be run as a live service, not when the feature list is complete. Use the Beta stage-gate readiness checklist to record the evidence for each line.

**Users and outcomes**

- [ ] The service has been used by real users in private and public beta, at a volume that represents live use
- [ ] Research continued throughout beta, including with people with access needs and people with low digital confidence
- [ ] Performance data shows the service is meeting its measures of success, or the reasons it is not are understood
- [ ] User feedback and support contacts are collected and acted on

**The whole service**

- [ ] The end-to-end service works across every channel, including offline steps and back-office work
- [ ] The assisted digital support route is running and measured
- [ ] Staff who operate the service are trained and have current guidance
- [ ] There is an agreed plan, with dates and owners, to retire or integrate the service being replaced

**Quality and technology**

- [ ] The service is deployed through an automated pipeline with automated tests
- [ ] The service has been tested at expected peak load, and backup, restore and failover have been tested
- [ ] Architecture decisions and technical documentation are current and held in the client's repositories
- [ ] Source code is open, or the reasons for keeping any of it closed are recorded and agreed
- [ ] No prototype code is in production

**Security, privacy and accessibility**

- [ ] Penetration testing is complete, and findings are fixed or formally accepted by the client's risk owner
- [ ] The client's security assurance route is complete
- [ ] The DPIA is current, and the privacy notice and cookie information are published
- [ ] An independent accessibility audit against WCAG 2.2 AA is complete, and issues are fixed or have a dated plan
- [ ] The accessibility statement is published and accurate

**Operations and support**

- [ ] Monitoring, logging and alerting are in place, and alerts reach a named team
- [ ] Service levels, support hours and on-call arrangements are agreed and funded
- [ ] The incident process has been tested in a drill, and runbooks are current
- [ ] The team that will run the service is already supporting it
- [ ] Hosting, licence and third-party costs for live are known and budgeted

**Governance and assessment**

- [ ] The beta assessment was met, and its recommendations are addressed
- [ ] The live assessment is booked, or the Service Owner has confirmed in writing that none is required
- [ ] The live operating model is agreed: team, funding and continuous improvement
- [ ] The RAID log is current and every open item has an owner
- [ ] Performance data is published or reported as the client requires

**Capability and handover**

- [ ] Client colleagues can build, release and operate the service without Made Tech
- [ ] Code, documentation, runbooks, research and the backlog are in the client's tools
- [ ] Access and credentials are transferred, and Made Tech's own access has been reviewed

### Stage-gate decision

Beta has three gates, and the client Service Owner makes the decision at each one.

- **Into private beta:** a go or no-go decision on the Beta release readiness checklist. The service is safe to put in front of a small, invited group.
- **Into public beta:** the beta assessment, followed by a go or no-go decision on the Beta release readiness checklist. The service is safe to open to everyone.
- **Into live:** the live assessment, followed by the decision meeting on the beta report and the Beta stage-gate readiness checklist.

At the final gate there are three legitimate outcomes:

- **Go live:** the service meets its measures, can be run, and has an owner and funding.
- **Continue in beta:** specific gaps remain. Agree what they are, who owns them and when the gate will be held again.
- **Stop:** the service is not meeting user needs or cannot be run sustainably. Agree how users are moved back or elsewhere, record why, and share what was learned.

A not met result at assessment is not a failure of the team. Act on the recommendations and agree the reassessment route with the Service Owner. Do not widen access past a gate that has not been met.

Record each decision, who made it and any conditions in the decision log.

### What carries forward

- A working service, its code, pipeline, environments and documentation
- The roadmap and backlog for continuous improvement
- Performance data, its baselines and the reporting routine
- The operating model: support routes, service levels, on-call and runbooks
- The security assurance record, the DPIA, the accessibility audit and the accessibility statement
- The plan to retire or integrate the service being replaced
- The RAID log, the decision log, the assessment reports and their recommendations
- A client team that can run and improve the service
