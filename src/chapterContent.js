// Chapter bodies and blank templates are plain Markdown files, bundled as text.
// Keep these imports out of content.js so the Node tests can run without Vite.
import discovery from './chapters/discovery.md?raw';
import alpha from './chapters/alpha.md?raw';
import beta from './chapters/beta.md?raw';
import raidLog from '../templates/shared/raid-log.md?raw';
import discoveryRaci from '../templates/discovery/discovery-raci.md?raw';
import discoveryKickoffOutline from '../templates/discovery/discovery-kickoff-outline.md?raw';
import discoveryReadinessChecklist from '../templates/discovery/discovery-readiness-checklist.md?raw';
import alphaRaci from '../templates/alpha/alpha-raci.md?raw';
import alphaKickoffOutline from '../templates/alpha/alpha-kickoff-outline.md?raw';
import alphaHypothesisLog from '../templates/alpha/alpha-hypothesis-log.md?raw';
import alphaReadinessChecklist from '../templates/alpha/alpha-readiness-checklist.md?raw';
import betaRaci from '../templates/beta/beta-raci.md?raw';
import betaKickoffOutline from '../templates/beta/beta-kickoff-outline.md?raw';
import betaReleaseChecklist from '../templates/beta/beta-release-checklist.md?raw';
import betaReadinessChecklist from '../templates/beta/beta-readiness-checklist.md?raw';
import advisoryChapter from './chapters/advisory.md?raw';
import advisoryRaci from '../templates/advisory/advisory-raci.md?raw';
import advisoryKickoffOutline from '../templates/advisory/advisory-kickoff-outline.md?raw';
import advisoryFindingsLog from '../templates/advisory/advisory-findings-log.md?raw';
import advisoryReadinessChecklist from '../templates/advisory/advisory-readiness-checklist.md?raw';
import proposalChapter from './chapters/proposal.md?raw';
import proposalRaci from '../templates/proposal/proposal-raci.md?raw';
import proposalKickoffOutline from '../templates/proposal/proposal-kickoff-outline.md?raw';
import proposalQualificationChecklist from '../templates/proposal/proposal-qualification-checklist.md?raw';
import proposalEstimateLog from '../templates/proposal/proposal-estimate-log.md?raw';
import proposalReadinessChecklist from '../templates/proposal/proposal-readiness-checklist.md?raw';
import liveChapter from './chapters/live.md?raw';
import liveRaci from '../templates/live/live-raci.md?raw';
import liveKickoffOutline from '../templates/live/live-kickoff-outline.md?raw';
import liveIncidentReview from '../templates/live/live-incident-review.md?raw';
import liveReadinessChecklist from '../templates/live/live-readiness-checklist.md?raw';
import exitChapter from './chapters/exit.md?raw';
import exitRaci from '../templates/exit/exit-raci.md?raw';
import exitKickoffOutline from '../templates/exit/exit-kickoff-outline.md?raw';
import exitHandoverInventory from '../templates/exit/exit-handover-inventory.md?raw';
import exitReadinessChecklist from '../templates/exit/exit-readiness-checklist.md?raw';
import universalTeamCharterTemplate from '../templates/universal/team-charter.md?raw';
import universalPurposeAndPrinciplesChapter from './chapters/universal/purpose-and-principles.md?raw';
import universalGovernmentContextChecklistTemplate from '../templates/universal/government-context-checklist.md?raw';
import universalWorkingInGovernmentChapter from './chapters/universal/working-in-government.md?raw';
import universalEthicsAndDataChecklistTemplate from '../templates/universal/ethics-and-data-checklist.md?raw';
import universalCommercialEthicsAndDataChapter from './chapters/universal/commercial-ethics-and-data.md?raw';
import universalEngagementModelSummaryTemplate from '../templates/universal/engagement-model-summary.md?raw';
import universalDeliveryEngagementTypesChapter from './chapters/universal/delivery-engagement-types.md?raw';
import universalSocialValueTrackerTemplate from '../templates/universal/social-value-tracker.md?raw';
import universalSocialValueChapter from './chapters/universal/social-value.md?raw';
import universalFeedbackLoopLogTemplate from '../templates/universal/feedback-loop-log.md?raw';
import universalRapidFeedbackLoopsChapter from './chapters/universal/rapid-feedback-loops.md?raw';
import universalSecurityPrivacyAccessibilityBaselineTemplate from '../templates/universal/security-privacy-accessibility-baseline.md?raw';
import universalSecurityPrivacyAndAccessibilityChapter from './chapters/universal/security-privacy-and-accessibility.md?raw';
import universalCapabilityAndHandoverPlanTemplate from '../templates/universal/capability-and-handover-plan.md?raw';
import universalCapabilityBuildingAndHandoverChapter from './chapters/universal/capability-building-and-handover.md?raw';
import accountProjectInitiationChecklistTemplate from '../templates/account/project-initiation-checklist.md?raw';
import accountSowCcnAssuranceChecklistTemplate from '../templates/account/sow-ccn-assurance-checklist.md?raw';
import accountProjectInitiationChapter from './chapters/account/project-initiation.md?raw';
import accountCommitmentsRegisterTemplate from '../templates/account/commitments-register.md?raw';
import accountContractualCommitmentsChapter from './chapters/account/contractual-commitments.md?raw';
import accountDeliveryPlanOnAPageTemplate from '../templates/account/delivery-plan-on-a-page.md?raw';
import accountDeliveryControlChapter from './chapters/account/delivery-control.md?raw';
import accountWeeklyHighlightReportTemplate from '../templates/account/weekly-highlight-report.md?raw';
import accountTrackProgressAndReportingChapter from './chapters/account/track-progress-and-reporting.md?raw';
import accountFinancialBurndownTrackerTemplate from '../templates/account/financial-burndown-tracker.md?raw';
import accountManagingBudgetAndCostsChapter from './chapters/account/managing-budget-and-costs.md?raw';
import accountRaidManagementChapter from './chapters/account/raid-management.md?raw';
import accountChangeControlLogTemplate from '../templates/account/change-control-log.md?raw';
import accountChangeControlChapter from './chapters/account/change-control.md?raw';
import accountDecisionLogTemplate from '../templates/account/decision-log.md?raw';
import accountDecisionLogsChapter from './chapters/account/decision-logs.md?raw';
import accountStakeholderRegisterTemplate from '../templates/account/stakeholder-register.md?raw';
import accountStakeholderManagementChapter from './chapters/account/stakeholder-management.md?raw';
import accountOnboardingAndOffboardingChecklistTemplate from '../templates/account/onboarding-and-offboarding-checklist.md?raw';
import accountDeliveryOperationsChapter from './chapters/account/delivery-operations.md?raw';
import accountDeliveryHealthCheckTemplate from '../templates/account/delivery-health-check.md?raw';
import accountDeliveryAssuranceChapter from './chapters/account/delivery-assurance.md?raw';
import deliveryByPhaseServiceAssessmentMockPanelChecklistTemplate from '../templates/delivery-by-phase/service-assessment-mock-panel-checklist.md?raw';
import deliveryByPhaseServiceStandardEvidenceLogTemplate from '../templates/delivery-by-phase/service-standard-evidence-log.md?raw';
import deliveryByPhaseGovukServiceAssessmentsChapter from './chapters/delivery-by-phase/govuk-service-assessments.md?raw';
import capabilitiesRoleCharterTemplate from '../templates/capabilities/role-charter.md?raw';
import capabilitiesRoleChartersChapter from './chapters/capabilities/role-charters.md?raw';
import capabilitiesPracticeEngagementPlanTemplate from '../templates/capabilities/practice-engagement-plan.md?raw';
import capabilitiesDeliveryAndPmoChapter from './chapters/capabilities/delivery-and-pmo.md?raw';
import capabilitiesTechnologyChapter from './chapters/capabilities/technology.md?raw';
import capabilitiesStrategyAndDesignChapter from './chapters/capabilities/strategy-and-design.md?raw';
import capabilitiesManagedServicesChapter from './chapters/capabilities/managed-services.md?raw';
import capabilitiesCapabilityByPhaseMatrixTemplate from '../templates/capabilities/capability-by-phase-matrix.md?raw';
import capabilitiesCapabilityByPhaseChapter from './chapters/capabilities/capability-by-phase.md?raw';
import learningLearningPathsChapter from './chapters/learning/learning-paths.md?raw';
import learningRecordingsChapter from './chapters/learning/recordings.md?raw';
import learningCommunitiesOfPracticeChapter from './chapters/learning/communities-of-practice.md?raw';
import learningFaqChapter from './chapters/learning/faq.md?raw';
import learningGlossaryChapter from './chapters/learning/glossary.md?raw';
import learningContributingChapter from './chapters/learning/contributing.md?raw';
import learningPlaybookSubmissionChecklistTemplate from '../templates/learning/playbook-submission-checklist.md?raw';
import initiationGuide from './guides/initiation.md?raw';
import raidGuide from './guides/raid.md?raw';
import assessmentGuide from './guides/assessment.md?raw';
import findTemplateGuide from './guides/findTemplate.md?raw';
import reportingGuide from './guides/reporting.md?raw';
import changeGuide from './guides/change.md?raw';
import capabilityPhasesGuide from './guides/capabilityPhases.md?raw';
import contributeGuide from './guides/contribute.md?raw';

