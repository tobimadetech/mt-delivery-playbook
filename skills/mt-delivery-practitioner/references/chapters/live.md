# Live

> **Status:** Gold standard. Reconciled with the full CMS Register on 30 November 2026.

The Live phase is the permanent operational stage for a digital service. The Made Tech team enters this phase when the product is mature, stable, and supporting users at full volume. The main goal is to keep the service running smoothly, securely, and efficiently while making small, continuous improvements based on live user feedback, technical changes, and policy updates.

This chapter tells a multidisciplinary team how to run and improve a live service well in the UK public sector, for as long as the service is needed.

## 1. Purpose and when to use it

### What this is for

Live keeps a service meeting user needs as the world around it changes. A live service is never finished: users, policy, technology and threats all move, and a service that stands still gets worse.

A healthy live service can answer five questions at any time:

- **Is it working for users?** Performance data, feedback and research show the service meeting its measures of success.
- **Is it reliable?** It is monitored, incidents are handled well, and the team learns from each one.
- **Is it safe?** Security, privacy and accessibility are maintained as the service and the threats change.
- **Is it improving?** Small changes are released often, driven by evidence.
- **Is it sustainable?** The team, the funding, the technology and the costs can be kept up.

Live is not a maintenance contract. A team that only fixes what breaks is not running a live service to the Service Standard.

### Where it sits in the lifecycle

Live is phase 6 of the seven-phase lifecycle: Advisory, Proposal, Discovery, Alpha, Beta, **Live**, Exit. It takes a working, supported service from Beta. It ends only when the service is retired, replaced or handed over, which is Exit.

### When to use it

- A service has passed its live assessment, or the client has made a recorded decision to go live.
- Made Tech is taking on the running of an existing live service from a client team or another supplier.
- A service built by Made Tech is moving into a managed service arrangement.

### When not to use it

- The service is still changing fundamentally, or has not been used at real volume. It is still in beta.
- The change now needed is large enough to alter what the service is for. Start a new discovery alongside the live service.
- The service is no longer needed, or is being replaced. Plan the exit.

### Entry criteria

- [ ] The live assessment is met, or the client Service Owner has recorded the decision to go live
- [ ] The operating model is agreed and funded: team, support hours, service levels and on-call
- [ ] The team that will run the service is in place and has already supported it in public beta
- [ ] Monitoring, alerting, runbooks and the incident process are in place and tested
- [ ] Code, documentation, environments and credentials are in the client's ownership, with access agreed
- [ ] The DPIA, privacy notice and accessibility statement are current
- [ ] Performance measures, their baselines and the reporting routine are agreed
- [ ] A roadmap and a backlog for continuous improvement exist, with capacity set aside for them

When Made Tech takes on a service it did not build, treat the first weeks as onboarding. Check each criterion with the outgoing team, and record every gap in the RAID log.

### How long it takes

Live has no end date. Plan it in quarters, with a monthly service review, a quarterly service health review and an annual review of whether the service is still the right answer. Onboarding a service Made Tech did not build takes four to eight weeks as a planning baseline.

### Standards this supports

