# Managed Services

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

Managed Services is one of Made Tech's four capability groups. It holds two practices: Support Engineering, and Service Delivery and Transition. Together they make sure a service can be run, supported and handed over safely.

## 1. Purpose and when to use it

### What this is for

This chapter shows what the Managed Services practices do on an engagement, and when to bring them in. Their work matters most in Live and Exit, but it starts much earlier.

### What the legacy Playbook says

The text under each practice below is word for word from that practice's tab in the legacy Playbook. The tabs have no line for Advisory.

#### Support Engineering

**What we do**

We provide 24/7 technical operations, monitoring, and application support for live public sector digital services. We resolve incidents within strict SLAs, manage defect resolution, maintain cloud system availability and security, and ensure critical citizen services remain resilient day and night.

**Also known as**

support, application support, operations, live ops, 2nd/3rd line support, DevOps support, support engineer

**In each phase**

- **Proposal:** Define service level agreements (SLAs), support coverage hours (24/7/365 or 9-5), and on-call pricing models.
- **Discovery:** Review operational support readiness requirements and audit existing client monitoring/support tools.
- **Alpha:** Provide operational feedback on prototype maintainability, logging standards, and observability requirements.
- **Beta:** Execute service transition checklists, configure monitoring alerts (PagerDuty, Datadog), and establish on-call rotas.
- **Live:** Active incident management, P1-P4 triage, defect patching, disaster recovery drills, and SLA reporting.
- **Exit:** Transition live service support runbooks, monitoring dashboards, and escalation procedures to client in-house operations.

**How we work**

- ITIL v4 and ISO 20000 compliance — certified service management procedures for incident, problem, and release handling.
- Blameless post-mortems — investigating root causes collaboratively to improve system resilience rather than assigning fault.
- Proactive problem management — analyzing repeat incident trends and engineering permanent fixes.
- Clear incident escalation — strict P1 (30 min response) to P4 priority matrices and on-call paging rotas.

**Tools**

- **Zendesk / Jira Service Management** — ticket triage, SLA timers, and client communication.
- **PagerDuty / Opsgenie** — on-call scheduling, automated escalation, and mobile incident alerts.
- **Datadog / Prometheus / CloudWatch** — real-time infrastructure, APM, and synthetic transaction monitoring.
- **Slack Incident Rooms** — dedicated war rooms for P1/P2 major incident resolution.

**Role charters**

