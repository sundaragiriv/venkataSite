/**
 * Projects shown on venkata.info.
 * Clients are never named here, and neither is anything that would identify one:
 * no client names, products, places, team sizes or result figures, and no links to named case studies.
 */
export interface Project {
  slug: string;
  sector: string;
  role: string;
  title: string;
  summary: string;
  /** Which drawing in WorkDrawing.astro belongs to this project. */
  drawing: 'outside' | 'converge' | 'shared' | 'offline';
  drawingAlt: string;
  problem: string[];
  decision: { heading: string; body: string[] };
  built: string[];
  result: string[];
  lesson: string;
  systems: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'connected-equipment-service',
    sector: 'Connected equipment',
    role: 'Solution architect, assets and service',
    title: 'When the machine reports its own fault',
    summary: 'The equipment already knew when something was wrong. The service system did not. I designed the architecture that connects the two without touching the SAP core.',
    drawing: 'outside',
    drawingAlt: 'Three machines feed an extension layer, which passes clean information to a standard SAP core.',
    problem: [
      'The equipment produced its own diagnostics, in many separate systems that had grown up alongside it. Each one described a fault in its own way.',
      'Service had to act on those signals quickly, and keep a full history of each asset from installation to retirement.',
    ],
    decision: {
      heading: 'Keep machine logic out of the SAP core',
      body: [
        'Diagnostic rules change whenever the equipment does. Inside S/4HANA, every one of those changes would become a core change.',
        'So that logic went into separate extension apps on SAP BTP. The core stayed standard, and the two talk through governed interfaces.',
      ],
    },
    built: [
      'One process across SAP Field Service Management, asset management and S/4HANA Service.',
      'An integration layer on SAP BTP and Cloud Integration that keeps asset health in step with the core.',
      'Dispatch that matches a fault code to technician skill, tooling and clearance.',
      'Offline working for sites without a connection.',
    ],
    result: ['A fault can start its own service job, and the choice of technician begins with what the machine reported. The core stays clean for upgrades.'],
    lesson: 'Let the machine start the job. Keep what is unique about it outside the core.',
    systems: ['SAP FSM', 'SAP EAM', 'S/4HANA Service', 'SAP BTP', 'Cloud Integration'],
  },
  {
    slug: 'one-global-service-model',
    sector: 'Industrial manufacturing',
    role: 'Solution architect, service and field service',
    title: 'One service model instead of many',
    summary: 'Divisions around the world each ran service their own way. Much of the work was deciding what to stop building.',
    drawing: 'converge',
    drawingAlt: 'Several tangled paths come together into one straight line.',
    problem: [
      'Service had drifted apart across global divisions. Each one carried its own customization and its own technical debt.',
      'The same customer request could be handled, checked and billed in different ways depending on where it landed.',
    ],
    decision: {
      heading: 'Fit the process to standard, not the software to habit',
      body: [
        'Copying each division\'s custom code to a new platform would have moved the debt, not removed it.',
        'We mapped each service workflow to what the standard products already do. Custom code had to earn its place.',
      ],
    },
    built: [
      'One request-to-service process across service, field service and the ERP core.',
      'Shared case handling, scheduling and entitlement checks.',
      'Billing based on the time, parts and expenses logged on the job.',
      'Parts returns and warranty claims that flow through to finance.',
    ],
    result: ['The divisions share one service model, with far less custom code to maintain. Field work, returns and warranty claims flow through to finance.'],
    lesson: 'Every custom object you remove is one you never have to test, upgrade or explain to an AI agent.',
    systems: ['S/4HANA Service', 'Service Cloud V2', 'SAP FSM', 'SAP BTP', 'Cloud Integration'],
  },
  {
    slug: 'one-design-many-businesses',
    sector: 'Heavy industry',
    role: 'Order-to-cash track lead and functional architect',
    title: 'Many business lines, one design',
    summary: 'Different businesses, different ways of selling, one aging set of systems to replace. I led the order-to-cash design that had to hold them all.',
    drawing: 'shared',
    drawingAlt: 'Several separate business lines stand on one shared foundation.',
    problem: [
      'Sales and service ran on aging commercial systems that several business lines had each bent to their own needs.',
      'The replacement had to work for all of them without turning into several systems again.',
    ],
    decision: {
      heading: 'Check supply where the customer conversation happens',
      body: [
        'A promise to a customer depends on what the plant is about to produce. If that check sits in another system, the promise is already old.',
        'We brought availability checks into the sales and service layer, in line with production planning and inventory.',
      ],
    },
    built: [
      'SAP Sales Cloud and Service Cloud on one shared design.',
      'Functions from the old systems rebuilt as cloud applications beside the core.',
      'Integration with the ERP core, master data and pricing.',
      'Returns and credits tied to real production and inventory.',
    ],
    result: ['The old commercial systems were retired, and the business lines now work from a single design.'],
    lesson: 'Scale is a design problem before it is a staffing problem.',
    systems: ['Sales Cloud', 'Service Cloud', 'S/4HANA', 'SAP BTP', 'Cloud Integration'],
  },
  {
    slug: 'offline-field-service',
    sector: 'Regulated equipment',
    role: 'Solution architect, service and customer experience',
    title: 'Field service with no signal',
    summary: 'The equipment sits where phones do not work, and the rules for repairing it are strict. The mobile tool had to cope with both.',
    drawing: 'offline',
    drawingAlt: 'A technician\'s device carries the order, parts and history through a gap in the connection and syncs on the other side.',
    problem: [
      'A field visit had to meet safety, quality and compliance rules, often in places without a connection.',
      'Sales, service and field operations were split across regions and systems.',
    ],
    decision: {
      heading: 'Design for the basement, not the demo',
      body: [
        'A mobile app that needs a signal fails at the moment it is needed most.',
        'Offline work was treated as the normal case, with scheduling and routing built around it.',
      ],
    },
    built: [
      'One service core for customer service and field service, integrated with the ERP.',
      'Scheduling with routing and offline handling for technicians.',
      'Equipment, installed base and service history kept in step on both sides.',
      'Product know-how brought into the service desk and the self-service portal.',
    ],
    result: ['Service teams work from one core, and technicians carry the order, the parts and the history with them, connected or not.'],
    lesson: 'The technician\'s worst working day is the real specification.',
    systems: ['SAP Service Cloud', 'SAP FSM', 'SAP ERP', 'Cloud Integration'],
  },
];
