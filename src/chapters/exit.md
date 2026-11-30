# Exit

> **Status:** Gold standard. Reconciled with the full CMS Register on 30 November 2026.

The Exit phase is the final stage where a digital service is safely shut down, replaced, or completely handed over to a new long-term operational team. The Made Tech team uses this phase to manage a clean, responsible transition at the end of a service lifecycle. The main goal is to migrate users securely, archive critical data responsibly, and make sure no loose ends or unexpected infrastructure costs remain.

This chapter tells a multidisciplinary team how to exit well in the UK public sector, from the decision to leave to the signed handover.

## 1. Purpose and when to use it

### What this is for

Exit protects users, the client and Made Tech at the point where responsibility changes hands or ends. By the end, nothing should depend on a person, an account or a contract that is about to disappear.

There are three routes, and an exit can combine them:

- **Hand over:** the service continues, run by the client's own team or another supplier.
- **Replace:** users and data move to a successor service, and the old one is switched off.
- **Retire:** the service is no longer needed, and is shut down.

Every route also closes Made Tech's engagement: people roll off, access is removed, the contract is closed and lessons are captured. The same steps apply, in proportion, when Made Tech leaves at the end of a discovery or an alpha.

A good exit answers five questions:

- **What happens to users?** They know what is changing, and nobody is left without a route to what they need.
- **Who holds the knowledge?** The receiving team can run, change and fix the service without calling us.
- **Who holds the keys?** Every account, credential, licence, domain and contract has a new owner or is closed.
- **What happens to the data?** It is migrated, archived or deleted lawfully, and the decision is recorded.
- **Is anything still running or still owed?** No infrastructure is left billing, and no contractual obligation is left open.

### Where it sits in the lifecycle

Exit is phase 7 of the seven-phase lifecycle: Advisory, Proposal, Discovery, Alpha, Beta, Live, **Exit**. It usually follows Live, but it can follow any phase where Made Tech's involvement ends. Planning for exit starts in the proposal, where the contract's exit terms are agreed.

### When to use it

- A contract is ending, and the service is moving to the client's team or another supplier.
- The annual service review has decided that the service will be replaced or retired.
- Made Tech's part in an engagement is ending, at any phase.
- The client has given notice, or Made Tech has.

### When not to use it

- People on the team are changing, but Made Tech's responsibility is not. That is a handover within the team.
- The service is changing significantly but continuing. That is a new discovery alongside live.
- The decision to exit has not been made. Help the client make it at a service review first.

### Entry criteria

- [ ] The decision to exit is recorded, with the route, the end date and who made it
- [ ] The receiving team or successor service is named, or the client has confirmed there is none
- [ ] The contract's exit terms, notice periods and obligations have been read by the Delivery Manager and the Account Lead
- [ ] A named client owner for the exit, with authority to accept the handover
- [ ] The current team is still in place, including the people who hold the most knowledge
- [ ] An inventory of assets, accounts and data exists, or time is planned to create one

If the receiving team is not yet named, start anyway with what does not depend on them: the inventory, the documentation and the data decisions. Record the gap as a risk, with a date by which it must be resolved.

### How long it takes

Plan for eight weeks, and expect anything from four to twelve depending on the size of the service and the route. Use the exit period in the contract if it is longer. Retiring a service can take longer still where data must be retained or users need long notice. Leaving at the end of a discovery or an alpha should take no more than the final week or two.

### Standards this supports

