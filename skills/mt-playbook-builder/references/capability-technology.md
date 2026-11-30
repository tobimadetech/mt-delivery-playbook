# Technology

> **Status:** Gold standard. Approved on 30 November 2026. Legacy text is word for word from the CMS Register workbook.

Technology is one of Made Tech's four capability groups. It holds five practices: Software Engineering, Cloud Engineering, Technical Architecture, Data and AI, and Cyber Practice. Together they make sure a service is feasible, secure, well built and able to be run.

## 1. Purpose and when to use it

### What this is for

This chapter shows what each Technology practice does on an engagement, how the practices work with each other and with the rest of the team, and how to bring the right ones in at the right time.

### What the legacy Playbook says

The text under each practice below is word for word from that practice's tab in the legacy Playbook. The tabs have no line for Advisory.

#### Software Engineering

**What we do**

We build accessible, secure, and maintainable software that meets user needs. We apply modern engineering practices such as continuous integration, test-driven development, and pair programming to deliver high-quality digital public services.

**Also known as**

engineering, software development, full stack development, frontend, backend, dev

**In each phase**

- **Proposal:** Assess technical feasibility, estimate architecture options, and review client legacy technology stacks.
- **Discovery:** Run technical discovery spikes, evaluate existing APIs, and assess feasibility of integration points.
- **Alpha:** Build throwaway and evolutionary prototypes, test architectural hypotheses, and evaluate tech options.
- **Beta:** Build production-grade, accessible software meeting WCAG 2.2 AA, automate CI/CD pipelines, and implement automated tests.
- **Live:** Monitor error budgets, optimize application performance, resolve defects, and maintain zero-downtime deployments.
- **Exit:** Hand over codebases, documentation, automated test suites, and repository ownership to client engineering teams.

**How we work**

- Test-Driven Development (TDD) — writing automated tests before implementation to guarantee code correctness.
- Pair programming — pairing to share context, improve design quality, and eliminate knowledge silos.
- Continuous delivery — automated test and deployment pipelines releasing small increments frequently.
- Accessible by default — building semantic, accessible HTML, CSS, and JavaScript from day one.

**Tools**

- **TypeScript / Node.js / Python / Go** — primary programming languages for web services and APIs.
- **Docker / Kubernetes** — containerization and modern workload orchestration.
- **GitHub / GitHub Actions** — version control, peer pull-request reviews, and automated CI/CD workflows.
- **Jest / Cypress / Playwright** — comprehensive unit, integration, and end-to-end testing frameworks.

**Role charters**

