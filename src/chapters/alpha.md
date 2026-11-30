# Alpha

> **Status:** Gold standard. Reconciled with the full CMS Register on 30 November 2026.

The Alpha phase is a short, time-boxed period where the Made Tech team tests the riskiest assumptions and hypotheses identified during Discovery. We use this phase to build low-cost prototypes to see what works and what does not work. This helps us prove with clear evidence that our chosen service direction is correct before committing budget to a full service build.

This chapter tells a multidisciplinary team how to run an alpha well in the UK public sector, from the first hypothesis to the decision about beta.

## 1. Purpose and when to use it

### What this is for

Alpha reduces the risk of building the thing wrong. By the end, the client should be able to make an evidence-based decision to proceed to beta, change direction or stop, and should know what beta will cost and involve.

A good alpha answers five questions:

- **Which approach meets user needs best?** More than one option is prototyped and tested with users.
- **Will the riskiest assumptions hold?** Each is turned into a hypothesis and tested.
- **Is it feasible?** Technology, data, policy and operations are explored far enough to know what is possible.
- **Can everyone use it?** Including people with access needs, and people who cannot or will not use a digital route.
- **What would beta take?** Scope, team, cost, rollout and how success will be measured.

Alpha does not produce a working service, production code or a full design of every screen. Prototypes are disposable. What the team keeps is the learning.

### Where it sits in the lifecycle

Alpha is phase 4 of the seven-phase lifecycle: Advisory, Proposal, Discovery, **Alpha**, Beta, Live, Exit. It takes the user needs and risky assumptions from Discovery, and turns them into a tested direction and a plan for Beta.

### When to use it

- Discovery has recommended proceeding, and there are open questions about how to meet the user needs.
- There is more than one plausible way to solve the problem.
- The proposed approach depends on assumptions about users, technology, data or policy that have not been tested.
- A service assessment is required before beta.

### When not to use it

- There is no evidenced problem or set of user needs yet. Run a discovery first.
- The solution is a well-understood change to an existing live service. Test it through the live service's own continuous improvement.
- The team is being asked to start building the real service. That is beta, and it needs beta's funding, team and governance.

### Entry criteria

- [ ] A discovery recommendation to proceed, agreed by the client Service Owner
- [ ] Evidenced user needs, and a prioritised list of the riskiest assumptions
- [ ] A named client Service Owner with time to take part and to present at assessment
- [ ] Funding and approval for alpha are confirmed
- [ ] The team is onboarded, including anyone who was not part of discovery
- [ ] A route to research participants is in place, including users with access needs
- [ ] Somewhere to build and share prototypes that the client's security policy allows
- [ ] Client counterparts are identified for pairing

If discovery was run by another team or supplier, spend the first week reviewing its evidence. Record any gaps as assumptions to test, not as facts.

### How long it takes

Plan for eight weeks, in four two-week sprints, and expect anything from six to twelve depending on how many risky assumptions there are. Agree the timebox at the start. Extend it only by a recorded decision with the Service Owner.

### Standards this supports