// Quick guides, keyed by task id from content.js.
export const guideBodies = {
  initiation: initiationGuide,
  raid: raidGuide,
  assessment: assessmentGuide,
  findTemplate: findTemplateGuide,
  reporting: reportingGuide,
  change: changeGuide,
  capabilityPhases: capabilityPhasesGuide,
  contribute: contributeGuide,
};

// Keyed by chapter id from content.js.
export const chapterBodies = {
  'phases-discovery': discovery,
  'phases-alpha': alpha,
  'phases-beta': beta,
  'phases-advisory': advisoryChapter,
  'phases-proposal': proposalChapter,
  'phases-live': liveChapter,
  'phases-exit': exitChapter,
  'universal-purpose-and-principles': universalPurposeAndPrinciplesChapter,
  'universal-working-in-government': universalWorkingInGovernmentChapter,
  'universal-commercial-ethics-and-data': universalCommercialEthicsAndDataChapter,
  'universal-delivery-engagement-types': universalDeliveryEngagementTypesChapter,
  'universal-social-value': universalSocialValueChapter,
  'universal-rapid-feedback-loops': universalRapidFeedbackLoopsChapter,
  'universal-security-privacy-and-accessibility': universalSecurityPrivacyAndAccessibilityChapter,
  'universal-capability-building-and-handover': universalCapabilityBuildingAndHandoverChapter,
  'account-project-initiation': accountProjectInitiationChapter,
  'account-contractual-commitments': accountContractualCommitmentsChapter,
  'account-delivery-control': accountDeliveryControlChapter,
  'account-track-progress-and-reporting': accountTrackProgressAndReportingChapter,
  'account-managing-budget-and-costs': accountManagingBudgetAndCostsChapter,
  'account-raid-management': accountRaidManagementChapter,
  'account-change-control': accountChangeControlChapter,
  'account-decision-logs': accountDecisionLogsChapter,
  'account-stakeholder-management': accountStakeholderManagementChapter,
  'account-delivery-operations': accountDeliveryOperationsChapter,
  'account-delivery-assurance': accountDeliveryAssuranceChapter,
  'phases-govuk-service-assessments': deliveryByPhaseGovukServiceAssessmentsChapter,
  'capabilities-role-charters': capabilitiesRoleChartersChapter,
  'capabilities-delivery-and-pmo': capabilitiesDeliveryAndPmoChapter,
  'capabilities-technology': capabilitiesTechnologyChapter,
  'capabilities-strategy-and-design': capabilitiesStrategyAndDesignChapter,
  'capabilities-managed-services': capabilitiesManagedServicesChapter,
  'capabilities-capability-by-phase': capabilitiesCapabilityByPhaseChapter,
  'learning-learning-paths': learningLearningPathsChapter,
  'learning-recordings': learningRecordingsChapter,
  'learning-communities-of-practice': learningCommunitiesOfPracticeChapter,
  'learning-faq': learningFaqChapter,
  'learning-glossary': learningGlossaryChapter,
  'learning-contributing': learningContributingChapter,
};

