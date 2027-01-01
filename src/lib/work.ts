/**
 * Client projects shown on venkata.info.
 * Every fact here comes from the case studies published on thevarahi.com.
 * Do not add a number, client or result that is not in the source.
 */
const V = 'https://thevarahi.com/our-thinking/work/';

export interface Project {
  slug: string;
  client: string;
  industry: string;
  role: string;
  title: string;
  summary: string;
  stat: string;
  statLabel: string;
  facts: [string, string][];
  problem: string[];
  decision: { heading: string; body: string[] };
  built: string[];
  result: string[];
  lesson: string;
  systems: string[];
  source: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'zoox-robotaxi-service',
    client: 'Zoox',
    industry: 'Autonomous vehicles',
    role: 'Senior SAP Solution Architect, autonomous fleet asset and service',
    title: 'The service backbone for a driverless robotaxi fleet',
    summary: 'When a vehicle has no driver, a missed repair is a safety event. I designed the SAP service architecture that connects the fleet\'s own diagnostics to the technician who fixes it.',
    stat: '35+',
    statLabel: 'in-house telemetry systems connected',
    facts: [['35+', 'telemetry and diagnostic systems integrated'], ['0', 'modifications to the SAP core'], ['End to end', 'from depot install to decommission']],
    problem: [
      'Zoox, an Amazon company, runs a purpose-built driverless fleet across several US cities. Every vehicle has to be tracked from the day it reaches a depot to the day engineers take it apart.',
      'The fleet already had about 35 home-grown diagnostic and telemetry systems that had grown up alongside the vehicles. Service had to stay in step with all of them.',
    ],
    decision: {
      heading: 'Keep vehicle logic out of the SAP core',
      body: [
        'Telemetry rules change as fast as the vehicles do. Putting them inside S/4HANA would have tied every vehicle change to a core change.',
        'So the vehicle-specific logic went into separate extension apps on SAP BTP. S/4HANA stayed standard, and the two talk through governed interfaces.',
      ],
    },
    built: [
      'One install-to-decommission process across SAP Field Service Management, asset management and S/4HANA Service.',
      'An integration layer on SAP BTP and Cloud Integration that keeps asset health in step with the core.',
      'Dispatch that matches an automated fault code to technician skill, tooling and safety clearance.',
      'Offline working, so service continues in underground and shielded test sites.',
    ],
    result: ['The fleet\'s diagnostics feed service directly, the dispatch decision starts from the machine\'s own fault code, and the SAP core has no modifications to carry through upgrades.'],
    lesson: 'Let the machine start the job. Keep what is unique about the machine outside the core.',
    systems: ['SAP FSM', 'SAP EAM', 'S/4HANA Service', 'SAP BTP', 'Cloud Integration'],
    source: V + 'zoox-autonomous-fleet-service',
  },
  {
    slug: 'yaskawa-robotics-service',
    client: 'Yaskawa',
    industry: 'Industrial robotics',
    role: 'SAP Service, FSM and CX Solution Architect',
    title: 'One service model for a global robotics business',
    summary: 'Divisions around the world each ran service their own way. I designed the move to one standard model, and most of the work was deciding what to stop building.',
    stat: '40%+',
    statLabel: 'of legacy custom code removed',
    facts: [['40%+', 'of legacy custom code eliminated'], ['One model', 'across global divisions'], ['Request to service', 'designed as one pipeline']],
    problem: [
      'Yaskawa makes AC drives, motion control and industrial robots, with a large installed base and an important aftermarket business.',
      'Service had drifted apart across its global divisions. Each one carried its own customization and its own technical debt.',
    ],
    decision: {
      heading: 'Fit the process to standard, not the software to habit',
      body: [
        'Copying each division\'s custom code to a new platform would have moved the debt, not removed it.',
        'We mapped each service workflow to what SAP Service Cloud and Field Service Management already do. Custom code had to earn its place.',
      ],
    },
    built: [
      'One request-to-service process across SAP BTP, Cloud Integration, S/4HANA Service and Field Service Management.',
      'Shared case handling, resource scheduling and entitlement checks for every division.',
      'Resource-related billing with detailed time and expense logging.',
      'Parts returns and multi-level warranty claims that flow through to S/4HANA Finance.',
    ],
    result: ['More than 40% of the legacy custom code is gone, the divisions share one service model, and field work, returns and warranty claims flow through to finance.'],
    lesson: 'Every custom object you remove is one you never have to test, upgrade or explain to an AI agent.',
    systems: ['S/4HANA Service', 'Service Cloud V2', 'SAP FSM', 'SAP BTP', 'Cloud Integration'],
    source: V + 'yaskawa-robotics-service-transformation',
  },
  {
    slug: 'weyerhaeuser-sales-service',
    client: 'Weyerhaeuser',
    industry: 'Forest products',
    role: 'SAP OTC Track Lead and Functional Architect',
    title: 'Sales and service for five business lines, one design',
    summary: 'Five heavy-industrial business lines, 25 processes and more than 600 users, moved off aging systems by a team of 27 that I led.',
    stat: '600+',
    statLabel: 'users across five business lines',
    facts: [['600+', 'users'], ['27', 'consultants led, onshore and offshore'], ['25', 'end-to-end processes']],
    problem: [
      'Weyerhaeuser is one of the world\'s largest forest-products and timberland companies. Its sales and service ran on aging commercial systems.',
      'The replacement had to work for five different business lines with 25 distinct end-to-end processes.',
    ],
    decision: {
      heading: 'Put product availability where the customer conversation happens',
      body: [
        'In lumber, a promise to a customer depends on what the mill is about to produce. Checking that in a separate system means the promise is already old.',
        'We built multi-level available-to-promise checks into the sales and service layer, in line with mill production planning and inventory.',
      ],
    },
    built: [
      'SAP Sales Cloud and Service Cloud for all five business lines.',
      'Critical functions from the old systems rebuilt as cloud applications on SAP BTP and Azure.',
      'Integration with S/4HANA, master data, pricing and customer feedback systems through Cloud Integration.',
      'Returns, credit memos and debit memos tied to real production and inventory.',
    ],
    result: ['The legacy commercial systems were decommissioned, and more than 600 people across five business lines work to a single design.'],
    lesson: 'Scale is a design problem before it is a staffing problem. One backlog holds five businesses together.',
    systems: ['Sales Cloud V2', 'Service Cloud V2', 'S/4HANA', 'SAP MDG', 'SAP BTP', 'Cloud Integration'],
    source: V + 'weyerhaeuser-service-transformation',
  },
  {
    slug: 'carestream-field-service',
    client: 'Carestream Health',
    industry: 'Medical equipment',
    role: 'Senior SAP Service and CX Solutions Architect',
    title: 'Field service that holds up inside a hospital',
    summary: 'Imaging and dental equipment is repaired under clinical rules, often with no signal. I designed one global service core and a mobile tool that works there.',
    stat: 'Global',
    statLabel: 'rollout of one service core',
    facts: [['Global', 'rollout to service teams'], ['Offline', 'mobile work with GPS routing'], ['One record', 'of equipment and service history']],
    problem: [
      'Carestream makes medical imaging, film and dental equipment. A field visit has to meet safety, quality and compliance standards that most industries never see.',
      'Sales, service and field operations were split across regions and systems.',
    ],
    decision: {
      heading: 'Design for the basement, not the demo',
      body: [
        'Hospital equipment often sits where there is no connection. A mobile app that needs a signal fails at the moment it is needed.',
        'Offline work was treated as the normal case, with scheduling and routing built around it.',
      ],
    },
    built: [
      'SAP Cloud for Customer and Field Service Management as one global service core, integrated with SAP ECC.',
      'Scheduling with live GPS routing and offline handling for technicians.',
      'Equipment, installed base and service history kept in step between the front end and ECC.',
      'Film, dental and medical know-how brought into the service desk and the self-service portal.',
    ],
    result: ['Service teams around the world work from one core, and technicians carry the order, the parts and the history with them, connected or not.'],
    lesson: 'The technician\'s worst working day is the real specification.',
    systems: ['SAP C4C', 'SAP FSM', 'SAP ECC', 'Cloud Integration', 'MindTouch'],
    source: V + 'carestream-capital-equipment-service',
  },
];