- The [GDS Service Standard](https://www.gov.uk/service-manual/service-standard) still applies to a service that continues, and the receiving team must be able to go on meeting it. Point 14, operate a reliable service, is most at risk during a handover.
- The GDS guidance on [retiring your service](https://www.gov.uk/service-manual/agile-delivery/retiring-your-service) is the reference point when a service is shut down.
- The [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice): open standards, open source and good documentation are what make a service possible to hand over.
- Data protection law governs what happens to personal data. Public bodies also have duties to keep public records. Both are the client's decisions, made with their Data Protection Officer and records manager.

Staff may have a legal right to transfer with a service when a supplier changes. Ask the Account Lead to check with commercial, legal and people colleagues at the start, before anything is said to the team.

### Sector notes

- **Central government:** for a retired service, agree redirects and archiving of public content with the client's GOV.UK publishing team, and check public records duties.
- **Local government:** the receiving team may be one or two people. Plan the handover around their time, and leave documentation they can use alone.
- **Health:** clinical safety documentation and the hazard log must transfer to a named clinical safety officer in the receiving organisation.
- **Defence:** equipment, accounts and clearance sponsorship must be returned or closed through the client's security process, with a record.

## 2. Roles and responsibilities (DDaT RACI)

An exit is run by the team that knows the service, working alongside the team that will receive it. The receiving team should be involved from the first week, not presented with a finished handover at the end.

The columns below differ from the build phases. The Account Lead carries the contract and the commercial close. Support and Service Delivery colleagues carry the operational handover. The client Service Owner accepts the handover.

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | Research and Design | Business Analyst | Tech Lead and Engineers | Data | Support and Service Delivery | Account Lead | Client Service Owner |
|---|---|---|---|---|---|---|---|---|---|
| Agree the exit route, scope, dates and acceptance criteria | R | R | I | C | C | C | C | C | A |
| Plan and run the exit: plan, RAID, governance and reporting | A/R | C | I | C | C | I | R | C | C |
| Check contractual exit obligations and staff transfer questions | R | I | I | I | I | I | C | A/R | C |
| Build the handover inventory: assets, accounts, contracts and data | A/R | C | R | R | R | R | R | C | C |
| Tell users, staff and stakeholders what is changing | C | A/R | R | R | I | I | R | C | C |
| Transfer knowledge to the receiving team | A/R | R | R | R | R | R | R | I | C |
| Hand over code, pipelines, environments and technical documentation | C | I | I | I | A/R | R | R | I | C |
| Transfer or revoke access, credentials, licences and domains | C | I | I | I | A/R | R | R | I | C |
| Migrate, archive or delete data, and record the decision | R | C | I | C | R | R | I | I | A |
| Hand over or close support: open incidents, problems and service desk | C | C | I | I | R | I | A/R | I | C |
| Hand over research, design assets, the roadmap and the backlog | I | A/R | R | R | I | I | I | I | C |
| Update or withdraw public content, redirects, statements and notices | I | R | A/R | C | R | I | I | I | C |
| Decommission infrastructure and stop every cost | C | I | I | I | A/R | R | R | I | C |
| Return or destroy client information and equipment, and offboard people | A/R | R | R | R | R | R | R | I | C |
| Close the contract: acceptance, final invoice and commercial close | R | I | I | I | I | I | C | A/R | C |
| Run lessons learned and capture reusable material | A/R | R | R | R | R | R | R | C | C |
| Accept the handover and sign it off | R | C | I | I | C | I | C | C | A |

Three roles sit outside the table but must be involved: the client's **Data Protection Officer** and **records manager** are consulted on every data decision, and the client's **security lead** is consulted on access removal and the return of equipment. The **receiving team's lead** takes part in planning from the first week and is responsible, with the Delivery Manager, for the knowledge transfer plan.

### What each capability does in Exit

These lines are word for word from the Capabilities and Roles pages of the Register workbook.

| Practice | Capability | In Exit |
|---|---|---|
| Delivery Management | Delivery and PMO | Hand over delivery ownership, project documentation, and residual risk logs to the client team. |
| PMO | Delivery and PMO | Complete contract financial reconciliation, archive compliance records, and manage commercial closeout. |
| Software Engineering | Technology | Hand over codebases, documentation, automated test suites, and repository ownership to client engineering teams. |
| Cloud Engineering | Technology | Transfer infrastructure as code repos, KMS keys, cloud account permissions, and runbooks to the client. |
| Technical Architecture | Technology | Produce comprehensive architecture documentation, data flow diagrams, and handover architecture governance. |
| Data and AI | Technology | Hand over data dictionaries, pipeline code, pipeline runbooks, and automated quality monitoring to client teams. |
| Cyber Practice | Technology | Review credential rotations, hand over security logs and documentation, and deliver security sign-off reports. |
| Business Analysis | Strategy and Design | Hand over business process documentation, requirements catalogs, and operational training guides to the client team. |
| Business Change | Strategy and Design | Transition change governance and ongoing continuous improvement processes to internal change leads. |
| Strategy | Strategy and Design | Synthesize lessons learned and produce strategic handover recommendations for senior leadership. |
| Service Design | Strategy and Design | Hand over service blueprints, operating models, and journey maps to client service owners. |
| Product Management | Strategy and Design | Transition product ownership, vision artifacts, roadmap backlogs, and metrics dashboards to client product owners. |
| Interaction Design | Strategy and Design | Hand over Figma component libraries, prototype codebases, and design documentation to client designers. |
| User Research | Strategy and Design | Transfer research repository, consent archives, participant recruitment playbooks, and research findings to client researchers. |
| Content Design | Strategy and Design | Hand over style guides, content models, vocabulary lists, and content governance workflows to client editors. |
| Support Engineering | Managed Services | Transition live service support runbooks, monitoring dashboards, and escalation procedures to client in-house operations. |
| Service Delivery and Transition | Managed Services | Lead smooth handover of service management responsibilities and documentation back to the client or incoming supplier. |

### How the disciplines work together

- **Delivery Manager and Account Lead** work as a pair. The Delivery Manager runs the exit. The Account Lead makes sure the contract is honoured and closed.
- **The Tech Lead, data and support colleagues** build one inventory together, so no account, environment or dataset is missed between them.
- **Product, research and design colleagues** hand over the reasons as well as the artefacts: why the service is the way it is, what was tried, and what users still struggle with.
- **The Business Analyst** makes sure staff processes and guidance around the service change at the same time as the service does.
- **Everyone** pairs with a named person in the receiving team, and stays until that person has done the work themselves.

### Capability building

- Agree at the planning session who in the receiving team pairs with whom, and what each must be able to do alone by the end.
- Use shadowing in both directions: the receiving team watches first, then does the work while the current team watches.
- Have the receiving team run a release, an incident drill and a service review before the handover is signed.
- Test the documentation by asking someone new to follow it without help.
- Agree a short, bounded period of support after the handover, with a clear end.

## 3. Step-by-step execution and cadence

The plan below assumes eight weeks. Scale the middle stage for a shorter or longer exit. The Exit Runbook is the process guide for the whole phase. Each practice also has its own Exit runbook, listed in part 4.

### Before day one: confirm

1. Check every entry criterion and record any gap in the RAID log with an owner.
2. Read the contract's exit terms, and list every obligation with a date.
3. Ask the Account Lead to check whether staff transfer regulations apply.
4. Agree the roll-off order, so the people who hold the most knowledge do not leave first.
5. Tell the team. People work best on an exit when they know their own position.

### Weeks 1 to 2: plan

1. Run the planning session with the client and the receiving team, using the Exit planning session outline.
2. Write the exit plan. For a managed service, use the Exit Plan Template.
3. Agree acceptance criteria with the client Service Owner: what must be true for the handover to be signed.
4. Start the Handover inventory: every repository, environment, account, credential, licence, domain, contract and dataset.
5. Agree the Exit RACI matrix, and update the RAID log.
6. Agree the communication plan for users, staff and stakeholders.
7. Decide, with the client's Data Protection Officer and records manager, what happens to each dataset.

### Weeks 3 to 6: transfer

1. Run knowledge transfer sessions, record them, and store the recordings with the documentation.
2. Bring documentation up to date, and have the receiving team test it.
3. Shadow in both directions: the receiving team watches, then leads releases, support and incident response.
4. Hand over code, pipelines and environments, following the Support Engineering Exit Runbook, and record it in the Software Engineering Exit Template.
5. Hand over data pipelines and data documentation, using the Data Engineering handover document template.
6. Hand over research, design files, the roadmap and the backlog, with the reasoning behind them.
7. Hand over the operational service, following the Service Delivery and Transition Exit Runbook: open incidents, known problems, service levels and supplier contacts.
8. Where the service is being replaced or retired, tell users early, migrate them in steps, and check nobody is left behind.
9. Transfer ownership of accounts, licences, domains and third-party contracts.

### Week 7: close down

1. Migrate, archive or delete data as decided, and keep evidence that it was done.
2. Where the service is being retired, switch it off in steps, put redirects in place, and withdraw or update public content.
3. Decommission infrastructure, and confirm that every cost has stopped.
4. Remove Made Tech's access: accounts, credentials, repository rights and building passes. Rotate any shared secrets.
5. Return or destroy client information and equipment, and get a record.
6. Transfer or close every open item in the RAID log.

### Week 8: sign off and learn

1. Complete the Exit stage-gate readiness checklist.
2. Walk through the Handover inventory with the client and the receiving team, line by line.
3. Hold the sign-off meeting, and record acceptance in the Exit Template, or the Service Delivery and Transition Exit Template for a managed service.
4. Close the contract: final deliverables, final invoice and any remaining obligations.
5. Run a lessons learned session with the client, and a separate one inside Made Tech.
6. Write the exit report. The Exit Example shows the expected standard.
7. Capture reusable material and a case study, with the client's approval.
8. Agree the end date of any post-handover support, and hold to it.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Stand-up | Daily | 15 minutes | Current and receiving teams | Share progress, plans and blockers |
| Exit planning | Weekly | 45 minutes | Delivery Manager, receiving team lead, Tech Lead, support lead | Review the plan and the inventory, and agree the week's transfers |
| Knowledge transfer session | Several each week in weeks 3 to 6 | 60 to 90 minutes | Subject owner and receiving team | Transfer one topic, recorded |
| Service Owner check-in | Weekly | 30 minutes | Delivery Manager, Product Manager, Service Owner | Track acceptance criteria, unblock decisions, avoid surprises |
| RAID review | Weekly | 30 minutes | Delivery Manager, Account Lead, client lead | Keep the log honest, and transfer or close each item |
| Show and tell | Every two weeks | 30 minutes | Open invitation | Show what has transferred and what is left |
| Readiness review | Once, in week 7 | 60 minutes | Both teams, Service Owner | Check the acceptance criteria before sign-off |
| Sign-off meeting | Once, in week 8 | 60 minutes | Service Owner, Delivery Manager, Account Lead, receiving team lead | Accept the handover |
| Lessons learned | Once, in week 8 | 60 to 90 minutes | Whole team, then Made Tech only | Capture what to keep and what to change |
| Weekly note | Weekly | Written | Delivery Manager to stakeholders | What has transferred, what is next, what we need |

Governance is carried by this cadence. The readiness review and the sign-off meeting are the two controls. The service keeps running throughout, so the live cadence of monitoring, releases and service reviews continues until the handover is signed.

### Security, privacy and accessibility in the flow

- **Access removal:** remove every Made Tech account and permission by the end date, and rotate any credential a departing person has seen. Record what was removed, and when.
- **No shared keys left behind:** replace shared accounts and personal accounts used for service functions with ones owned by the receiving team.
- **Data decisions:** every dataset is migrated, archived or deleted on a decision by the client, in line with retention rules and data protection law. Keep evidence of deletion.
- **Client information:** return or securely destroy client documents, research recordings and equipment held by Made Tech people, including on laptops and in personal workspaces.
- **Domains and redirects:** do not let a service domain lapse. An abandoned government domain can be re-registered and misused. Transfer it or keep it redirected.
- **Users:** tell users what is changing in plain English, through channels they use, with support for people who cannot use a digital route.
- **Statements:** update or withdraw the accessibility statement and privacy notice, so they describe what now exists and who is responsible.

## 4. Key artefacts and templates

A signed handover and a complete inventory are the main artefacts of an exit. Everything else exists so that the receiving team can work without us.

Every artefact is tagged with one of the four capability pillars, and with a practice inside that pillar, so the list can be filtered: Delivery and PMO, Technology, Strategy and Design, and Managed Services.

### Runbooks

| Runbook | Capability and practice | What it covers | Format |
|---|---|---|---|
| Exit Runbook | Delivery and PMO: Delivery Management | Comprehensive guidelines for project decommissioning, knowledge transfer, contract closure, and service handover. | PDF |
| Support Engineering Exit Runbook | Managed Services: Support Engineering | Comprehensive procedures for technical offboarding, code and credential handovers, knowledge transfer, and support engineering decommission. | PDF |
| Service Delivery and Transition Exit Runbook | Managed Services: Service Delivery and Transition | Governance framework for managing service contract transitions, stakeholder offboarding, service handover, and commercial closeout. | PDF |

### Templates

| Template | Capability and practice | What it is for | Format |
|---|---|---|---|
| Exit Template | Delivery and PMO: Delivery Management | Standard template for structured project closeout, asset offboarding checklist, and formal handover sign-off. | PDF |
| Software Engineering Exit Template | Technology: Software Engineering | Standardised template for structuring software engineering handover documents, codebase handover checklists, and exit sign-offs. | PDF |
| Data Engineering handover document template | Technology: Data and AI | Reusable data-engineering handover template. It prompts for business context, prerequisites and setup, team roles and communication, resource and architecture signposting, technical stack, deployment and support, data standards, security, known issues, operations and closing notes. It emphasises self-service setup and assumes a first-time engineer will use it. | Google Doc |
| Exit Plan Template | Managed Services: Service Delivery and Transition | Reusable exit-plan template for planning an orderly transfer or closure of a managed service. It is linked from the Managed Services handbook to support service operations, governance, or transition work. | Google Doc |
| Service Delivery and Transition Exit Template | Managed Services: Service Delivery and Transition | Standardised template for documenting service transition exit criteria, operational handoff checklists, and final handover sign-off. | PDF |

### Worked examples

| Worked example | Capability and practice | What it shows | Format |
|---|---|---|---|
| Exit Example | Delivery and PMO: Delivery Management | Sample project offboarding and exit report illustrating handover documentation, archived assets, and lessons learned. | PDF |
| Service Delivery and Transition Exit Runbook | Managed Services: Service Delivery and Transition | Governance framework for managing service contract transitions, stakeholder offboarding, service handover, and commercial closeout. | PDF |

### Register entries by practice

The Register holds 52 entries for Exit: 17 runbooks, 12 templates and 24 worked examples, and 1 of other types, such as guides, references and recordings. The tables above list the 9 this chapter's steps use. Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.

| Practice | Capability | Runbooks | Templates | Worked examples | Other types |
|---|---|---|---|---|---|
| Delivery Management | Delivery and PMO | 1 | 1 | 1 | 0 |
| PMO | Delivery and PMO | 0 | 0 | 0 | 0 |
| Software Engineering | Technology | 1 | 1 | 1 | 0 |
| Cloud Engineering | Technology | 1 | 1 | 1 | 0 |
| Technical Architecture | Technology | 1 | 1 | 1 | 0 |
| Data and AI | Technology | 3 | 4 | 3 | 1 |
| Cyber Practice | Technology | 1 | 1 | 1 | 0 |
| Business Analysis | Strategy and Design | 1 | 0 | 2 | 0 |
| Business Change | Strategy and Design | 0 | 0 | 0 | 0 |
| Strategy | Strategy and Design | 0 | 0 | 0 | 0 |
| Service Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Product Management | Strategy and Design | 1 | 0 | 2 | 0 |
| Interaction Design | Strategy and Design | 1 | 0 | 2 | 0 |
| User Research | Strategy and Design | 2 | 0 | 2 | 0 |
| Content Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Support Engineering | Managed Services | 1 | 1 | 2 | 0 |
| Service Delivery and Transition | Managed Services | 1 | 3 | 3 | 0 |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Exit RACI matrix | Delivery and PMO, Managed Services | Who does what, and who accepts? | `templates/exit/exit-raci.md` |
| Exit planning session outline | Delivery and PMO, Managed Services, Technology | What is the route, and who receives what? | `templates/exit/exit-kickoff-outline.md` |
| Handover inventory | Technology, Managed Services, Delivery and PMO | What exists, who holds it, and what happens to it? | `templates/exit/exit-handover-inventory.md` |
| RAID log | Delivery and PMO | What could stop us, and who owns it? | `templates/shared/raid-log.md` |
| Exit stage-gate readiness checklist | All four | Is the handover ready to sign? | `templates/exit/exit-readiness-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| The exit plan | What is the route, and when does each thing happen? | Exit Plan Template for a managed service, or the Exit Template |
| Assets, accounts, contracts and data | What exists, who holds it, and what happens to it? | Handover inventory |
| Software handover and codebase checklist | Can the receiving team build, release and change the service? | Software Engineering Exit Template |
| Data engineering handover | Can a new engineer run the data pipelines alone? | Data Engineering handover document template |
| Service transition exit criteria and operational handoff | Is the operational service ready to change hands? | Service Delivery and Transition Exit Template |
| Project closeout and handover sign-off | Has the client accepted the handover? | Exit Template |
| Who needs to be told, and how | Who is affected by the exit? | The Client Stakeholder Register and Client Communication Plan in the Templates and examples library |
| Risks, assumptions, issues and dependencies | What could stop us, and who now owns it? | RAID log |
| Readiness for sign-off | Is the handover ready to sign? | Exit stage-gate readiness checklist |

### Working in the open

Share the exit plan and the inventory with the receiving team from the first week, even when the receiving team is another supplier. A professional handover to a competitor is part of the service the client paid for.

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Exit in the last week | Handover is a meeting and a folder of links on the final Friday | Start as soon as the decision is made, and plan eight weeks |
| The document dump | Hundreds of pages are handed over, untested, and the receiving team cannot run a release | Shadow in both directions, and have the receiving team do the work before sign-off |
| Knowledge walks out first | The people who know the most roll off at the start, because they are needed elsewhere | Agree the roll-off order before the exit begins, and keep key people to the end |
| Keys left behind | Made Tech people still have production access months later, or the service depends on someone's personal account | Inventory every account, remove access by the end date, and rotate shared credentials |
| Still billing | Environments, licences and subscriptions keep running after the service has gone | List every cost in the inventory, and confirm each one has stopped or transferred |
| Forgotten data | Data is left where it was, kept for ever, or deleted without a decision | Decide each dataset with the client's Data Protection Officer and records manager, and keep evidence |
| Silent switch-off | Users find a dead link, and staff find out from users | Tell users and staff early, migrate in steps, and put redirects in place |
| The lapsed domain | A service domain expires and is registered by someone else | Transfer the domain or keep it redirected, with a named owner |
| No acceptance criteria | The handover is disputed because nobody agreed what done meant | Agree acceptance criteria in the first fortnight, and sign off against them |
| The receiving team arrives late | The new team is named in the final fortnight | Escalate the gap as a risk from day one, and start with what does not depend on them |
| Grudging handover | The outgoing supplier shares the minimum with the incoming one | Treat the handover as a deliverable, and cooperate fully whoever receives it |
| Unread contract | Exit obligations, notice periods or staff transfer duties are discovered too late | Read the exit terms before planning, and involve the Account Lead from the start |
| Open risks left open | Known risks and problems are not passed on, and resurface for the new team | Transfer or close every RAID item, with the new owner named |
| Support without end | Made Tech keeps answering questions informally for months | Agree a bounded support period after handover, with a clear end date |
| No lessons | The team disperses and nothing is captured | Hold lessons learned before people leave, and store what is reusable |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

Exit is done when the client has accepted the handover and nothing depends on Made Tech, not when the contract end date arrives. Use the Exit stage-gate readiness checklist to record the evidence for each line.

**Users and the service**

- [ ] Users, staff and stakeholders were told what is changing, in time to act
- [ ] Where the service continues, it stayed within its service levels throughout the exit
- [ ] Where the service is replaced or retired, users were migrated or redirected, and nobody was left without a route
- [ ] Public content, redirects, the accessibility statement and the privacy notice are updated or withdrawn

**Knowledge**

- [ ] Documentation is current, and someone new has followed it without help
- [ ] The receiving team has run a release, an incident drill and a service review themselves
- [ ] Research, design assets, the roadmap and the backlog were handed over with the reasoning behind them
- [ ] Knowledge transfer sessions are recorded and stored with the documentation

**Assets and access**

- [ ] The handover inventory is complete, and every line has a new owner or is closed
- [ ] Code, pipelines, environments and technical documentation are in the receiving team's control
- [ ] Accounts, licences, domains and third-party contracts are transferred or closed
- [ ] All Made Tech access is removed, and shared credentials are rotated
- [ ] Infrastructure that is no longer needed is decommissioned, and every cost has stopped or transferred

**Data and information**

- [ ] Every dataset was migrated, archived or deleted on a recorded decision by the client
- [ ] Evidence of migration, archiving and deletion is held by the client
- [ ] Client information and equipment held by Made Tech were returned or securely destroyed, with a record

**Operations**

- [ ] Open incidents, known problems and supplier contacts were handed over
- [ ] Every open item in the RAID log is transferred to a named owner or closed
- [ ] Any support after handover has an agreed scope and end date

**Contract and learning**

- [ ] Contractual exit obligations are met, and staff transfer questions are resolved
- [ ] The client Service Owner has signed off the handover against the acceptance criteria
- [ ] The final deliverables are accepted, and the commercial close is complete
- [ ] Lessons learned were captured with the client and inside Made Tech
- [ ] Reusable material and a case study are stored, with the client's approval recorded

### Stage-gate decision

The client Service Owner makes the decision at the sign-off meeting, on the evidence of the handover inventory, the acceptance criteria and the readiness checklist. There are three legitimate outcomes:

- **Accept the handover:** the acceptance criteria are met, and responsibility transfers on the agreed date.
- **Accept with conditions:** specific gaps remain. Agree what they are, who closes them and by when, and record them. Use this sparingly, and never for access or data.
- **Extend the exit:** the receiving team cannot yet run the service safely. Agree a short, specific extension that names what must be true, and the commercial terms for it.

Do not remove the current team's ability to support the service until the handover is accepted. Record the decision, who made it and any conditions in the decision log.

### What carries forward

- To the receiving team: the service, its code, documentation, runbooks, backlog and open risks
- To the client: the signed handover, the inventory, and evidence of data and access decisions
- To Made Tech: lessons learned, reusable material and an approved case study
- To the next engagement: what this exit taught us to agree at the proposal stage
