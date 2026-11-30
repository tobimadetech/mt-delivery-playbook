# Beta release readiness checklist

Engagement: [name]. Release: [private beta / widening private beta / public beta / other]. Completed by: [name]. Date: [date]. Go or no-go meeting: [date].

Use this before opening private beta, before moving to public beta, and before any release that widens access. Mark each line Yes, No or Not applicable, and link to the evidence.

## What is changing

| Item | Detail |
|---|---|
| What is being released | |
| Who will be able to use it, and how many | |
| What we expect to learn or improve | |
| How we will know it is working | |

## Users and service

- [ ] The release has been tested with users, including people with access needs
- [ ] User support routes are open, staffed and tested
- [ ] The assisted digital route is ready for the users in scope
- [ ] Staff who operate the service are briefed and have current guidance
- [ ] Users will be told clearly that the service is a beta, and how to give feedback

## Quality

- [ ] All automated tests pass in the pipeline
- [ ] There are no open defects that would stop a user completing the service or put their data at risk
- [ ] The release has been deployed and tested in a production-like environment
- [ ] Performance has been tested at the volume expected for this stage
- [ ] The rollback or roll-forward plan has been tested

## Security, privacy and accessibility

- [ ] Security checks in the pipeline pass, and there are no unaccepted high-severity findings
- [ ] Penetration test findings relevant to this stage are fixed or formally accepted by the client's risk owner
- [ ] The DPIA is current for this release, and the Data Protection Officer has reviewed it
- [ ] The privacy notice and cookie information are published and accurate
- [ ] Accessibility testing with assistive technology is complete for this release
- [ ] For public beta: the independent accessibility audit is complete and the accessibility statement is published

## Operations

- [ ] Monitoring and alerting cover this release, and alerts reach a named team
- [ ] Support hours, on-call cover and escalation routes are agreed for this stage
- [ ] Runbooks are current, and an incident drill has been run since the last stage
- [ ] Backup and restore have been tested
- [ ] Performance data for this release is being collected

## Governance

- [ ] Any assessment required before this stage has been met
- [ ] The client's change and assurance requirements for this release are met
- [ ] Communications to users and stakeholders are ready
- [ ] The RAID log is current, and no open risk blocks this release

## Decision

| Decision | Decided by | Date | Conditions |
|---|---|---|---|
| Go / No-go | | | |

## After the release

| Check | Owner | When | Result |
|---|---|---|---|
| Service is healthy: errors, performance, alerts | | First hour | |
| Users are completing the service | | First day | |
| Support contacts and feedback reviewed | | First week | |
| Decision to widen, hold or roll back | | | |