- [Support Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — 24/7 incident response, SLA adherence, and operational runbook execution.
- [Senior Support Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — problem management, monitoring alert optimization, and resilience drills.

**Learn more**

- [Managed Services learning resources](#/playbooks/learning-and-community/learning-paths) — itSMF UK events, ITIL v4 certification, and operational monitoring guides.
- [Managed Services Community](#/playbooks/learning-and-community/communities-of-practice) — monthly operational reviews, on-call retrospectives, and CoP meetups.

#### Service Delivery and Transition

**What we do**

We govern the operational relationship with our managed service clients and lead the safe transition of digital services from build into live operations. We ensure services meet operational readiness criteria, adhere to ISO 20000 standards, and deliver agreed SLA performance.

**Also known as**

service delivery management, SDM, service transition, service management, client operations

**In each phase**

- **Proposal:** Scope service level agreements (SLAs), operational KPI definitions, and governance reporting cadences.
- **Discovery:** Identify operational stakeholders, support dependencies, and client governance expectations.
- **Alpha:** Define operational acceptance criteria (OAC) and support requirements for future production release.
- **Beta:** Manage early life support (ELS), conduct operational readiness reviews (ORR), and verify support readiness.
- **Live:** Lead monthly service reviews, report SLA performance, manage client escalations, and oversee continual service improvement.
- **Exit:** Lead smooth handover of service management responsibilities and documentation back to the client or incoming supplier.

**How we work**

- Operational Readiness Gateways — ensuring no service enters live production without verified operational runbooks and monitoring.
- Continual Service Improvement (CSI) — using monthly service telemetry to drive efficiency and reduce incident frequency.
- Partnership governance — regular transparent service reporting and joint service reviews with client senior leaders.
- Early Life Support (ELS) — dedicated hypercare period following launch with enhanced monitoring and rapid bug patching.

**Tools**

- **Google Workspace** — monthly service reports, KPI scorecards, and client governance decks.
- **Jira Service Management / Zendesk** — SLA compliance tracking, ticket reporting, and customer satisfaction surveys.
- **Confluence / Notion** — service catalog, support contracts, and operational documentation.
- **Slack** — shared client communication channels for incident updates and operational notices.

**Role charters**

- [Service Delivery Manager charter](#/playbooks/capabilities-and-roles/role-charters) — operational SLA reporting, client service reviews, and ITIL process ownership.
- [Service Transition Lead charter](#/playbooks/capabilities-and-roles/role-charters) — operational readiness checklists, handover governance, and warranty support coordination.

**Learn more**

- [Managed Services overview](#/playbooks/capabilities-and-roles/managed-services) — ISO 20000 management system, offering, and service portfolio.
- [Service Management learning resources](#/playbooks/learning-and-community/learning-paths) — ITIL v4 foundation, service transition practices, and itSMF UK.

### When to use it

- When a proposal includes running or supporting a service.
- When Beta is planned, to build operational readiness.
- When a service goes live, or Made Tech takes on a live service.
- When planning an exit or a transition.

### When not to use it

- For the detail of running a live service or an exit. Use the Live and Exit chapters under Delivery by phase.

### Entry criteria

- [ ] The engagement models are agreed, including whether Made Tech is accountable for running the service
- [ ] A Tech Lead or Service Delivery Manager is named

### Standards this supports

- GDS Service Standard point 14 (operate a reliable service).
- Recognised service management practice, such as ITIL, and Made Tech's certified management systems where the contract relies on them.
- The service levels and exit terms in the contract.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Head of practice | Practice lead on the engagement | Practitioners | Delivery Manager | Account Lead | Client counterpart |
|---|---|---|---|---|---|---|
| Set practice standards, charters and learning for Managed Services | A/R | C | C | I | I | I |
| Shape the support and service model in a proposal | C | A/R | R | C | R | I |
| Join the team from Beta planning to build operational readiness | C | A/R | R | R | C | C |
| Run support, service levels and service reviews in Live | C | A/R | R | C | C | C |
| Plan and run transition and exit | C | A/R | R | R | C | C |
| Build the client's ability to run the service | C | A/R | R | R | I | C |

### How the disciplines work together

- In Alpha and Beta the Tech Lead is accountable for the support model and operational readiness, with Support Engineering and Service Delivery and Transition colleagues embedded from Beta planning onward.
- In Live, the Service Delivery Manager and Support Engineers lead, and keep product, design and research within reach.
- Support Engineers and the build team share one backlog, one set of runbooks and one view of monitoring.

### Capability building

- Have client operations colleagues shadow, and then share, support and on-call.
- Run incident drills and service reviews with client colleagues leading in turn.
- Leave runbooks good enough for a new person to follow.

## 3. Step-by-step execution and cadence

### Steps

1. At Proposal, involve Managed Services colleagues whenever the work includes running a service.
2. At Discovery, baseline how the current service is supported, using the practice runbooks in the Register.
3. When Beta is planned, embed Support Engineering and Service Delivery and Transition colleagues in the team.
4. Complete a practice engagement plan for each practice involved.
5. Build monitoring, runbooks, the incident process and service levels as part of each release.
6. Move support to the run team during public beta, before Live.
7. In Live, run the monthly service review and the quarterly health check.
8. At Exit, lead the operational handover and the service transition.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Practice planning | At Proposal, at Beta planning and at each phase boundary | 45 minutes | Practice lead, Tech Lead, Delivery Manager | Agree involvement and update the plans |
| Operational readiness review | Before each Beta gate | 60 minutes | Support Engineers, Tech Lead, Service Delivery Manager | Check the service can be run |
| Monthly service review | Monthly, in Live | 60 minutes | Service Delivery Manager, Service Owner | Review service levels, incidents and cost |
| Practice check-in | Monthly | 30 minutes | Each practitioner and their head of practice or a peer | Support and quality |

### Security, privacy and accessibility in the flow

- Managed Services own patching, access reviews and incident response in Live.
- Report a suspected personal data breach to the client's Data Protection Officer at once.
- Keep the support route for people who cannot use the digital service running and measured.

## 4. Key artefacts and templates

### Register entries for this capability

The Register tags every entry with a practice. Use the filterable list at the end of this chapter to see the entries for each practice in this capability.

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Practice engagement plan | All four | What will this practice do on this engagement, phase by phase? | `templates/capabilities/practice-engagement-plan.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| What each practice will do on this engagement | Who does what, and when? | Practice engagement plan |
| How the service is run | How do we operate and fix it? | Runbooks and the service review record |
| Operational risks | What could stop the service running? | RAID log |
| What each role is accountable for | Who owns what? | Role charters |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Thrown over the wall | Support meets the service on go-live day | Embed Managed Services colleagues from Beta planning |
| Support as a separate team | Recurring problems never reach the engineers | Share one backlog, and turn repeat support work into fixes |
| No one to run it | A build is proposed with no support model | Involve Managed Services at Proposal |
| Hero on call | One person carries the service | Share on-call, and keep runbooks current |
| Exit as an afterthought | Transition is planned in the last month | Plan exit from the contract's first day |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] Managed Services colleagues were involved at Proposal where the work includes running a service
- [ ] Support Engineering and Service Delivery and Transition colleagues are embedded from Beta planning
- [ ] A practice engagement plan exists for each practice involved
- [ ] Monitoring, runbooks, an incident process and service levels exist before Live
- [ ] The run team is supporting the service before the live gate
- [ ] Client operations colleagues are paired and sharing support

### Stage-gate decision

The head of practice confirms that the service can be supported before each Beta gate and before Live. The client Service Owner makes the go-live decision.

### What carries forward

- Practice engagement plans
- Runbooks, service level history and incident reviews
- The transition plan
