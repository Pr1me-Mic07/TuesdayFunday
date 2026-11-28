// @ts-check

const paperId = 'zombie';
const paperPath = `/paper/${paperId}`;

// Match each anchor to its heading in docs/whitepaper.md.
/** @param {string} label @param {string} anchor */
function section(label, anchor) {
  return {type: /** @type {const} */ ('link'), label, href: `${paperPath}#${anchor}`};
}

/** @param {string} label @param {ReturnType<typeof section>[]} items */
function group(label, items) {
  return {type: /** @type {const} */ ('category'), label, collapsed: true, items};
}

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: paperId,
      label: 'Isla Vista Tenant Protection',
      className: 'sidebar-paper-title',
    },
    section('The Problem', 'the-problem'),
    section('About Our Study', 'about-our-study'),
    section('Impact on Students', 'the-impact-of-housing-conditions-on-students'),
    group('Survey Findings', [
      section('Overview', 'our-survey-findings'),
      section('Survey Participants', 'survey-participants'),
      section('Common Housing Issues', 'housing-conditions-and-common-issues'),
      section('Isla Vista and Surrounding Areas', 'difference-between-isla-vista-and-surrounding-areas'),
      section('Satisfaction with Management', 'satisfaction-with-landlords-and-housing-management'),
      section('Maintenance Resolution Times', 'maintenance-issue-resolution-time'),
      section('Response Times', 'landlord-and-property-management-response-times'),
      section('Tenant Rights Awareness', 'awareness-of-tenant-rights-and-resources'),
    ]),
    group('Case Studies', [
      section('Overview', 'case-studies'),
      section('Isla Vista Inspection Pilot', 'isla-vista-rental-housing-inspection-pilot-program'),
      section('Tenant Protection Policy', 'tenant-protection-policy'),
      section('Temple University Best Nest', 'temple-university-best-nest-program'),
    ]),
    group('Solutions', [
      section('Overview', 'solutions'),
      section('Lessons from the Isla Vista Pilot', 'learning-the-from-the-isla-vista-rental-housing-pilot-inspection-program'),
      section('Lessons from Temple University', 'learning-from-temple-university'),
      section('Regulatory Enforcement', 'strengthening-tenant-protections-through-regulatory-enforcement'),
    ]),
    section('Final Remarks', 'final-remarks'),
    section('Work Division', 'work-division'),
    section('References', 'references'),
  ],
};

export default sidebars;