// Keyed by the `asset` name in artefacts.js: the path under /templates, without ".md".
export const assetBodies = {
  'shared/raid-log': raidLog,
  'discovery/discovery-raci': discoveryRaci,
  'discovery/discovery-kickoff-outline': discoveryKickoffOutline,
  'discovery/discovery-readiness-checklist': discoveryReadinessChecklist,
  'alpha/alpha-raci': alphaRaci,
  'alpha/alpha-kickoff-outline': alphaKickoffOutline,
  'alpha/alpha-hypothesis-log': alphaHypothesisLog,
  'alpha/alpha-readiness-checklist': alphaReadinessChecklist,
  'beta/beta-raci': betaRaci,
  'beta/beta-kickoff-outline': betaKickoffOutline,
  'beta/beta-release-checklist': betaReleaseChecklist,
  'beta/beta-readiness-checklist': betaReadinessChecklist,
  'advisory/advisory-raci': advisoryRaci,
  'advisory/advisory-kickoff-outline': advisoryKickoffOutline,
  'advisory/advisory-findings-log': advisoryFindingsLog,
  'advisory/advisory-readiness-checklist': advisoryReadinessChecklist,
  'proposal/proposal-raci': proposalRaci,
  'proposal/proposal-kickoff-outline': proposalKickoffOutline,
  'proposal/proposal-qualification-checklist': proposalQualificationChecklist,
  'proposal/proposal-estimate-log': proposalEstimateLog,
  'proposal/proposal-readiness-checklist': proposalReadinessChecklist,
  'live/live-raci': liveRaci,
  'live/live-kickoff-outline': liveKickoffOutline,
  'live/live-incident-review': liveIncidentReview,
  'live/live-readiness-checklist': liveReadinessChecklist,
  'exit/exit-raci': exitRaci,
  'exit/exit-kickoff-outline': exitKickoffOutline,
  'exit/exit-handover-inventory': exitHandoverInventory,
  'exit/exit-readiness-checklist': exitReadinessChecklist,
  'universal/team-charter': universalTeamCharterTemplate,
  'universal/government-context-checklist': universalGovernmentContextChecklistTemplate,
  'universal/ethics-and-data-checklist': universalEthicsAndDataChecklistTemplate,
  'universal/engagement-model-summary': universalEngagementModelSummaryTemplate,
  'universal/social-value-tracker': universalSocialValueTrackerTemplate,
  'universal/feedback-loop-log': universalFeedbackLoopLogTemplate,
  'universal/security-privacy-accessibility-baseline': universalSecurityPrivacyAccessibilityBaselineTemplate,
  'universal/capability-and-handover-plan': universalCapabilityAndHandoverPlanTemplate,
  'account/project-initiation-checklist': accountProjectInitiationChecklistTemplate,
  'account/sow-ccn-assurance-checklist': accountSowCcnAssuranceChecklistTemplate,
  'account/commitments-register': accountCommitmentsRegisterTemplate,
  'account/delivery-plan-on-a-page': accountDeliveryPlanOnAPageTemplate,
  'account/weekly-highlight-report': accountWeeklyHighlightReportTemplate,
  'account/financial-burndown-tracker': accountFinancialBurndownTrackerTemplate,
  'account/change-control-log': accountChangeControlLogTemplate,
  'account/decision-log': accountDecisionLogTemplate,
  'account/stakeholder-register': accountStakeholderRegisterTemplate,
  'account/onboarding-and-offboarding-checklist': accountOnboardingAndOffboardingChecklistTemplate,
  'account/delivery-health-check': accountDeliveryHealthCheckTemplate,
  'delivery-by-phase/service-assessment-mock-panel-checklist': deliveryByPhaseServiceAssessmentMockPanelChecklistTemplate,
  'delivery-by-phase/service-standard-evidence-log': deliveryByPhaseServiceStandardEvidenceLogTemplate,
  'capabilities/role-charter': capabilitiesRoleCharterTemplate,
  'capabilities/practice-engagement-plan': capabilitiesPracticeEngagementPlanTemplate,
  'capabilities/capability-by-phase-matrix': capabilitiesCapabilityByPhaseMatrixTemplate,
  'learning/playbook-submission-checklist': learningPlaybookSubmissionChecklistTemplate,
};