Alpha is usually the first point at which a service is formally assessed against the [GDS Service Standard](https://www.gov.uk/service-manual/service-standard). The panel looks at all 14 points. In alpha, the strongest evidence is expected on these:

- **1. Understand users and their needs**
- **2. Solve a whole problem for users**
- **3. Provide a joined up experience across all channels**
- **4. Make the service simple to use**
- **5. Make sure everyone can use the service**
- **6. Have a multidisciplinary team**
- **7. Use agile ways of working**
- **8. Iterate and improve frequently**

For the remaining points the panel expects a credible plan, backed by what the team has tried: security and privacy (9), success measures (10), technology choices (11), open source (12), open standards and common components (13) and reliability (14).

Alpha is also where the [Technology Code of Practice](https://www.gov.uk/guidance/the-technology-code-of-practice) starts to bite: be open and use open source, use open standards, use cloud first, make things secure, make privacy integral, and share, reuse and collaborate. The GDS guidance on [how the alpha phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-alpha-phase-works) is the reference point for this chapter.

Confirm in the first week whether an assessment is required and who runs it, and book it then. Panels need notice, and the date shapes the plan.

### Sector notes

- **Central government:** confirm the assessment route and the spend approval needed for beta, with dates.
- **Local government:** there may be no formal assessment. Run a peer review against the Service Standard anyway, and use the stage gate in this chapter.
- **Health:** involve the client's clinical safety and information governance leads in prototype testing plans, and check the NHS service standard requirements.
- **Defence:** agree early where prototypes can be hosted and tested, and what can be shown to whom.

## 2. Roles and responsibilities (DDaT RACI)

Alpha is a whole-team activity built around short loops of prototype, test and learn. Design, research and engineering work on the same hypotheses in the same sprint. A typical team is a Delivery Manager, a Product Manager, a User Researcher, a Service Designer, an Interaction Designer, a Content Designer, a Business Analyst and a Tech Lead with one or two engineers, with data skills brought in as needed.

Each Made Tech role is paired with a client counterpart wherever one exists. The client Service Owner owns the service, presents at assessment and makes the decision at the end.

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | User Researcher | Service Designer | Interaction and Content Design | Business Analyst | Tech Lead and Engineers | Data | Client Service Owner |
|---|---|---|---|---|---|---|---|---|---|
| Prioritise the riskiest assumptions and write hypotheses | C | A/R | R | C | C | C | C | C | C |
| Mobilise the team: tools, environments, ways of working, assessment booking | A/R | C | I | I | I | I | C | I | C |
| Design and build prototypes | I | C | C | R | A/R | C | R | I | I |
| Test prototypes with users every sprint, including users with access needs | C | C | A/R | R | R | I | C | I | I |
| Design the end-to-end service, including offline and assisted digital routes | I | C | C | A/R | R | R | C | C | C |
| Test business rules, process changes and policy constraints | I | C | I | C | C | A/R | C | C | C |
| Run technical spikes and record architecture decisions | I | C | I | I | I | C | A/R | C | I |
| Explore data needs, data sharing and the performance framework | I | R | I | I | I | C | C | A/R | C |
| Model threats and agree the security approach | C | C | I | I | I | I | A/R | C | C |
| Complete the DPIA | R | C | C | I | I | C | R | R | A |
| Agree the accessibility approach and test plan | I | C | R | C | A/R | I | R | I | I |
| Outline the support and operating model for beta | R | C | I | C | I | C | A/R | I | C |
| Run RAID, governance, spend approvals and reporting | A/R | C | I | I | I | C | C | I | C |
| Plan beta: scope, team, cost and rollout | R | A/R | C | C | C | C | R | C | C |
| Prepare for the alpha assessment | R | R | R | R | R | R | R | R | A |
| Decide to proceed, change direction or stop | I | R | I | I | I | I | I | I | A |
| Build client capability and plan the handover | A/R | R | R | R | R | R | R | R | C |

Three roles sit outside the table but must be involved: the client's **Data Protection Officer** and **security lead** are consulted on the DPIA and the security approach, and the Made Tech **account or engagement lead** is kept informed of RAID, commercial position and the recommendation.

The Register holds no Managed Services entries for Alpha. The support and operating model still needs an owner in alpha, so the Tech Lead is accountable for it here, and should bring in a Support Engineering or Service Delivery and Transition colleague before the beta plan is agreed.

### What each capability does in Alpha

These lines are word for word from the Capabilities and Roles pages of the Register workbook.

| Practice | Capability | In Alpha |
|---|---|---|
| Delivery Management | Delivery and PMO | Run fast iterative cycles, test hypotheses through prototypes, track burn rate, and prepare for assessment. |
| PMO | Delivery and PMO | Track budget burn rates, monitor contract milestones, and assure scope against Statement of Work (SoW). |
| Software Engineering | Technology | Build throwaway and evolutionary prototypes, test architectural hypotheses, and evaluate tech options. |
| Cloud Engineering | Technology | Spin up lightweight, disposable cloud environments to support rapid prototyping and automated deployment. |
| Technical Architecture | Technology | Design target architecture, build architectural proof-of-concepts, and document Architecture Decision Records (ADRs). |
| Data and AI | Technology | Prototype data pipelines, evaluate LLM prompts and embeddings, and validate machine learning hypotheses. |
| Cyber Practice | Technology | Embed security into prototype architectures, identify sensitive data paths, and review authentication models. |
| Business Analysis | Strategy and Design | Define to-be service journeys, draft user stories with Given-When-Then acceptance criteria, and model data requirements. |
| Business Change | Strategy and Design | Prototype change interventions, test training approaches with champion groups, and build change roadmaps. |
| Strategy | Strategy and Design | Develop HM Treasury 5-case business cases, test operating model prototypes, and model cost-benefit scenarios. |
| Service Design | Strategy and Design | Co-design future-state service concepts, prototype non-digital interactions, and test end-to-end flows. |
| Product Management | Strategy and Design | Prioritize prototype hypotheses, test value propositions with citizens, and prepare business case evidence. |
| Interaction Design | Strategy and Design | Build interactive prototypes using the GOV.UK Prototype Kit to test multiple design hypotheses in usability sessions. |
| User Research | Strategy and Design | Run weekly usability testing sessions on interactive prototypes with representative and digitally excluded users. |
| Content Design | Strategy and Design | Write and iterate microcopy, error messages, and form guidance within clickable prototype journeys. |
| Support Engineering | Managed Services | Provide operational feedback on prototype maintainability, logging standards, and observability requirements. |
| Service Delivery and Transition | Managed Services | Define operational acceptance criteria (OAC) and support requirements for future production release. |

### How the disciplines work together

- **Product Manager and User Researcher** own the hypothesis log together. Nothing is prototyped that does not test a recorded hypothesis.
- **Designers and engineers** choose the cheapest prototype that will answer the question: paper, a clickable design, or code in the GOV.UK Prototype Kit or the client's equivalent.
- **Tech Lead and Service Designer** test feasibility and desirability side by side. A technical spike with no user need behind it, or a design that cannot be built, is waste.
- **Business Analyst and Content Designer** check that proposed changes to rules, wording and process are allowed by policy and legislation before they are tested.
- **Everyone** observes research in every sprint and takes part in synthesis.

### Capability building

- Agree a pairing plan at kick-off, and review it at each retrospective.
- Client colleagues build or change a prototype themselves, and co-facilitate research, before the end of alpha.
- The client Service Owner and client team members present at the assessment. Made Tech supports. It does not front the panel alone.
- Leave the prototype, the hypothesis log and the research library in the client's tools, with a short guide to running the prototype.

## 3. Step-by-step execution and cadence

The plan below assumes eight weeks in four two-week sprints. The four stages stay the same for a shorter or longer alpha. The Alpha Runbook is the process guide for the whole phase. Each practice also has its own Alpha runbook, listed in part 4.

### Before day one: mobilise

1. Check every entry criterion and record any gap in the RAID log with an owner.
2. Brief anyone new on the discovery findings. Use the research itself, not only the summary.
3. Set up prototyping tools, a place to host prototypes, and a code repository, in line with the client's security policy.
4. Start research recruitment for the first two sprints, including participants with access needs.
5. Confirm whether an assessment is required, who runs it, and book the date.

### Week 1: frame

1. Run the kick-off, using the Alpha kick-off outline.
2. Turn the riskiest assumptions into hypotheses in the Alpha hypothesis and experiment log. Score each for risk and confidence, and test first the ones with high risk and low confidence.
3. For each hypothesis, agree the experiment and what result would change the team's mind, before any prototype is built.
4. Agree what alpha will not explore, and record it.
5. Agree the Alpha RACI matrix and the pairing plan.
6. Update the RAID log carried over from discovery.
7. Begin threat modelling and the DPIA with the client's security lead and Data Protection Officer.

### Weeks 2 to 6: prototype, test and learn

Each sprint runs the same loop.

1. **Choose.** Pick the hypotheses for the sprint from the log.
2. **Prototype.** Build the cheapest thing that will test them. Prototype more than one approach to the riskiest parts of the journey.
3. **Test.** Research with users in every sprint, including people with access needs and people who need assisted digital support.
4. **Spike.** Run technical spikes on feasibility questions: integrations, data access, performance, hosting, identity and common components. Record the result of each.
5. **Learn.** Synthesise as a team, record the outcome against the hypothesis, and decide: keep, change, drop or test again.
6. **Show.** Share the work at a show and tell, including what did not work.

Alongside the loop:

1. Design the end-to-end service, including the offline steps, back-office work and the assisted digital route.
2. Record architecture decisions as they are made, with the options considered and the reasons.
3. Draft the performance framework: the measures of success, their baselines and where the data will come from.
4. Hold a mock assessment around week 5, so there is time to act on what it finds.

### Week 7: converge

1. Agree the direction to take into beta, and record why other options were dropped.
2. Define beta scope as thin slices of user value, with the first release small enough to reach real users early.
3. Plan the private beta: who is invited, how many, and how it grows.
4. Outline the support and operating model for beta with the people who will run it.
5. Estimate the beta team, duration and cost, and confirm procurement and onboarding lead times.
6. Complete the DPIA and the security approach, or agree a named owner and date for what remains.

### Week 8: assess and recommend

1. Write the alpha report in the Alpha Template. The Alpha Example shows the expected standard. Each Technology practice records its own outcomes in its Alpha template: Software Engineering, Technical Architecture, Cyber Practice and Cloud Engineering.
2. Complete the Alpha stage-gate readiness checklist.
3. Attend the alpha assessment, with the client Service Owner leading.
4. Run the final show and tell, open to anyone with an interest.
5. Hold the decision meeting with the Service Owner: proceed to beta, change direction or stop.
6. Hand over: prototypes, the hypothesis log, research data and the report are stored in the client's workspace, and prototype code is archived and marked as not for production.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Stand-up | Daily | 15 minutes | Whole team, including client colleagues | Share progress, plans and blockers |
| Sprint planning | Every two weeks | 60 minutes | Whole team | Choose the hypotheses to test and agree the experiments |
| User research | Every sprint | One to two days | User Researcher leads, whole team observes | Test prototypes with users |
| Research synthesis | After each research round | 60 to 90 minutes | Whole team | Record outcomes against hypotheses and decide what changes |
| Design and technical review | Weekly | 45 minutes | Designers, engineers, Business Analyst | Keep design and feasibility aligned |
| Service Owner check-in | Weekly | 30 minutes | Product Manager, Delivery Manager, Service Owner | Test emerging direction, unblock decisions, avoid surprises |
| RAID review | Weekly | 30 minutes | Delivery Manager, Product Manager, client lead | Keep the log honest and agree escalations |
| Show and tell | Every two weeks | 30 to 45 minutes | Open invitation | Show what was tested and learned, including failures |
| Retrospective | Every two weeks | 60 minutes | Whole team | Improve how the team works |
| Weekly note | Weekly | Written | Delivery Manager to stakeholders | A short written update: what we learned, what is next, what we need |

Governance is carried by this cadence. The weekly note, the RAID review and the show and tell replace a separate steering pack unless the contract requires one.

### Security, privacy and accessibility in the flow

- **Prototype data:** never use real personal data in a prototype. Use realistic made-up data, and password-protect any prototype that is hosted online.
- **Security:** model threats against the proposed service during the sprints, and agree the security approach and assurance route for beta with the client's security lead, in line with NCSC guidance and the government's Secure by Design approach.
- **Data protection:** complete the DPIA for the proposed service during alpha, and review the consent and data handling for research whenever the method changes.
- **Accessibility:** build prototypes from accessible design system components, test with people who use assistive technology, and agree the plan for meeting WCAG 2.2 AA in beta, including an audit.
- **Assisted digital:** design and test the route for people who cannot use the digital service. It is part of the service, not an exception to it.
- **Throwaway code:** keep prototype code in a separate repository from anything intended for production, and say so in its README.

## 4. Key artefacts and templates

Produce the smallest set of artefacts that lets the client make the decision and pass the assessment. Each one exists to answer a question, not to fill a document library.

Every artefact is tagged with one of the four capability pillars, and with a practice inside that pillar, so the list can be filtered: Delivery and PMO, Technology, Strategy and Design, and Managed Services.

### Runbooks

| Runbook | Capability and practice | What it covers | Format |
|---|---|---|---|
| Alpha Runbook | Delivery and PMO: Delivery Management | Best practice playbook for running alpha phases, prototyping potential solutions, user testing, and proving concepts. | PDF |

### Templates

| Template | Capability and practice | What it is for | Format |
|---|---|---|---|
| Alpha Template | Delivery and PMO: Delivery Management | Standardised template for documenting alpha phase findings, prototype evaluation, and readiness for beta. | PDF |
| Software Engineering Alpha Template | Technology: Software Engineering | Standardised template for documenting alpha phase software build progress, proof-of-concept outcomes, and release notes. | PDF |
| Cloud Engineering Alpha Template | Technology: Cloud Engineering | Standardised template for defining alpha cloud infrastructure requirements, sandbox environment configurations, and deployment logs. | PDF |
| Technical Architecture Alpha Template | Technology: Technical Architecture | Standardised template for defining alpha phase solution designs, component architectures, and technical spike evaluations. | PDF |
| Cyber Practice Alpha Template | Technology: Cyber Practice | Standardised template for tracking alpha phase cybersecurity reviews, security guardrails, and compliance checkpoints. | PDF |

### Worked examples

| Worked example | Capability and practice | What it shows | Format |
|---|---|---|---|
| Alpha Example | Delivery and PMO: Delivery Management | Exemplar alpha summary deliverable outlining prototype iterations, user testing outcomes, and architectural decisions. | PDF |
| MoJ Electronic Monitoring Data Service live feed plan **[Internal WIP Exemplar — verify client approval before external sharing]** | Technology: Data and AI | Internal MoJ EMDS page titled Live Feed. It presents a rough proposed architecture for retrieving live-feed data from two suppliers and explicitly marks the section as work in progress with more details to follow. | Page content |

### Register entries by practice

The Register holds 48 entries for Alpha: 14 runbooks, 8 templates and 21 worked examples, and 5 of other types, such as guides, references and recordings. The tables above list the 8 this chapter's steps use. Every entry is in the filterable list at the end of this chapter, with its exact capability and practice tags. An entry can carry more than one type or practice tag, so the rows below can add up to more than the total.

| Practice | Capability | Runbooks | Templates | Worked examples | Other types |
|---|---|---|---|---|---|
| Delivery Management | Delivery and PMO | 1 | 1 | 1 | 0 |
| PMO | Delivery and PMO | 0 | 0 | 0 | 0 |
| Software Engineering | Technology | 1 | 1 | 1 | 0 |
| Cloud Engineering | Technology | 1 | 1 | 1 | 0 |
| Technical Architecture | Technology | 1 | 1 | 1 | 0 |
| Data and AI | Technology | 3 | 3 | 4 | 3 |
| Cyber Practice | Technology | 1 | 1 | 1 | 0 |
| Business Analysis | Strategy and Design | 1 | 0 | 2 | 0 |
| Business Change | Strategy and Design | 0 | 0 | 0 | 0 |
| Strategy | Strategy and Design | 0 | 0 | 0 | 0 |
| Service Design | Strategy and Design | 1 | 0 | 2 | 0 |
| Product Management | Strategy and Design | 1 | 0 | 2 | 1 |
| Interaction Design | Strategy and Design | 1 | 0 | 2 | 0 |
| User Research | Strategy and Design | 1 | 0 | 2 | 0 |
| Content Design | Strategy and Design | 1 | 0 | 2 | 1 |
| Support Engineering | Managed Services | 0 | 0 | 0 | 0 |
| Service Delivery and Transition | Managed Services | 0 | 0 | 0 | 0 |

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Alpha RACI matrix | Delivery and PMO | Who does what, and who decides? | `templates/alpha/alpha-raci.md` |
| Alpha kick-off outline | Delivery and PMO, Strategy and Design, Technology | How do we turn discovery findings into a plan of experiments? | `templates/alpha/alpha-kickoff-outline.md` |
| Alpha hypothesis and experiment log | Strategy and Design, Technology | What are we testing, how, and what did we learn? | `templates/alpha/alpha-hypothesis-log.md` |
| RAID log | Delivery and PMO | What could stop us, and who owns it? | `templates/shared/raid-log.md` |
| Alpha stage-gate readiness checklist | All four | Are we ready for the assessment and the decision? | `templates/alpha/alpha-readiness-checklist.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Hypotheses, experiments and outcomes | What did we test, and what did we learn? | Alpha hypothesis and experiment log |
| Prototype iterations and user testing outcomes | What did users show us, and how did the design change? | Alpha Template |
| Technical spikes and proof-of-concept outcomes | Is it feasible, and what did we prove? | Software Engineering Alpha Template |
| Solution design, architecture decisions and spike evaluations | What did we choose, and what did we rule out? | Technical Architecture Alpha Template, with decision records in the repository |
| Security reviews, guardrails and compliance checkpoints | Is the proposed service secure by design? | Cyber Practice Alpha Template |
| Sandbox environments and infrastructure requirements | What will it run on, and what did the sandbox show? | Cloud Engineering Alpha Template |
| Performance framework | How will we know the service is working? | Alpha Template |
| Readiness for beta | What will beta take, and are we ready? | Alpha Template and the Alpha stage-gate readiness checklist |
| Risks, assumptions, issues and dependencies | What could stop us, and who owns it? | RAID log |

### Working in the open

Keep prototypes, the hypothesis log and research findings visible throughout, in the client's own tools. Show prototypes that failed as well as those that worked: the assessment panel and the client both need to see how the team reached its direction.

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Building beta early | The team writes production code, sets up live infrastructure or polishes every screen | Keep to disposable prototypes and spikes. If the client needs the real build to start, agree that alpha is over and hold the stage gate |
| Keeping the prototype | "It works, so let's harden it and go live" | Mark prototype code as throwaway from day one, keep it in a separate repository, and plan beta as a fresh build |
| One idea, validated | Only the preferred solution is prototyped, and testing is used to confirm it | Prototype at least two approaches to the riskiest parts, and record why each was kept or dropped |
| Prototyping everything | The whole journey is mocked up at the same depth, and the hard questions are left untested | Start from the hypothesis log. Spend the effort where risk is high and confidence is low |
| Hypotheses nobody can fail | "We believe users will like the new service" | Write what result would change the team's mind before the test runs |
| Happy path only | Testing covers confident digital users on a desktop, with no errors and no edge cases | Test with people with access needs, on mobile, with the assisted digital route, and with things going wrong |
| Demos instead of research | Stakeholders review the prototype and give opinions, and that is counted as testing | Keep show and tells for sharing. Evidence comes from research with real users |
| Design and technology in separate streams | Designers prototype while engineers evaluate platforms, and the two meet in week 7 | Plan spikes and prototypes against the same hypotheses in the same sprint |
| Assessment as a cram | Evidence is assembled in the last week, and the panel date was booked late | Book in week 1, gather evidence against the Service Standard every sprint, and run a mock assessment around week 5 |
| Made Tech fronts the panel | The supplier presents and the client Service Owner observes | The Service Owner leads, with client team members presenting their own areas |
| Governance arrives late | The DPIA, security approach, beta spend approval and procurement are raised in the last fortnight | Start the DPIA and threat modelling in week 1, and put approval and procurement dates in the plan |
| Nobody owns running it | Support, service levels and operating costs are left for beta to work out | Outline the support and operating model in alpha with the people who will run the service |
| Sunk cost | Evidence says the approach does not work, but the alpha proceeds to beta anyway | Make change direction and stop real options at the decision meeting. An alpha that prevents the wrong build has succeeded |
| Alpha without end | More sprints are added because there is always another thing to test | Carry remaining unknowns into beta as recorded risks and hypotheses, and make the decision |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

Alpha is done when the client can decide with confidence whether and how to build the service, not when the timebox runs out. Use the Alpha stage-gate readiness checklist to record the evidence for each line.

**Evidence from testing**

- [ ] The riskiest assumptions from discovery were tested, and each result is recorded
- [ ] More than one approach was prototyped, and we can explain why the others were dropped
- [ ] Prototypes were tested with users in every sprint
- [ ] Testing included people with access needs and people with low digital confidence
- [ ] What we still do not know is recorded as a risk or a hypothesis for beta

**The service**

- [ ] The proposed service is described end to end, including offline steps and back-office work
- [ ] The assisted digital support route is designed and has been tested with users who need it
- [ ] The design uses established design system patterns, and departures from them are explained
- [ ] Changes to policy, process or staff roles are identified and owned

**Technology, data and operations**

- [ ] Technical spikes answered the feasibility questions, and the results are recorded
- [ ] Architecture decisions are recorded with the options considered and the reasons
- [ ] Reuse of existing platforms, components and open standards was considered before building
- [ ] Data needs, data sharing and the source of performance data are understood
- [ ] The outline support and operating model for beta is agreed with the people who will run it
- [ ] Prototype code is clearly marked as throwaway, and nothing from it is planned for production

**Security, privacy and accessibility**

- [ ] Threats are modelled, and the security approach is agreed with the client's security lead
- [ ] The DPIA is complete, or has a named owner and date, and the Data Protection Officer has reviewed it
- [ ] The accessibility approach is agreed: WCAG 2.2 AA, testing with assistive technology, and an audit planned for beta
- [ ] Research data is stored, retained or deleted in line with the consent given

**Plan for beta**

- [ ] Success measures are defined, with baselines and a plan to collect the data
- [ ] Beta scope and the first release are defined as thin slices of user value
- [ ] The private beta approach is planned: who is invited, how many, and how it grows
- [ ] Beta team shape, duration and cost are estimated
- [ ] Spend approval and business case steps are known, with dates and owners
- [ ] Procurement and onboarding lead times for beta are known

**Assessment and handover**

- [ ] The alpha assessment is booked, or the Service Owner has confirmed in writing that none is required
- [ ] Evidence is gathered against each point of the Service Standard
- [ ] The RAID log is current and every open item has an owner
- [ ] Findings have been shared openly through show and tells and a written alpha report
- [ ] Client colleagues can explain the findings and present at the assessment

### Stage-gate decision

There are two gates, and both matter. The **alpha assessment** tests the service against the Service Standard and results in met or not met, with recommendations. The **decision meeting** is where the client Service Owner decides what happens next, on the evidence in the alpha report, the assessment result and the readiness checklist. There are three legitimate outcomes:

- **Proceed to beta:** the direction is evidenced, feasible and affordable, and the plan for beta is credible.
- **Change direction:** the evidence supports a different approach, a narrower scope or more alpha on specific hypotheses. Agree a short, specific extension that names the questions to answer.
- **Stop:** no approach tested meets user needs within the constraints, or the service is not worth building. Record why, and share what was learned so others can reuse it.

A not met result at assessment is not a failure of the team. Act on the recommendations, agree the reassessment route with the Service Owner, and do not start beta build while a not met result stands.

Record the decision, who made it and any conditions in the decision log.

### What carries forward

- The chosen direction, and the reasons other options were dropped
- Open hypotheses and risks for beta to test
- The end-to-end service design, including the assisted digital route
- Architecture decisions, spike results and the security approach
- The DPIA, the accessibility plan and the performance framework
- The beta scope, private beta plan, team shape and cost
- The RAID log, the decision log, the assessment report and its recommendations
- The pairing plan and the capability goals for client colleagues