A live service must go on meeting every point of the [GDS Service Standard](https://www.gov.uk/service-manual/service-standard). The points that take the most sustained effort in live are these:

- **1. Understand users and their needs**
- **5. Make sure everyone can use the service**
- **8. Iterate and improve frequently**
- **9. Create a secure service which protects users' privacy**
- **10. Define what success looks like and publish performance data**
- **14. Operate a reliable service**

The [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice) continues to apply, especially making things secure, making privacy integral, making better use of data, and keeping technology sustainable. The GDS guidance on [how the live phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works) is the reference point for this chapter.

The public sector accessibility regulations require the accessibility statement to be kept accurate and reviewed regularly. Plan to review it at least once a year, and whenever the service changes significantly.

### Sector notes

- **Central government:** confirm what performance data must be published, and which recurring assurance applies, such as security health checks.
- **Local government:** the run team is often very small. Design support hours and on-call that people can sustain.
- **Health:** clinical safety is continuous. Changes to a live clinical service need the client's clinical safety process before release.
- **Defence:** patching, access and incident reporting follow the accreditation conditions of the environment. Know them before the first incident.

## 2. Roles and responsibilities (DDaT RACI)

A live service is run by a standing team, usually smaller than the beta team, that keeps every discipline within reach. A typical team is a Service Delivery Manager, a Product Manager, a Tech Lead with engineers, and Support Engineers, with research, design, business analysis and data skills on a part-time or call-off basis.

The columns below differ from the build phases, because accountability in live sits with service delivery and support roles. The client Service Owner owns the service and its outcomes.

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Service Delivery Manager | Product Manager | User Researcher | Designers | Business Analyst | Tech Lead and Engineers | Support Engineers | Data | Client Service Owner |
|---|---|---|---|---|---|---|---|---|---|
| Own service outcomes, the roadmap and improvement priorities | C | A/R | C | C | C | C | C | C | C |
| Run service governance: reviews, service levels, reporting and budget | A/R | R | I | I | I | C | R | R | C |
| Monitor the service and respond to incidents | R | I | I | I | I | R | A/R | I | I |
| Communicate with users and stakeholders during incidents | A/R | R | I | R | I | C | R | I | C |
| Run post-incident reviews and manage recurring problems | A/R | C | I | I | I | R | R | I | I |
| Maintain the service: patching, dependencies, certificates and technical debt | C | C | I | I | I | A/R | R | I | I |
| Release changes safely and often | I | R | I | C | C | A/R | R | I | I |
| Support users: service desk, assisted digital and feedback routes | A/R | C | C | C | I | I | R | I | C |
| Research with users, and analyse feedback and performance data | I | R | A/R | R | C | I | C | R | I |
| Iterate design and content, and respond to policy change | I | R | R | A/R | R | R | I | I | C |
| Manage security: vulnerabilities, access reviews and regular testing | R | C | I | I | I | A/R | R | I | C |
| Keep the DPIA, privacy notice, retention and records current | R | C | I | R | C | R | I | R | A |
| Keep the service accessible, and the accessibility statement accurate | C | C | R | A/R | I | R | I | I | C |
| Manage cost and capacity: hosting, licences and scaling | R | C | I | I | I | A/R | R | C | C |
| Test resilience: backup, restore, disaster recovery and incident drills | R | I | I | I | I | R | A/R | I | I |
| Manage suppliers and third-party services | A/R | C | I | I | I | R | R | I | C |
| Publish and report performance data | R | R | I | I | I | C | C | A/R | C |
| Decide each year: continue, invest in change, or plan the exit | R | R | C | C | C | C | C | C | A |
| Build client capability and reduce dependence on Made Tech | A/R | R | R | R | R | R | R | R | C |

Three roles sit outside the table but must be involved: the client's **Data Protection Officer** and **security lead** are consulted on data protection, security incidents and assurance, and the Made Tech **account or engagement lead** is kept informed of service levels, major incidents and commercial position.

On a small service, one person may cover several columns. Keep the rows: the activities still need an owner.

### What each capability does in Live

These lines are word for word from the Capabilities and Roles pages of the Register workbook.

| Practice | Capability | In Live |
|---|---|---|
| Delivery Management | Delivery and PMO | Balance ongoing feature delivery with operational support, defect resolution, and continuous improvement. |
| PMO | Delivery and PMO | Reconcile monthly billing, verify SLA reporting, and manage ongoing commercial compliance. |
| Software Engineering | Technology | Monitor error budgets, optimize application performance, resolve defects, and maintain zero-downtime deployments. |
| Cloud Engineering | Technology | Manage infrastructure reliability, optimize cloud spending (FinOps), and conduct disaster recovery drills. |
| Technical Architecture | Technology | Guide technical roadmap, monitor architectural drift, evaluate new technologies, and plan legacy deprecations. |
| Data and AI | Technology | Monitor data drift, track model accuracy, optimize query performance, and ensure ongoing data pipeline reliability. |
| Cyber Practice | Technology | Monitor threat intelligence, coordinate vulnerability patching, conduct incident response drills, and audit access. |
| Business Analysis | Strategy and Design | Measure operational KPI realization, evaluate business process bottlenecks, and support continuous feature refinement. |
| Business Change | Strategy and Design | Reinforce new ways of working, monitor adoption rates, gather feedback, and resolve resistance. |
| Strategy | Strategy and Design | Assess policy impact against initial strategic objectives and inform future investment cycles. |
| Service Design | Strategy and Design | Analyze service performance across all touchpoints, eliminate operational bottlenecks, and continuously iterate. |
| Product Management | Strategy and Design | Manage ongoing product lifecycle, iterate features based on analytics, and run experiments to improve adoption. |
| Interaction Design | Strategy and Design | Iterate design patterns using live user feedback, heatmaps, and funnel completion metrics. |
| User Research | Strategy and Design | Monitor ongoing user satisfaction, run periodic usability benchmarking, and research new service features. |
| Content Design | Strategy and Design | Analyze search queries and page analytics to identify user confusion and continually refine content clarity. |
| Support Engineering | Managed Services | Active incident management, P1-P4 triage, defect patching, disaster recovery drills, and SLA reporting. |
| Service Delivery and Transition | Managed Services | Lead monthly service reviews, report SLA performance, manage client escalations, and oversee continual service improvement. |

### How the disciplines work together

- **Service Delivery Manager and Product Manager** share leadership. The Service Delivery Manager owns how reliably the service runs. The Product Manager owns whether it is the right service and how it improves.
- **Support Engineers and the Tech Lead** share one view of the service: the same monitoring, the same runbooks and the same backlog. Support work that keeps recurring becomes an engineering fix.
- **Research, design and data** stay connected to the service. Support contacts, feedback and performance data are reviewed together, and the findings change the backlog.
- **The Business Analyst** watches for policy, legislative and process change, and brings it to the team early.
- **Everyone** takes part in post-incident reviews for incidents that touch their area.

### Capability building

- Agree with the client which parts of running the service their own staff will take on, and by when.
- Client engineers share the on-call rota, releases and incident response.
- Rotate who leads the service review and the post-incident review, so the skills are not held by one person.
- Keep runbooks and documentation good enough that a new team member can support the service within their first weeks.
- Review dependence on Made Tech at each annual review, and plan to reduce it.

## 3. Step-by-step execution and cadence

Live is organised as a rhythm, not a plan with an end. The steps below are grouped by how often they happen. The Live Runbook is the process guide for the whole phase. Each practice also has its own Live runbook, listed in part 4.

### Onboarding: the first weeks

1. Run the onboarding session, using the Live service onboarding outline.
2. Check every entry criterion, and record each gap in the RAID log with an owner and a date.
3. Agree the Live RACI matrix, the support hours, the on-call rota and the escalation route.
4. Walk through the architecture, the pipeline, the runbooks and the monitoring with the team that built or last ran the service.
5. Confirm access: who can reach production, how it is granted and how it is removed.
6. Run an incident drill and a restore test before taking full responsibility.
7. Agree the service levels, the performance measures and the format of the monthly service review.

### Every day

1. Watch the monitoring and alerts, and respond to incidents using the Support Engineering Live Runbook.
2. Handle user support contacts, and note any that point to a problem in the service.
3. Release small changes through the pipeline as they are ready.
4. Record incidents, changes and support themes where the whole team can see them.

### Every sprint

1. Plan the sprint from one backlog that holds improvements, maintenance and fixes together.
2. Protect capacity for improvement. As a baseline, keep at least a third of each sprint for work that is not reactive.
3. Apply security patches and dependency updates.
4. Review performance data, feedback and support contacts together, and adjust the backlog.
5. Show what changed at a show and tell.

### Every month

1. Hold the monthly service review with the client, following the Service Delivery and Transition Live Runbook, and record it in the Live Template.
2. Report against service levels, incidents, changes, performance measures, cost and risks.
3. Review open actions from post-incident reviews, and close or escalate them.
4. Review the RAID log and the budget.

### Every quarter

1. Complete the Live service health checklist, and agree actions for any line that is not met.
2. Review the roadmap against outcomes, policy changes and user research.
3. Run research with users, including people with access needs.
4. Test backup and restore, and run an incident drill.
5. Review who has access to production, and remove what is no longer needed.
6. Review hosting and licence costs, and remove waste.

### Every year

1. Hold the annual service review: is the service still needed, still the right answer and still sustainable?
2. Commission security testing, and act on the findings.
3. Re-test accessibility against WCAG 2.2 AA, and review the accessibility statement.
4. Review the DPIA, the privacy notice and data retention.
5. Run a disaster recovery test.
6. Review technology currency: versions reaching end of support, and the plan to replace them.
7. Agree the outcome with the client Service Owner: continue, invest in change, or plan the exit.

### When an incident happens

1. Restore the service first. Diagnose the cause afterwards.
2. Name one incident lead, and one person responsible for communication.
3. Tell users and stakeholders what is happening, in plain English, early and regularly.
4. If personal data may be affected, tell the client's Data Protection Officer at once, because reporting deadlines are short.
5. Hold a blameless review within five working days, using the Post-incident review template.
6. Put the actions in the backlog with owners, and report progress at the monthly service review.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Stand-up | Daily | 15 minutes | Whole team, including client colleagues | Share incidents, support themes, plans and blockers |
| Sprint planning | Every two weeks | 60 minutes | Whole team | Balance improvement, maintenance and fixes |
| Performance and support review | Every two weeks | 30 minutes | Product Manager, Data, Support Engineers, designers | Review data, feedback and support contacts together |
| Show and tell | Every two weeks or monthly | 30 minutes | Open invitation | Show what changed and what was learned |
| Retrospective | Every two weeks | 60 minutes | Whole team | Improve how the team works, including the on-call load |
| Monthly service review | Monthly | 60 minutes | Service Delivery Manager, Product Manager, Tech Lead, Service Owner | Review service levels, incidents, performance, cost and risks |
| Post-incident review | After every significant incident | 60 minutes | Everyone involved | Learn from the incident without blame |
| Quarterly service health review | Quarterly | 90 minutes | Whole team, Service Owner | Complete the health checklist and review the roadmap |
| Incident drill and restore test | Quarterly | 60 to 90 minutes | Engineers, Support Engineers, Service Delivery Manager | Practise detecting, responding and recovering |
| Annual service review | Annually | Half a day | Whole team, Service Owner, senior stakeholders | Decide whether to continue, invest in change or plan the exit |

Governance is carried by this cadence. The monthly service review replaces a separate steering pack unless the contract requires one. Keep the change process light: the automated pipeline and its tests are the main control, with a recorded decision for anything that carries unusual risk.

### Security, privacy and accessibility in the flow

- **Patching and vulnerabilities:** apply security updates every sprint, and critical ones within days. Track known vulnerabilities to closure.
- **Access:** give production access only to those who need it, review it quarterly, and remove it the day someone leaves the team.
- **Secrets:** rotate credentials on a schedule, and immediately when someone with access leaves or a leak is suspected.
- **Security incidents:** follow the client's reporting route, and involve their security lead from the first sign.
- **Data protection:** review the DPIA whenever the service changes how it uses personal data, and at least annually. Apply retention rules, so data is deleted when it should be.
- **Accessibility:** test every change with assistive technology, re-test the whole service at least annually, and keep the accessibility statement accurate.
- **Assisted digital:** keep the support route running and measured for as long as the service is live.

## 4. Key artefacts and templates

A reliable, improving service is the main artefact of live. Keep the documents to those that help the team run it and the client govern it.

Every artefact is tagged with one of the four capability pillars, and with a practice inside that pillar, so the list can be filtered: Delivery and PMO, Technology, Strategy and Design, and Managed Services.

### Runbooks

| Runbook | Capability and practice | What it covers | Format |
|---|---|---|---|
| Live Runbook | Delivery and PMO: Delivery Management | Procedures for managing continuous live operations, ongoing maintenance, support transitions, and service optimisation. | PDF |
| Support Engineering Live Runbook | Managed Services: Support Engineering | Operational runbook detailing live support engineering procedures, incident troubleshooting, maintenance schedules, and observability monitoring. | PDF |
| Service Delivery and Transition Live Runbook | Managed Services: Service Delivery and Transition | Operating guidelines for managing live service delivery, ongoing SLA monitoring, continuous service improvement, and vendor management. | PDF |

### Templates

| Template | Capability and practice | What it is for | Format |
|---|---|---|---|
| Live Template | Delivery and PMO: Delivery Management | Standardised template for live service reviews, continuous monitoring logs, and operational handoff governance. | PDF |
| Support Engineering Live Template | Managed Services: Support Engineering | Standardised template for recording live support operational procedures, incident response steps, and engineering runbooks. | PDF |
| Service Delivery and Transition Live Template | Managed Services: Service Delivery and Transition | Standardised reporting template for live service performance reviews, monthly governance meetings, and SLA tracking dashboards. | PDF |

### Worked examples

| Worked example | Capability and practice | What it shows | Format |
|---|---|---|---|
| Live Example | Delivery and PMO: Delivery Management | Practical example of a live service review deliverable covering operational SLAs, incident management, and continuous improvement. | PDF |

### Register entries by practice

The Register holds 79 entries for Live: 18 runbooks, 11 templates and 39 worked examples, and 12 of other types, such as guides, references and recordings. The tables above list the 7 this chapter's steps use. Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.

| Practice | Capability | Runbooks | Templates | Worked examples | Other types |
|---|---|---|---|---|---|
| Delivery Management | Delivery and PMO | 1 | 1 | 1 | 0 |
| PMO | Delivery and PMO | 0 | 0 | 0 | 0 |
| Software Engineering | Technology | 2 | 1 | 1 | 0 |
| Cloud Engineering | Technology | 1 | 1 | 1 | 4 |
| Technical Architecture | Technology | 1 | 1 | 1 | 0 |
| Data and AI | Technology | 4 | 3 | 19 | 6 |
| Cyber Practice | Technology | 1 | 1 | 1 | 0 |
| Business Analysis | Strategy and Design | 1 | 0 | 2 | 0 |
| Business Change | Strategy and Design | 0 | 0 | 0 | 0 |
| Strategy | Strategy and Design | 0 | 0 | 0 | 0 |
| Service Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Product Management | Strategy and Design | 1 | 0 | 2 | 0 |
| Interaction Design | Strategy and Design | 1 | 0 | 2 | 0 |
| User Research | Strategy and Design | 1 | 0 | 2 | 0 |
| Content Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Support Engineering | Managed Services | 1 | 2 | 2 | 0 |
| Service Delivery and Transition | Managed Services | 1 | 2 | 2 | 2 |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Live RACI matrix | Delivery and PMO, Managed Services | Who does what, and who decides? | `templates/live/live-raci.md` |
| Live service onboarding outline | Managed Services, Delivery and PMO, Technology | How does the run team take ownership of the service? | `templates/live/live-kickoff-outline.md` |
| Post-incident review | Managed Services, Technology | What happened, and what will stop it happening again? | `templates/live/live-incident-review.md` |
| RAID log | Delivery and PMO | What could stop us, and who owns it? | `templates/shared/raid-log.md` |
| Live service health checklist | All four | Is this a healthy live service? | `templates/live/live-readiness-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Monthly service review | How did the service perform, and what needs a decision? | Live Template |
| Service levels, ticket volumes and service improvements | Are we meeting what we agreed? | Service Delivery and Transition Live Template |
| Support procedures, incident response steps and runbooks | How do we operate and fix the service? | Support Engineering Live Template |
| Learning from an incident | What happened, and what will change? | Post-incident review |
| Quarterly and annual health | Is this a healthy live service? | Live service health checklist |
| Risks, assumptions, issues and dependencies | What could stop us, and who owns it? | RAID log |

### Working in the open

Keep service status, performance data, the roadmap and incident reviews visible to the client and to users where appropriate. A service that reports its own incidents honestly is trusted more than one that appears never to have any.

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Keeping the lights on | The team only fixes what breaks, and the service slowly falls behind users, policy and technology | Protect capacity for improvement every sprint, and keep a roadmap tied to outcomes |
| The disappearing team | Research, design and product roles leave at go-live, and only engineers remain | Keep every discipline within reach, even part-time, and review performance and feedback together |
| Blame after incidents | Reviews look for who made the mistake, so people stop reporting problems | Run blameless reviews that look for causes in the system, and publish the actions |
| Actions that never close | Post-incident reviews produce actions that are never done, and the same incident returns | Put actions in the backlog with owners, and report them at the monthly service review |
| Hero support | One person knows how everything works, and is always on call | Share on-call, keep runbooks current, and rotate who leads incidents |
| Alert noise | Hundreds of alerts fire, so the important one is missed | Alert only on what affects users, and tune or remove the rest |
| Patch later | Security updates wait for a quiet period that never comes | Patch every sprint as routine work, and treat critical updates as incidents |
| Change freeze culture | Releases need a board and a weekend, so they are rare, large and risky | Keep releasing small changes through the automated pipeline |
| Access sprawl | People who left the team a year ago can still reach production | Review access quarterly, and remove it the day someone leaves |
| Stale statements | The accessibility statement and privacy notice describe the service as it was at launch | Review them when the service changes and at least annually |
| Cost creep | Hosting and licence bills grow unnoticed | Review cost quarterly, and remove unused environments and licences |
| Untested recovery | Backups exist, but nobody has ever restored from one | Test restore quarterly and disaster recovery annually |
| Service levels over users | Every target is green while users struggle to complete the service | Report user outcomes alongside service levels, and act on both |
| Supplier for ever | The client cannot run the service without Made Tech, and nobody plans to change that | Review dependence annually, and build the client's capability on purpose |
| Never asking if it should exist | The service runs for years after the need has changed | Ask at each annual review whether to continue, invest in change or plan the exit |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

Live is never done, so its Definition of Done describes a healthy live service. Complete the Live service health checklist every quarter, and use it as the evidence for the annual service review.

**Users and outcomes**

- [ ] Performance data shows the service meeting its measures of success, or the reasons it is not are understood and being acted on
- [ ] Research with users has taken place in the last quarter, including with people with access needs
- [ ] User feedback and support contacts are reviewed regularly and change the backlog
- [ ] The assisted digital support route is running and measured

**Reliability and support**

- [ ] Service levels were met in the last quarter, or misses are explained with actions
- [ ] Monitoring and alerting cover what matters to users, and alerts reach a named team
- [ ] Every significant incident had a blameless review, and its actions are done or in progress
- [ ] Backup and restore were tested in the last quarter, and disaster recovery in the last year
- [ ] Runbooks and documentation are current
- [ ] On-call and support load is sustainable for the people doing it

**Improvement and technology**

- [ ] Changes were released frequently through the automated pipeline in the last quarter
- [ ] Capacity for improvement was protected, and the roadmap is current
- [ ] Security patches and dependency updates are up to date
- [ ] No component is beyond its supported life without a plan to replace it
- [ ] Technical debt is recorded and being reduced

**Security, privacy and accessibility**

- [ ] Security testing was carried out in the last year, and findings are fixed or formally accepted by the client's risk owner
- [ ] Access to production was reviewed in the last quarter
- [ ] The DPIA, privacy notice and retention rules were reviewed in the last year and are being followed
- [ ] The service was re-tested against WCAG 2.2 AA in the last year, and the accessibility statement is accurate

**Governance and sustainability**

- [ ] Monthly service reviews took place, with decisions and actions recorded
- [ ] Performance data is published or reported as the client requires
- [ ] Hosting, licence and third-party costs were reviewed in the last quarter and are within budget
- [ ] The RAID log is current and every open item has an owner
- [ ] Funding and the team are confirmed for at least the next two quarters
- [ ] Dependence on Made Tech has been reviewed, and client capability is growing

### Stage-gate decision

Live has no gate to pass through, so the decision is periodic. The client Service Owner makes it at the annual service review, on the evidence of the quarterly health checklists and the monthly service reviews. There are three legitimate outcomes:

- **Continue:** the service is needed, healthy and sustainable. Agree the roadmap and funding for the year.
- **Invest in change:** user needs, policy or technology have moved enough that improvement within the service is not enough. Start a discovery alongside the live service.
- **Plan the exit:** the service is no longer needed, is being replaced, or is moving to another team. Agree the route and the dates, and move to Exit.

A significant incident, a major policy change or a failed health check can bring the decision forward. Record the decision, who made it and any conditions in the decision log.

### What carries forward

- A running service, with its code, pipeline, environments, documentation and runbooks
- The roadmap and backlog for continuous improvement
- Performance data, service level history and incident reviews
- The security testing record, the DPIA, the accessibility audit and the accessibility statement
- The RAID log and the decision log
- The outcome of the annual service review, and any plan for change or exit
