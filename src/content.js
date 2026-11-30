// Optional external feedback form; all playbooks and guides are local pages.
export const destinations = {
  feedback: '',
};

// The seven-phase Made Tech lifecycle, in order. Advisory, Proposal and Exit
// are the commercial bookends around the GDS phases.
export const phases = ['Advisory', 'Proposal', 'Discovery', 'Alpha', 'Beta', 'Live', 'Exit'];

// The four capability pillars used to tag runbooks, templates and worked examples.
export const capabilities = ['Delivery and PMO', 'Technology', 'Strategy and Design', 'Managed Services'];

// `legacy: true` marks a summary carried over word for word from the Google Site.
// Summaries without it were written for the rebuild and still need review.
const hubDefinitions = [
  {
    id: 'universal',
    path: '/playbooks/universal',
    title: 'The Universal Playbook',
    description: 'This section outlines the core foundations that apply to every single Made Tech engagement, regardless of its size, contract type, or project phase.',
    icon: 'foundation',
    tag: 'The foundations',
    children: [
      { slug: 'purpose-and-principles', title: 'Purpose and principles', description: 'Why the Playbook exists and the principles every Made Tech delivery works to.', legacy: true },
      { slug: 'working-in-government', title: 'Working in government', description: 'What is different about delivering in government, and how Made Tech works with it.', legacy: true },
      { slug: 'commercial-ethics-and-data', title: 'Commercial, ethics and data', description: 'The commercial, ethical and data rules that apply on every engagement.', legacy: true },
      { slug: 'delivery-engagement-types', title: 'Delivery engagement types', description: 'The ways Made Tech engages with a client, and how to tell which one you are on.', legacy: true },
      { slug: 'social-value', title: 'Social value', description: 'What social value means on a Made Tech delivery and how we evidence it.', legacy: true },
      { slug: 'rapid-feedback-loops', title: 'Rapid feedback loops', description: 'Short loops between doing and learning: the habit that keeps a delivery honest.', legacy: true },
      { slug: 'security-privacy-and-accessibility', title: 'Security, privacy and accessibility by design', description: 'How security, data protection and accessibility are built into day-to-day delivery rather than checked at the end.' },
      { slug: 'capability-building-and-handover', title: 'Capability building and handover', description: 'Pairing, coaching and handover, so client teams are left stronger than we found them.' },
    ],
  },
  {
    id: 'account',
    path: '/playbooks/account-and-delivery-management',
    title: 'Account and delivery management',
    description: 'Running the account and the delivery: starting well, planning, staying in control and being ready for assessment.',
    icon: 'team',
    tag: 'Work together',
    children: [
      { slug: 'project-initiation', title: 'Project initiation', description: 'The Project Initiation Phase is the foundational first stage of the project management lifecycle. Its primary purpose is to define the project at a high level, evaluate its feasibility, and secure formal authorisation to commit time, resources, and budget to the effort.', legacy: true },
      { slug: 'contractual-commitments', title: 'Contractual commitments', description: 'What the contract actually commits us to, and where to check before you plan.', legacy: true },
      { slug: 'delivery-control', title: 'Delivery control', description: 'Build a delivery plan you believe, then run the delivery against it.', legacy: true },
      { slug: 'track-progress-and-reporting', title: 'Track progress and reporting', description: 'The reporting rhythm: what to report, to whom and how often.' },
      { slug: 'managing-budget-and-costs', title: 'Managing budget and costs', description: 'Burndown, burn rate and the money conversation: staying inside the envelope.', legacy: true },
      { slug: 'raid-management', title: 'RAID management', description: 'Risks, assumptions, issues and dependencies: one log, kept honest, reviewed on a rhythm.', legacy: true },
      { slug: 'change-control', title: 'Change control', description: 'When scope, time or money moves: how a change is raised, agreed and recorded.', legacy: true },
      { slug: 'decision-logs', title: 'Decision logs', description: 'Write decisions down where the next person will find them.', legacy: true },
      { slug: 'stakeholder-management', title: 'Stakeholder management', description: 'Mapping who matters, what they need, and how each one likes to hear it.', legacy: true },
      { slug: 'delivery-operations', title: 'Delivery operations', description: 'The operational side of running a delivery: legal, finance, people and client admin.', legacy: true },
      { slug: 'delivery-assurance', title: 'Delivery assurance', description: 'How a delivery is checked from outside the team, and what good evidence looks like.', legacy: true },
    ],
  },
  {
    id: 'phases',
    path: '/playbooks/delivery-by-phase',
    title: 'Delivery by phase',
    description: 'Each phase of the lifecycle is supported by its own dedicated playbook, providing clear guidance, activities, templates and checkpoints for teams to follow. These phase playbooks help ensure a consistent approach from Advisory through to Exit, while allowing teams to tailor delivery to client needs and the maturity of the product or service.',
    icon: 'phases',
    tag: 'The delivery lifecycle',
    children: [
      { slug: 'advisory', title: 'Advisory', phase: 'Advisory', description: 'Providing advisory consulting, scoping recommendations and delivery assurance.' },
      { slug: 'proposal', title: 'Proposal', phase: 'Proposal', description: 'The Proposal phase is the vital initial period where a multidisciplinary Made Tech team collaborates to turn a client\'s brief into a cohesive, bespoke delivery model. It serves as our baseline for competitive bids, client opportunities, and new business growth. The main goal is to outline a clear, realistic delivery approach that proves our standards to the client early on.', legacy: true },
      { slug: 'discovery', title: 'Discovery', phase: 'Discovery', description: 'The Discovery phase is a short, intense period of user research, policy checking, and technical exploration. The Made Tech team uses this phase to understand a problem deeply before deciding to build a digital service. By learning fast and identifying real problems, we reduce uncertainty and de-risk future delivery.', legacy: true },
      { slug: 'alpha', title: 'Alpha', phase: 'Alpha', description: 'The Alpha phase is a short, time-boxed period where the Made Tech team tests the riskiest assumptions and hypotheses identified during Discovery. We use this phase to build low-cost prototypes to see what works and what does not work. This helps us prove with clear evidence that our chosen service direction is correct before committing budget to a full service build.', legacy: true },
      { slug: 'beta', title: 'Beta', phase: 'Beta', description: 'The Beta phase is where the Made Tech team turns a validated Alpha concept into a working, production-ready digital service. We use this phase to build a secure, accessible, and scalable product. By rolling out the service to real users, we gather live data and performance trends so we can iterate and improve the product before it goes fully live.', legacy: true },
      { slug: 'live', title: 'Live', phase: 'Live', description: 'The Live phase is the permanent operational stage for a digital service. The Made Tech team enters this phase when the product is mature, stable, and supporting users at full volume. The main goal is to keep the service running smoothly, securely, and efficiently while making small, continuous improvements based on live user feedback, technical changes, and policy updates.', legacy: true },
      { slug: 'exit', title: 'Exit', phase: 'Exit', description: 'The Exit phase is the final stage where a digital service is safely shut down, replaced, or completely handed over to a new long-term operational team. The Made Tech team uses this phase to manage a clean, responsible transition at the end of a service lifecycle. The main goal is to migrate users securely, archive critical data responsibly, and make sure no loose ends or unexpected infrastructure costs remain.', legacy: true },
      { slug: 'govuk-service-assessments', title: 'GOV.UK service assessments', description: 'Preparing for and passing a GOV.UK service assessment, phase by phase.', legacy: true },
    ],
  },
  {
    id: 'capabilities',
    path: '/playbooks/capabilities-and-roles',
    title: 'Capabilities and Roles',
    description: 'We have aligned our foundational capabilities incorporating Strategy & Design, PMO, Technology, Delivery Management, and Managed Services within this structured framework.',
    icon: 'capabilities',
    tag: 'People & practice',
    children: [
      { slug: 'role-charters', title: 'Role charters', description: 'What each role is accountable for on a delivery, with a link to every charter.', legacy: true },
      { slug: 'delivery-and-pmo', title: 'Delivery and PMO', capability: 'Delivery and PMO', description: 'What the Delivery and PMO capability does on an engagement.' },
      { slug: 'technology', title: 'Technology', capability: 'Technology', description: 'What the Technology capability does on an engagement.' },
      { slug: 'strategy-and-design', title: 'Strategy and Design', capability: 'Strategy and Design', description: 'What the Strategy and Design capability does on an engagement.' },
      { slug: 'managed-services', title: 'Managed Services', capability: 'Managed Services', description: 'What the Managed Services capability does on an engagement.' },
      { slug: 'capability-by-phase', title: 'Capability by phase matrix', description: 'What each of the 17 practices does in each phase, from Proposal to Exit.' },
    ],
  },
  {
    id: 'templates',
    path: '/playbooks/templates-and-examples',
    title: 'Templates and examples',
    description: 'Every template, artefact and worked example in one filterable library.',
    icon: 'templates',
    tag: 'Ready to use',
    children: [
      { slug: 'blank-templates', title: 'Blank templates', libraryType: 'Template', description: 'Unfilled templates, ready to copy into your own workspace.' },
      { slug: 'worked-examples', title: 'Worked examples', libraryType: 'Worked example', description: 'Completed examples that show what good looks like.' },
    ],
  },
  {
    id: 'learning',
    path: '/playbooks/learning-and-community',
    title: 'Learning and Community',
    description: 'Learning paths, recordings, communities of practice, FAQs and the Glossary.',
    icon: 'learning',
    tag: 'Keep growing',
    children: [
      { slug: 'learning-paths', title: 'Learning paths', description: 'Guided routes through the Playbook by role and experience.' },
      { slug: 'recordings', title: 'Recordings', description: 'Recorded sessions to watch in your own time.' },
      { slug: 'communities-of-practice', title: 'Communities of practice', description: 'Where each discipline meets, shares and improves its practice.' },
      { slug: 'faq', title: 'FAQ', description: 'Answers to the questions teams ask most often.' },
      { slug: 'glossary', title: 'Glossary', description: 'The terms used in the Playbook, in plain English.' },
      { slug: 'contributing', title: 'Contributing to the Playbook', description: 'How to write for, add to and edit the Playbook.' },
    ],
  },
];

