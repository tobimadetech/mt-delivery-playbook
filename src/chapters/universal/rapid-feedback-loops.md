# Rapid feedback loops

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

Rapid Feedback Loops are central to our mission of producing user-focused solutions and getting value into the hands of users early. By embedding rapid, iterative delivery into our approach, we continuously test our work and iterate based on real user feedback.

Essentially, this allows us to remain nimble and responsive; prioritising agility and fast feedback over strictly adhering to rigid frameworks.

## 1. Purpose and when to use it

### What this is for

This chapter helps a team shorten the time between doing something and learning whether it worked. Short loops are how a delivery stays honest about progress and value.

### What the legacy Playbook says

The text under the headings in this section is word for word from the legacy Playbook page.

#### Guide

Show working software weekly. Put real users in front of it as early as the phase allows. Keep the loop from feedback to change shorter than a sprint, and make what changed visible to the client.

### When to use it

- In every phase, from the first sprint.
- When a team has gone more than two weeks without showing work to users or the client.
- When feedback is arriving but nothing changes.

### When not to use it

- As a reason to skip planning. Short loops need a clear question for each loop.

### Entry criteria

- [ ] A team is in place, with a route to users and to the client lead

### Standards this supports

- GDS Service Standard points 7 (use agile ways of working) and 8 (iterate and improve frequently).

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Delivery Manager | Product Manager | Design and Research | Tech Lead and Engineers | Account Lead | Client Service Owner |
|---|---|---|---|---|---|---|
| Show working software or findings on a regular rhythm | R | A/R | R | R | I | C |
| Put work in front of real users as early as the phase allows | C | C | A/R | R | I | C |
| Turn feedback into a change within a sprint | R | A/R | R | R | I | C |
| Make what changed visible to the client | A/R | R | C | C | I | I |
| Keep the release pipeline fast enough to support short loops | I | C | I | A/R | I | I |

### How the disciplines work together

- Research, design and engineering share one loop: what is tested this sprint is what was built or prototyped this sprint.
- The Product Manager decides what changes as a result of feedback, and says so openly.

### Capability building

- Invite client colleagues to observe research and to present at show and tells.
- At exit, review the loops with the client and agree which they will keep.

## 3. Step-by-step execution and cadence

### Steps

1. List the team's feedback loops using the log below: who gives feedback, how often, and how long a change takes.
2. Show working software or findings every week or fortnight.
3. Put work in front of real users as early as the phase allows, and in every sprint after that.
4. After each loop, record what was heard and what will change.
5. At the next show and tell, start with what changed because of the last one.
6. Measure the time from feedback to change, and shorten the slowest loop first.

### In each phase

These lines are word for word from the legacy Playbook page. It has no line for Advisory.

| Phase | What this means |
|---|---|
| Proposal | Propose iterative sprint cadences, regular client playbacks, and prototype-led demonstrations in pitches. |
| Discovery | Conduct sprintly user playback sessions and rapid assumption-testing workshops. |
| Alpha | Build clickable prototypes weekly, test with 5–8 users, and iterate the design within 48 hours. |
| Beta | Continuous integration and deployment: release small increments to staging continuously and production sprintly. |
| Live | Monitor telemetry, error logs, and user feedback in real time to trigger rapid operational improvements. |
| Exit | Review feedback loops with the client and embed iterative practices into their enduring team culture. |

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Show and tell | Weekly or every two weeks | 30 to 45 minutes | Open invitation | Show work and hear feedback |
| User research | Every sprint | One to two days | Whole team observes | Test with real users |
| Loop review | At each retrospective | 10 minutes | Whole team | Check how long feedback takes to become change |

### Security, privacy and accessibility in the flow

- Short loops still need consent and safe data: use made-up data in anything shown widely.
- Include users with access needs in the loop, not in a separate round at the end.
- Automated security and accessibility checks in the pipeline are feedback loops too.

## 4. Key artefacts and templates

### Register entries the legacy page names

The legacy page names no specific Register entries. Use the filterable list at the end of this chapter to search the Register.

### Working templates in this chapter

These blank templates support the steps in part 3. They are held with the Playbook as Markdown, ready to copy.

| Template | Capability | The question it answers | Blank template |
|---|---|---|---|
| Feedback loop log | Delivery and PMO, Strategy and Design, Technology | How quickly do we learn, and what changes when we do? | `templates/universal/feedback-loop-log.md` |

### What to record where

| Output | The question it answers | Where it is recorded |
|---|---|---|
| What was heard and what changed | Did feedback lead to change? | Feedback loop log |
| Decisions not to act on feedback | Why did we not change this? | Decision log |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Feedback theatre | Show and tells happen, but the backlog never changes | Open each one with what changed since the last |
| The long loop | Users see the service once a quarter | Research every sprint |
| Slides instead of software | The team presents progress, not the thing itself | Show the working thing, however rough |
| Only good news | Failures are left out of the show and tell | Show what did not work and what was learned |
| Too slow to release | A change takes weeks to reach anyone | Invest in the pipeline until a small change takes hours |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] The team's feedback loops are listed, with an owner and a rhythm for each
- [ ] Work has been shown to the client in the last two weeks
- [ ] Work has been tested with real users in the last sprint, where the phase allows
- [ ] The log shows changes made as a result of feedback
- [ ] The time from feedback to change is known for each loop
- [ ] The client can see what changed and why

### Stage-gate decision

There is no gate. The Product Manager reviews the loops at each retrospective, and the team acts on the slowest.

### What carries forward

- The feedback loop log
- The loops the client has agreed to keep
