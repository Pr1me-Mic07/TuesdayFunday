// @ts-check

const paperId = 'tenant';
const paperPath = `/paper/${paperId}`;

// Main section links
/** @param {string} label @param {string} anchor */
function section(label, anchor) {
  return {
    type: /** @type {const} */ ('link'),
    label,
    href: `${paperPath}#${anchor}`,
  };
}

// Collapsible dropdown categories
/** @param {string} label @param {ReturnType<typeof section>[]} items */
function group(label, items) {
  return {
    type: /** @type {const} */ ('category'),
    label,
    collapsed: true,
    collapsible: true,
    items,
    className: 'whitepaper-dropdown',
  };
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

    // THE PROBLEM
    group('The Problem', [
      section('Overview', 'the-problem'),
      section('Poor Housing Conditions', 'poor-housing-conditions'),
      section('Maintenance and Landlord Accountability', 'maintenance-and-landlord-accountability'),
      section('Limited Awareness of Tenant Resources', 'limited-awareness-of-tenant-resources'),
    ]),

    section('About Our Study', 'about-our-study'),

    // IMPACT ON STUDENTS
    group('The Impact of Housing Conditions on Students', [
      section('Overview', 'the-impact-of-housing-conditions-on-students'),
      section('Physical Health', 'physical-health'),
      section('Mental Health', 'mental-health'),
      section('Academic Performance', 'academic-performance'),
    ]),

    // SURVEY FINDINGS
    group('Our Survey Findings', [
      section('Overview', 'our-survey-findings'),
      section('Survey Participants', 'survey-participants'),
      section('Housing Conditions and Common Issues', 'housing-conditions-and-common-issues'),
      section('Difference Between Isla Vista and Surrounding Areas', 'difference-between-isla-vista-and-surrounding-areas'),
      section('Satisfaction with Landlords and Housing Management', 'satisfaction-with-landlords-and-housing-management'),
      section('Maintenance Issue Resolution Time', 'maintenance-issue-resolution-time'),
      section('Landlord and Property Management Response Times', 'landlord-and-property-management-response-times'),
      section('Connecting both additional findings', 'connecting-both-additional-findings'),
      section('Awareness of Tenant Rights and Resources', 'awareness-of-tenant-rights-and-resources'),
    ]),

    // CASE STUDIES
    group('Case Studies', [
      section('Overview', 'case-studies'),
      section('Isla Vista Rental Housing Inspection Pilot Program', 'isla-vista-rental-housing-inspection-pilot-program'),
      section('Tenant Protection Policy', 'tenant-protection-policy'),
      section('Learning the From the Isla Vista Rental Housing Pilot Inspection Program', 'learning-the-from-the-isla-vista-rental-housing-pilot-inspection-program'),
      section('Temple University, Best Nest Program', 'temple-university-best-nest-program'),
      section('Learning From Temple University', 'learning-from-temple-university'),
    ]),

    // SOLUTIONS
    group('Solutions', [
      section('Overview', 'solutions'),
      section('Strengthening Tenant Protections Through Regulatory Enforcement', 'strengthening-tenant-protections-through-regulatory-enforcement'),
    ]),

    section('Final Remarks', 'final-remarks'),
    section('References', 'references'),
  ],
};

export default sidebars;