export const hubs = hubDefinitions.map(hub => ({
  ...hub,
  children: hub.children.map(child => ({
    ...child,
    id: `${hub.id}-${child.slug}`,
    path: `${hub.path}/${child.slug}`,
    hubId: hub.id,
  })),
}));

export const chapters = hubs.flatMap(hub => hub.children);

// `related` is the chapter that holds the full guidance for a quick guide.
export const tasks = [
  { id: 'initiation', path: '/guides/start-a-new-project', title: 'Start a new project', description: 'Initiation, in order - from winning the work to the first sprint.', related: '/playbooks/account-and-delivery-management/project-initiation' },
  { id: 'raid', path: '/guides/run-a-raid-log', title: 'Run a RAID log', description: 'Risks, assumptions, issues and dependencies - the live log.', related: '/playbooks/account-and-delivery-management/raid-management' },
  { id: 'assessment', path: '/guides/prepare-for-a-gds-assessment', title: 'Prepare for a GDS assessment', description: 'What the panel expects and the evidence to gather.', related: '/playbooks/delivery-by-phase/govuk-service-assessments' },
  { id: 'findTemplate', path: '/guides/find-a-template', title: 'Find a template', description: 'The filterable library of templates and worked examples.', related: '/playbooks/templates-and-examples' },
  { id: 'reporting', path: '/guides/report-progress-and-money', title: 'Report progress and money', description: 'The reporting rhythm and the financial burndown.', related: '/playbooks/account-and-delivery-management/track-progress-and-reporting' },
  { id: 'change', path: '/guides/raise-a-change', title: 'Raise a change', description: 'Turn a scope, time or money change into a decision with paperwork.', related: '/playbooks/account-and-delivery-management/change-control' },
  { id: 'capabilityPhases', path: '/guides/capability-by-phase', title: 'See what my capability does in each phase', description: "Seven phases, every capability's runbook.", related: '/playbooks/capabilities-and-roles/capability-by-phase' },
  { id: 'contribute', path: '/guides/add-to-the-playbook', title: 'Add something to the Playbook', description: 'Submit a new artefact via Google Form or request updates to live guidance.', related: '/playbooks/learning-and-community/contributing' },
];

export function checkDestination(value) {
  if (typeof value !== 'string' || !value.trim()) {
    return { href: null, error: 'Link not configured' };
  }
  try {
    const url = new URL(value.trim());
    if (url.protocol !== 'https:' || url.username || url.password) {
      return { href: null, error: 'Link configuration error' };
    }
    return { href: url.href, error: null };
  } catch {
    return { href: null, error: 'Link configuration error' };
  }
}

export function filterItems(items, query, contentById = {}) {
  const terms = query.normalize('NFKC').toLocaleLowerCase('en-GB').trim().split(/\s+/).filter(Boolean);
  return items.filter(item => {
    const text = `${item.title} ${item.description} ${contentById[item.id] ?? ''}`.normalize('NFKC').toLocaleLowerCase('en-GB');
    return terms.every(term => text.includes(term));
  });
}