- [Software Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — clean code, automated testing, continuous integration, and delivery hygiene.
- [Senior / Lead Software Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — technical mentoring, architecture alignment, and code quality standards.

**Learn more**

- [Software engineering learning path](#/playbooks/learning-and-community/learning-paths) — engineering community curriculum and coding standards.
- [Engineering Community of Practice](#/playbooks/learning-and-community/communities-of-practice) — fortnightly community meetups, tech talks, and open source showcases.

#### Cloud Engineering

**What we do**

We design, automate, and operate secure cloud infrastructure platforms on AWS, Azure, and Google Cloud. We enable product teams to deploy frequently and safely through automated pipelines, container platforms, and Infrastructure as Code.

**Also known as**

platform engineering, DevOps, infrastructure, cloud platform, site reliability engineering, SRE, cloud operations

**In each phase**

- **Proposal:** Design target cloud architectures, evaluate cloud provider costs, and assess landing zone requirements.
- **Discovery:** Audit existing cloud accounts, network topologies, security baselines, and deployment bottlenecks.
- **Alpha:** Spin up lightweight, disposable cloud environments to support rapid prototyping and automated deployment.
- **Beta:** Provision production-ready landing zones, implement automated Terraform modules, and configure observability.
- **Live:** Manage infrastructure reliability, optimize cloud spending (FinOps), and conduct disaster recovery drills.
- **Exit:** Transfer infrastructure as code repos, KMS keys, cloud account permissions, and runbooks to the client.

**How we work**

- Infrastructure as Code (IaC) — every resource defined in code, peer-reviewed, and stored in version control.
- GitOps deployment — infrastructure state reconciled continuously against git repository declarations.
- Zero-trust security — least-privilege IAM roles, encrypted transit and storage, and automated vulnerability scanning.
- Observability first — centralized metrics, structured logs, and distributed tracing enabled before traffic arrives.

**Tools**

- **Terraform / OpenTofu** — declarative infrastructure provisioning and state management.
- **AWS / Microsoft Azure / Google Cloud Platform** — hyperscale public cloud hosting environments.
- **Kubernetes / Helm** — container orchestration, service meshes, and deployment packaging.
- **Prometheus / Grafana / Datadog** — real-time monitoring, metrics collection, and alerting.

**Role charters**

- [Cloud Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — infrastructure as code, cloud security baselines, and deployment pipelines.
- [Principal Cloud Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — multi-account cloud architecture, FinOps governance, and reliability engineering.

**Learn more**

- [AWS cheat sheets and certifications](#/playbooks/learning-and-community/learning-paths) — cloud practitioner to solutions architect learning resources.
- [Cloud Community of Practice](#/playbooks/learning-and-community/communities-of-practice) — infrastructure design patterns and platform engineering discussions.

#### Technical Architecture

**What we do**

We shape the technical direction of a service and keep it coherent as it grows. We evaluate technology options, define system boundaries, guide architectural decisions, and ensure solutions adhere to the UK Government Technology Code of Practice.

**Also known as**

architecture, solution architecture, technical architecture, system architecture, tech lead, enterprise architecture

**In each phase**

- **Proposal:** Define solution architecture options, evaluate legacy constraints, and estimate technical effort.
- **Discovery:** Map current-state system architecture, identify technical debt, and assess integration dependencies.
- **Alpha:** Design target architecture, build architectural proof-of-concepts, and document Architecture Decision Records (ADRs).
- **Beta:** Oversee system decomposition, review technical security and data flows, and ensure Service Standard compliance.
- **Live:** Guide technical roadmap, monitor architectural drift, evaluate new technologies, and plan legacy deprecations.
- **Exit:** Produce comprehensive architecture documentation, data flow diagrams, and handover architecture governance.

**How we work**

- Evolutionary architecture — designing systems that can adapt easily to changing user needs and technology landscapes.
- Architecture Decision Records (ADRs) — recording context, options considered, and consequences for every significant decision.
- Pragmatic decoupling — preferring simple, loosely-coupled microservices and event-driven patterns over complex monoliths.
- Open standards — building on open source, open data formats, and standard REST/GraphQL interfaces.

**Tools**

- **Structurizr / C4 Model** — hierarchical software architecture modeling and visualization.
- **Lucidchart / Miro** — system context diagrams, integration flows, and infrastructure blueprints.
- **GitHub ADR tools** — version-controlled markdown repositories for architectural decisions.
- **AWS / Azure Architecture Centers** — well-architected framework reference patterns.

**Role charters**

- [Technical Architect charter](#/playbooks/capabilities-and-roles/role-charters) — system decomposition, technology appraisal, ADR governance, and GDS compliance.
- [Lead Technical Architect charter](#/playbooks/capabilities-and-roles/role-charters) — enterprise architecture coherence, legacy migration strategy, and technical governance.

**Learn more**

- [Architecture learning paths](#/playbooks/learning-and-community/learning-paths) — four curated learning paths hosted in the Architecture Handbook.
- [Architecture Community of Practice](#/playbooks/learning-and-community/communities-of-practice) — weekly architecture reviews, design critiques, and ADR clinics.

#### Data and AI

**What we do**

We design, build, and optimize modern data platforms, analytics pipelines, and artificial intelligence capabilities. We help public sector organizations unlock the value of their data, modernize legacy data stores, and deploy ethical AI systems safely.

**Also known as**

data engineering, data science, artificial intelligence, machine learning, data architecture, analytics, BI

**In each phase**

- **Proposal:** Define data strategy, evaluate data maturity, assess data governance, and outline ethical AI approaches.
- **Discovery:** Audit data assets, evaluate data quality, assess regulatory compliance (GDPR/DPA), and map data flows.
- **Alpha:** Prototype data pipelines, evaluate LLM prompts and embeddings, and validate machine learning hypotheses.
- **Beta:** Build production data pipelines using dbt, establish automated data validation, and deploy scalable lakehouses.
- **Live:** Monitor data drift, track model accuracy, optimize query performance, and ensure ongoing data pipeline reliability.
- **Exit:** Hand over data dictionaries, pipeline code, pipeline runbooks, and automated quality monitoring to client teams.

**How we work**

- DataOps and agile data engineering — automated testing, continuous integration, and version control for data models.
- dbt for modular SQL transformations — self-documenting, tested analytics pipelines.
- Automated data validation — validating schema and data quality constraints before pipeline stages execute.
- Ethical AI by design — strict adherence to the UK Government Data Ethics Framework and algorithmic impact assessments.

**Tools**

- **Python / PySpark / SQL** — foundational data processing and analytics languages.
- **dbt (data build tool)** — modular transformation and data modeling framework.
- **Databricks / Snowflake / BigQuery / AWS Redshift** — cloud data warehousing and lakehouses.
- **Vertex AI / Gemini / OpenAI** — approved generative AI and machine learning platforms.

**Role charters**

- [Data Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — robust pipeline architecture, schema management, and automated testing.
- [AI / ML Engineer charter](#/playbooks/capabilities-and-roles/role-charters) — ethical AI model deployment, prompt engineering governance, and LLM observability.

**Learn more**

- [Data and AI learning path](#/playbooks/learning-and-community/learning-paths) — Databricks Academy, AWS certifications, and agentic AI courses.
- [Data Community of Practice](#/playbooks/learning-and-community/communities-of-practice) — monthly CoP meetups, recorded presentations, and Trello boards.

#### Cyber Practice

**What we do**

We embed security into every stage of the delivery lifecycle. We protect public sector systems by conducting threat modeling, defining security architectures, automating vulnerability scanning, and ensuring compliance with NCSC security guidelines.

**Also known as**

security, cyber security, information security, InfoSec, DevSecOps, security engineering, cyber practice

**In each phase**

- **Proposal:** Identify security compliance obligations, assess data classification levels, and scope security controls.
- **Discovery:** Model threats against service scope, review client cyber posture, and evaluate regulatory constraints.
- **Alpha:** Embed security into prototype architectures, identify sensitive data paths, and review authentication models.
- **Beta:** Automate security scans in CI/CD, conduct penetration testing / ITHC, and configure SIEM log monitoring.
- **Live:** Monitor threat intelligence, coordinate vulnerability patching, conduct incident response drills, and audit access.
- **Exit:** Review credential rotations, hand over security logs and documentation, and deliver security sign-off reports.

**How we work**

- Shift-left security — considering security during user research and backlog creation, not as an afterthought.
- Threat modeling (STRIDE) — identifying threat vectors collaboratively during architecture and sprint planning.
- Defense in depth — multiple layered controls across identity, network, application, and data layers.
- NCSC Cloud Security Principles — aligning public sector systems with UK national cyber standards.

**Tools**

- **Snyk / Trivy / Dependabot** — automated vulnerability scanning for dependencies and container images.
- **OWASP ZAP / Burp Suite** — dynamic application security testing (DAST) and penetration testing.
- **AWS Security Hub / Azure Defender** — continuous cloud security posture management and compliance auditing.
- **HashiCorp Vault / AWS Secrets Manager** — centralized secret management and encryption key rotation.

**Role charters**

- [Security Architect charter](#/playbooks/capabilities-and-roles/role-charters) — threat modeling, secure design patterns, and NCSC cloud compliance.
- [Cyber Security Specialist charter](#/playbooks/capabilities-and-roles/role-charters) — vulnerability management, penetration testing, and incident forensics.

**Learn more**

- [Cyber security and data protection](#/playbooks/universal/commercial-ethics-and-data) — Made Tech Security Handbook and billable role security responsibilities.
- [Cyber Practice Community of Practice](#/playbooks/learning-and-community/communities-of-practice) — security briefings, threat intelligence sharing, and CTF challenges.

### When to use it

- When shaping a team, to decide which Technology practices it needs and when.
- At kick-off, to agree how the practices will work together.
- At each phase boundary, as the mix of skills changes.

### When not to use it

- For the detail of what happens in a phase. Use the phase chapters.

### Entry criteria

- [ ] The engagement models are agreed
- [ ] A Tech Lead is named
- [ ] The data the service handles and its likely hosting are known in outline

### Standards this supports

- GDS Service Standard points 9 and 11 to 14.
- The Technology Code of Practice.
- NCSC guidance and the government's Secure by Design approach.
- The technical roles in the government's Digital, Data and Technology capability framework.

## 2. Roles and responsibilities (DDaT RACI)

R = responsible (does the work). A = accountable (one per row). C = consulted. I = informed.

| Activity | Head of practice | Practice lead on the engagement | Practitioners | Delivery Manager | Account Lead | Client counterpart |
|---|---|---|---|---|---|---|
| Set practice standards, charters and learning for each Technology practice | A/R | C | C | I | I | I |
| Agree which practices the engagement needs, and when | C | A/R | C | R | R | C |
| Agree what each practice will do, phase by phase | C | A/R | R | C | I | C |
| Do the technical work to practice standards | I | A/R | R | C | I | C |
| Review technical quality: architecture, code and security | A/R | R | C | I | I | I |
| Build the client's technical capability | C | A/R | R | R | I | C |

### How the disciplines work together

- The Tech Lead joins the practices up on the engagement, and is the practice lead in this chapter's table.
- Architecture, engineering, cloud, data and cyber colleagues work on the same slice of the service, not in sequence.
- Technology colleagues observe user research, and designers join technical reviews.
- Cyber Practice is involved from Discovery, not called in before go-live.

### Capability building

- Pair engineers with client engineers on real work, from the first sprint.
- Keep code, pipelines and decision records in the client's repositories.
- Have client engineers lead releases and incident drills before handover.

## 3. Step-by-step execution and cadence

### Steps

1. When shaping the team, list the technical questions the phase must answer, and choose practices to match.
2. At initiation, complete a practice engagement plan for each Technology practice involved.
3. Use each practice's "In each phase" line in the legacy text as the starting point.
4. Agree how the practices will review each other's work: architecture decisions, code review and threat modelling.
5. Bring specialist practices in for the phase that needs them, with a handover in and out.
6. At each phase boundary, review the mix: Discovery and Alpha lean on architecture and spikes, Beta on engineering and cloud, Live on reliability.
7. Share what the engagement learns with the Engineering, Cloud, Architecture, Data and Cyber communities of practice.

### Cadence

| Ceremony | How often | How long | Who | Purpose |
|---|---|---|---|---|
| Practice planning | At initiation, and at each phase boundary | 45 minutes | Tech Lead, Delivery Manager, practice leads | Agree the mix and update the plans |
| Technical review | Weekly | 45 minutes | Technology practitioners on the engagement | Review decisions, risks and quality together |
| Practice check-in | Monthly | 30 minutes | Each practitioner and their head of practice or a peer | Support and quality |
| Community of practice | As each community meets | As set by the community | Practitioners | Share and learn |

### Security, privacy and accessibility in the flow

- Technology practices own security in the build, and share accessibility with design: engineers build and test what designers specify.
- Data and AI colleagues check any use of data or AI against the Government Data Ethics Framework.
- No real personal data outside production.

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
| Architecture and technology decisions | Why is it built this way? | Architecture decision records and the decision log |
| Technical risks | What could stop us? | RAID log |
| What each role is accountable for | Who owns what? | Role charters |

## 5. Public sector anti-patterns and common pitfalls

| Anti-pattern | What it looks like | What to do instead |
|---|---|---|
| Technology in a separate stream | Engineers evaluate platforms while designers prototype, and the two meet late | Work on the same slice in the same sprint |
| Cyber at the end | Security review is requested just before launch | Involve Cyber Practice from Discovery |
| The lone specialist | One data or cloud specialist with nobody to review their work | Arrange peer review from the practice |
| Solution first | A platform is chosen before user needs are understood | Answer the phase's questions, in order |
| Built, not runnable | Nobody thinks about support until Live | Bring Managed Services colleagues in when Beta is planned |
| Knowledge kept in heads | Decisions are not recorded | Write decision records as you go |

## 6. Definition of Done and stage-gate readiness

### Definition of Done

- [ ] The Technology practices the phase needs are on the team, or the gap is recorded
- [ ] A practice engagement plan exists for each practice involved
- [ ] Technical decisions are reviewed across practices and recorded
- [ ] Each practitioner has had a practice check-in in the last month
- [ ] Client engineers are paired and working in the same repositories
- [ ] The mix of practices was reviewed at the last phase boundary

### Stage-gate decision

The Tech Lead and the relevant heads of practice confirm that the engagement has the technical skills it needs. The Account Lead decides on changes to the team.

### What carries forward

- Practice engagement plans
- Decision records
- Lessons shared with the communities of practice
