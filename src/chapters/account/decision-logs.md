# Decision logs

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

Recording decisions and why they were made.

## 1. Purpose and when to use it

### What this is for

This chapter helps a team record its important decisions and the reasons for them, so that the next person does not have to guess or reopen them.

### What the legacy Playbook says

The text under the headings in this section is word for word from the legacy Playbook page.

#### Guide

Log decisions at the moment they are made - in the meeting, not after it. Link the evidence rather than restating it, and record the options rejected as well as the one chosen.

### When to use it

- Whenever the team makes a decision that would be costly to reverse or hard to reconstruct.
- When a decision is made in a meeting, at the moment it is made.
- When someone asks "why did we do it this way?".

### When not to use it

- For every small choice. Log decisions that shape the service, the delivery or the contract.

### Entry criteria

- [ ] A place for the log that the team and the client can both reach

### Standards this supports

- GDS Service Standard point 11 (choose the right tools and technology), where panels expect to see the reasoning behind choices.
- Public bodies must be able to explain their decisions, so records matter.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Account Lead | Product Manager | Tech Lead | PMO | Commercial and Legal | Client Service Owner |
|---|---|---|---|---|---|---|---|
| Set up the decision log and keep it findable | A/R | I | R | R | I | I | C |
| Record delivery and product decisions when they are made | R | C | A/R | C | I | I | C |
| Record architecture and technology decisions | I | I | C | A/R | I | I | C |
| Record commercial decisions | R | A/R | I | I | C | C | C |
| Review open and superseded decisions | A/R | C | R | R | I | I | C |

### How the disciplines work together

- Whoever chairs the meeting makes sure the decision is logged before it ends.
- Architecture decision records live with the code. The decision log points to them.
- Design and research decisions are logged like technical ones.

### Capability building

- Keep the log in the client's tools, and ask client colleagues to record their own decisions in it.

## 3. Step-by-step execution and cadence

### Steps

1. Set up the log using the template below, somewhere the whole team and the client can find it.
2. Log a decision at the moment it is made, in the meeting, not afterwards.
3. Record the options that were rejected, as well as the one chosen.
4. Link to the evidence instead of restating it.
5. Name who decided, and who was consulted.
6. Keep architecture decision records in the repository, and list them in the log.
7. When a decision is replaced, mark the old one as superseded and link to the new one. Do not delete it.
8. Review the log at each phase boundary, and go through it with whoever takes over.

### In each phase

These lines are word for word from the legacy Playbook page. It has no line for Advisory.

| Phase | What this means |
|---|---|
| Proposal | Document core technical assumptions, framework selections, and delivery model choices made during bidding. |
| Discovery | Log initial Architectural Decision Records (ADRs) and product direction choices in the project repo. |
| Alpha | Record why particular prototype avenues were pursued or abandoned to prevent circular team debate. |
| Beta | Maintain an immutable log of production architecture, library choices, data schemas, and security trade-offs. |
| Live | Document operational configuration decisions, patch policies, and infrastructure upgrades. |
| Exit | Review the complete ADR and decision archive with the incoming civil service engineering team. |

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Log at the moment | Whenever a decision is made | 2 minutes | Whoever chairs | Record it before the meeting ends |
| Decision review | At each phase boundary | 30 minutes | Delivery Manager, Product Manager, Tech Lead | Check open and superseded decisions |

### Security, privacy and accessibility in the flow

- Record who accepted a security, privacy or accessibility risk, and why.
- Keep sensitive detail, such as a specific weakness, out of a widely shared log.

## 4. Key artefacts and templates

### Register entries the legacy page names

The legacy page names no specific Register entries. Use the filterable list at the end of this chapter to search the Register.

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Decision log | Delivery and PMO, Technology, Strategy and Design | What did we decide, why, and what did we rule out? | `templates/account/decision-log.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| Key decisions and their reasons | What did we decide, and why? | Decision log |
| Architecture and technology decisions | Why is it built this way? | Architecture decision records in the repository |
| Decisions that change the contract | Has this been agreed commercially? | Change control log |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Logged afterwards | Decisions are written up from memory weeks later | Log it in the meeting |
| The answer without the reasons | The log says what, not why | Record the options rejected |
| Restating the evidence | Entries are long essays | Link to the evidence |
| The lost log | Nobody new can find it | Keep it where the team works, and link it from the team charter |
| Deleting history | Old decisions are removed when they change | Mark them superseded |
| Circular debate | The team reopens the same question every month | Point to the log, and reopen only on new evidence |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] A decision log exists where the team and the client can find it
- [ ] Decisions are logged when they are made, with who decided
- [ ] Entries record the options rejected and link to evidence
- [ ] Architecture decision records are in the repository and listed in the log
- [ ] Superseded decisions are marked, not deleted
- [ ] The log was reviewed at the last phase boundary

### Stage-gate decision

Each entry records who decided. There is no gate: the test is whether someone new can understand why the service and the delivery are the way they are.

### What carries forward

- The decision log and the architecture decision records
- Decisions still waiting to be made
