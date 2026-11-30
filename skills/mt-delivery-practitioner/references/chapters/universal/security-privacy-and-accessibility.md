# Security, privacy and accessibility by design

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

Security, privacy and accessibility are part of the work in every phase. This chapter sets out what a team does about each of them from the first week, so that none arrives as a surprise at the end of a phase.

## 1. Purpose and when to use it

### What this is for

This chapter gives a team one baseline for security, privacy and accessibility that applies on every engagement, whatever the phase. It brings together what the phase chapters ask for, so a team can check it in one place.

### When to use it

- At the start of every engagement, to set the baseline.
- At each phase boundary, to check it.
- When the service, its data or its users change significantly.

### When not to use it

- As a replacement for the client's own assurance processes. This baseline feeds them.
- For specialist advice. Bring in the Cyber Practice, the client's security team or an accessibility specialist.

### Entry criteria

- [ ] The client's security lead and Data Protection Officer are known
- [ ] The team knows what data the service will handle, at least in outline

### Standards this supports

- NCSC guidance, including its secure design principles, and the government's Secure by Design approach.
- UK GDPR and the Data Protection Act 2018, including the duty to carry out a DPIA for high-risk processing.
- WCAG 2.2 AA and the public sector accessibility regulations.
- GDS Service Standard points 5 (make sure everyone can use the service) and 9 (create a secure service which protects users' privacy).
- The Technology Code of Practice: make things accessible and inclusive, make things secure, make privacy integral.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | Design and Research | Tech Lead and Engineers | Account Lead | Client Service Owner |
|---|---|---|---|---|---|---|
| Agree the baseline and who owns each risk | A/R | C | C | R | C | C |
| Model threats and keep the model current | I | C | I | A/R | I | C |
| Run security checks in the pipeline and fix findings | I | I | I | A/R | I | I |
| Complete and maintain the DPIA | R | C | C | R | I | A |
| Design and build to WCAG 2.2 AA, and test with assistive technology | I | C | A/R | R | I | I |
| Research with people with access needs | I | C | A/R | C | I | I |
| Accept or escalate residual risk | R | C | I | R | C | A |

### How the disciplines work together

- Designers and engineers share accessibility: designers choose accessible patterns, engineers build and test them.
- The Tech Lead owns security in the build. The client owns the risk, and decides what is acceptable.
- The Delivery Manager makes sure the three subjects are in planning every sprint, not on a separate list.

### Capability building

- Pair with the client's security and data protection colleagues, so the team learns their process and they learn ours.
- Teach client colleagues to run basic accessibility checks themselves.
- Leave the baseline checklist with the client as a living document.

## 3. Step-by-step execution and cadence

### Steps

1. In week 1, meet the client's security lead and Data Protection Officer, and agree the assurance route.
2. Complete the baseline checklist below, and record gaps in the RAID log.
3. Add security, privacy and accessibility to the definition of done for every piece of work.
4. Discovery: screen for a DPIA, triage security risks, and recruit research participants with access needs.
5. Alpha: model threats, complete the DPIA, use no real personal data in prototypes, and agree the accessibility approach.
6. Beta: run security checks in the pipeline, commission penetration testing and an accessibility audit, and publish the privacy notice and accessibility statement.
7. Live: patch every sprint, review access quarterly, and re-test security and accessibility at least annually.
8. Exit: remove access, rotate credentials, and migrate, archive or delete data on a recorded decision.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Baseline check | At the start, and at each phase boundary | 60 minutes | Delivery Manager, Tech Lead, designer, client security and data protection leads | Complete or update the checklist |
| Sprint check | Every sprint, in planning and review | 10 minutes | Whole team | Confirm the definition of done covers all three |
| Access review | Quarterly | 30 minutes | Tech Lead, Delivery Manager | Remove access that is no longer needed |

### Security, privacy and accessibility in the flow

- This whole chapter is the flow. The rule is simple: if a piece of work is not secure, private and accessible, it is not done.

## 4. Key artefacts and templates

### Register entries the legacy page names

This chapter has no legacy page, so there are no Register entries to list. Use the filterable list at the end of this chapter to search the Register.

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Security, privacy and accessibility baseline checklist | Technology, Strategy and Design, Delivery and PMO | Are security, privacy and accessibility built into our day-to-day work? | `templates/universal/security-privacy-accessibility-baseline.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| The baseline and its gaps | Are all three built in? | Security, privacy and accessibility baseline checklist |
| Privacy risks | What could go wrong with personal data? | The client's DPIA |
| Security and accessibility risks | What is open, and who owns it? | RAID log |
| Accepted residual risk | Who accepted it, and why? | Decision log |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| The end-of-phase gate | Security review, DPIA and accessibility audit all arrive in the last fortnight | Start all three in week 1, and check every sprint |
| Someone else's job | The team assumes the client's security team will find the problems | Own the build. The client owns the risk decision |
| Accessibility by overlay | A plugin is added to "fix" accessibility | Build with accessible components and test with real assistive technology |
| Real data for realism | Production data is copied into a prototype | Use made-up data that looks real |
| Risk accepted by silence | A known weakness goes live because nobody decided | Ask the client's risk owner for a recorded decision |
| Access that never ends | Leavers keep their accounts | Remove access on the day, and review quarterly |
| Testing only with experts | Accessibility is checked by tools and specialists, never by disabled users | Include people with access needs in research every round |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] The client's security lead and Data Protection Officer have been met, and the assurance route is agreed
- [ ] The baseline checklist is complete for the current phase
- [ ] Every gap is in the RAID log with an owner
- [ ] Security, privacy and accessibility are in the definition of done
- [ ] A threat model and DPIA screening exist, and are current
- [ ] Research in this phase included people with access needs
- [ ] No real personal data is used outside production
- [ ] Residual risk has been accepted by the client's risk owner, in writing

### Stage-gate decision

The client's risk owner decides what residual risk is acceptable. The Delivery Manager and Tech Lead confirm the baseline at each phase boundary, and it forms part of each phase's stage gate.

### What carries forward

- The baseline checklist and its open gaps
- The threat model, the DPIA and any audit or test reports
- Recorded risk decisions
