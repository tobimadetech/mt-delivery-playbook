# Change control

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

Changing scope, time or cost formally.

## 1. Purpose and when to use it

### What this is for

This chapter helps a team turn a change to scope, time or cost into a clear decision with a record. Change is normal in agile delivery. Unrecorded change is what causes disputes.

### What the legacy Playbook says

The text under the headings in this section is word for word from the legacy Playbook page.

#### Guide

Name the change, cost it honestly, and take it to the person the accountability model says can decide. Record the decision and the contract change notice (CCN) in the log. This page owns CCNs; [Contractual commitments](#/playbooks/account-and-delivery-management/contractual-commitments) owns the SOW they amend.

### When to use it

- When the team is asked to do something the statement of work does not say.
- When a re-plan affects scope, dates, team size or cost.
- When the engagement model changes.
- When a client dependency fails and it affects what can be delivered.

### When not to use it

- For reprioritising the backlog within agreed scope. That is the Product Manager's decision.

### Entry criteria

- [ ] A signed statement of work to change
- [ ] The change mechanism in the contract is known
- [ ] The person who can decide, under the accountability model, is known

### Standards this supports

- The change procedure in the contract and framework.
- Statement of work and change note assurance, before a change control note goes to the client.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Account Lead | Product Manager | Tech Lead | PMO | Commercial and Legal | Client Service Owner |
|---|---|---|---|---|---|---|---|
| Spot and name the change | A/R | R | R | R | I | I | R |
| Assess the effect on scope, dates and cost | A/R | C | R | R | C | C | I |
| Draft the change control note | R | A/R | C | C | C | R | I |
| Run assurance on the change control note | R | A/R | I | C | R | R | I |
| Decide | I | R | I | I | I | C | A |
| Record the decision and update the plan, tracker and register | A/R | I | R | I | R | I | I |

### How the disciplines work together

- Anyone can spot a change. The Delivery Manager makes sure it is named and assessed.
- The Account Lead owns the change control note and the commercial conversation.
- The Product Manager and Tech Lead assess the effect on outcomes and feasibility.

### Capability building

- Explain the change process to the client lead at kick-off, so the first change is not a surprise.

## 3. Step-by-step execution and cadence

### Steps

1. Name the change in one sentence, and log it in the change control log below, however small.
2. Decide whether it is within the statement of work. If it is, it is a backlog decision, not a change.
3. Assess the effect on scope, dates, team and cost, with options.
4. Cost it honestly, including the effect on work already planned.
5. Take it to the person the accountability model says can decide.
6. If the contract changes, draft a change control note and run assurance before it goes to the client.
7. Do not start the changed work until the decision is recorded. If the client asks the team to start at risk, record who agreed.
8. Once decided, update the delivery plan, the burndown tracker and the commitments register.
9. At exit, reconcile approved change notes against what was delivered and billed.

### In each phase

These lines are word for word from the legacy Playbook page. It has no line for Advisory.

| Phase | What this means |
|---|---|
| Proposal | Agree change management mechanisms and baseline commercial rates in the contract and SOW. |
| Discovery | Identify scope boundary adjustments early as user needs are clarified; record informal variations. |
| Alpha | Track changes driven by prototype learning; assess whether pivot items require a formal Change Control Note (CCN). |
| Beta | Formalise all scope, team size, budget, or timeline modifications through signed client CCNs. |
| Live | Manage operational change requests and infrastructure scaling variations through agreed change windows. |
| Exit | Reconcile all approved CCNs against delivered deliverables and final billing before engagement closeout. |

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Change review | Weekly, in the account sync | 10 minutes | Delivery Manager, Account Lead | Review open changes |
| Change decision | When needed | 30 minutes | Account Lead, client decision maker | Decide on a change |
| Reconciliation | At each phase boundary and at exit | 30 minutes | Delivery Manager, PMO | Match change notes to delivery and billing |

### Security, privacy and accessibility in the flow

- Check whether a change alters the data the service handles, its users or its security risk, and update the DPIA and threat model if so.
- Never use a change to remove research, accessibility or security work without the client's risk owner recording the decision.

## 4. Key artefacts and templates

### Register entries the legacy page names

The legacy page names no specific Register entries. Use the filterable list at the end of this chapter to search the Register.

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Change control log | Delivery and PMO | What has changed, who agreed it, and what did it cost? | `templates/account/change-control-log.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Every change and its decision | What changed, and who agreed? | Change control log |
| The contract change itself | What does the contract now say? | The change control note |
| Assurance of the change note | Can we deliver what it says? | SOW and CCN assurance checklist |
| Why the change was made | What did we decide? | Decision log |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| The favour | A small extra is done without recording it | Log every change, even at no cost |
| Change by email | Scope moves through a thread nobody can find later | Use the log and a change note |
| Starting first | Work begins before the change is agreed | Record the decision first, or record who agreed to start at risk |
| The wrong decider | A change is agreed by someone without authority | Check the accountability model |
| Optimistic costing | The change is priced low to get it through | Cost it honestly, including what it displaces |
| Change as conflict | Raising a change feels like an accusation | Explain the process at kick-off, and use it often |
| Unreconciled changes | Approved changes do not match what was billed | Reconcile at each phase boundary |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] Every change to scope, dates or cost is in the log
- [ ] Each change has a recorded decision by someone with authority
- [ ] Contract changes have a signed change control note that passed assurance
- [ ] No changed work started without a recorded decision or a recorded agreement to start at risk
- [ ] The delivery plan, burndown tracker and commitments register reflect approved changes
- [ ] Change notes were reconciled against delivery and billing at the last phase boundary

### Stage-gate decision

The person the accountability model names decides each change, usually the client sponsor with the Account Lead. The decision is recorded before the work starts.

### What carries forward

- The change control log
- Signed change control notes
- The current contract value and end date
