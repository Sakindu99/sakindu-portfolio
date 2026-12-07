/**
 * Public portfolio content. Source: the owner's briefs dated 3 December 2026.
 * Empty strings intentionally represent details awaiting owner confirmation.
 * Add only approved public URLs; the UI handles empty fields without dead links.
 */
export const profile = {
  name: 'Sakindu Nivein Rathnasiri',
  location: 'Sri Lanka',
  updatedAt: '3 December 2026',
  year: 2026,
  email: 'sakindunivein@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sakindu-rathnasiri-551395249/',
  resume: '',
  portrait: '',
  github: 'https://github.com/Sakindu99',
  headline: 'Data Science Graduate · Oracle Fusion & OIC · Software Development & AI Research',
  intro: 'I build software and integrations, write reports, and automate tasks that take up too much time.',
  about: [
    'I’m Sakindu, a developer from Sri Lanka. I’ve completed my Data Science degree at SLIIT and I’m currently studying Computer Science at the University of Peradeniya.',
    'At MAS Intimates, I worked on Python automation and reporting for industrial engineering. At AperionTech, I worked with Oracle Fusion reporting and integrations. I also build full-stack applications and research the reliability of AI-generated answers.',
    'I enjoy working on both the data and the software, from understanding a problem to testing the result. Much of my learning comes from debugging code and figuring out why something isn’t working.',
  ],
};

export type ProjectCategory = 'Enterprise' | 'AI & Research' | 'Data & BI' | 'Full Stack' | 'IoT';
export type VisualKind = 'research' | 'oracle' | 'automation' | 'diet' | 'air' | 'institute' | 'warehouse' | 'motor' | 'vision' | 'folder';
export interface Project {
  id: string;
  title: string;
  eyebrow: string;
  description: string;
  categories: ProjectCategory[];
  status: string;
  tags: string[];
  featured: boolean;
  visual: VisualKind;
  problem: string;
  approach: string;
  outcome: string;
  note?: string;
  repo?: string;
}

export const projects: Project[] = [
  {
    id: 'trustrag', title: 'Hallucination detection for RAG.', eyebrow: 'TRUSTRAG · APPLIED RESEARCH',
    description: 'Research on detecting unsupported text in RAG answers, with calibrated confidence and conformal coverage guarantees.',
    categories: ['AI & Research'], status: 'Accepted · IEEE ICAC 2026', tags: ['ModernBERT', 'RAG', 'Conformal prediction'], featured: true, visual: 'research',
    problem: 'Retrieval-augmented generation can produce claims that aren’t supported by the retrieved context. A score for the whole answer can miss which specific words or phrases need attention.',
    approach: 'My work focused on span-level BIO tagging with ModernBERT, Platt scaling, and split conformal prediction. These methods support three decisions for a span: flag, pass, or abstain.',
    outcome: 'The paper “Span-Level Hallucination Detection with Conformal Coverage Guarantees for Retrieval-Augmented Generation” was accepted for the 8th IEEE International Conference on Advancements in Computing (ICAC 2026).',
    note: 'Accepted as of 3 December 2026. Presentation, proceedings publication, and IEEE Xplore indexing are not yet confirmed. I’ll add the final results and public paper link when approved.',
    repo: 'https://github.com/Sakindu99/TrustRAG',
  },
  {
    id: 'oracle', title: 'Oracle Fusion reports and integrations.', eyebrow: 'APERIONTECH · ENTERPRISE SYSTEMS',
    description: 'Oracle Fusion reports and OIC integrations for finance, fixed assets, and HCM.',
    categories: ['Enterprise'], status: 'Professional work · Development & testing', tags: ['Oracle Fusion', 'OIC', 'BI Publisher'], featured: true, visual: 'oracle',
    problem: 'Reports needed accurate datasets and adaptable parameters. Integrations needed to move data reliably between applications.',
    approach: 'I built and troubleshot SQL Data Models, RTF layouts, dependent LOVs, and SOAP/REST integrations. I worked with XML/JSON transformations, Stage File processing, database adapters, business identifiers, and fault handling.',
    outcome: 'I validated ERP and HCM reports, fixed mapping issues, and documented the implementations. The integrations were developed and tested in a development environment.',
    note: 'Client details are kept private. Some tasks were still in testing or limited by environment and database access; I’m not presenting them as production deployments.',
  },
  {
    id: 'mas-automation', title: 'Automating Capacity Unlock Sheets.', eyebrow: 'MAS INTIMATES · PYTHON AUTOMATION',
    description: 'A Python bot for Capacity Unlock Sheets and style-code-to-SMV mapping in industrial engineering.',
    categories: ['Enterprise', 'Data & BI'], status: 'Professional case study', tags: ['Python', 'Excel', 'Workflow automation'], featured: true, visual: 'automation',
    problem: 'Processing Capacity Unlock Sheets and mapping style codes to SMV values took repeated manual spreadsheet work.',
    approach: 'I built and improved a reusable Python bot to process the sheets and map style codes to SMV values.',
    outcome: 'Internal documentation reported that this workflow went from about 30 days to five working days. I presented the automation at MAS Tech Wave and OPSCORE.',
    note: 'These timings refer only to this workflow, not overall productivity. Internal datasets and screenshots are kept private.',
  },
  {
    id: 'diet-plan', title: 'AI-assisted meal planning.', eyebrow: 'DIET PLAN AI AGENT · FULL STACK',
    description: 'A meal-planning application with AI agents, recipe information, and authenticated user accounts.',
    categories: ['Full Stack', 'AI & Research'], status: 'Software project · Public repository', tags: ['React', 'FastAPI', 'MongoDB'], featured: true, visual: 'diet',
    problem: 'The application needed to bring meal preferences, recipes, and planning features into one place.',
    approach: 'I connected a React and Tailwind frontend to a FastAPI backend, MongoDB, JWT authentication, recipe APIs, and AI agents.',
    outcome: 'The project combines an authenticated frontend, backend APIs, and AI-assisted meal planning. The source code is public on GitHub.',
    note: 'This is an educational project. I don’t claim clinical validation or offer it as medical advice.',
    repo: 'https://github.com/Sakindu99/Diet-Plan-AI-Agent',
  },
  {
    id: 'aqi', title: 'Global air quality prediction.', eyebrow: 'GLOBAL AQI · DATA SCIENCE',
    description: 'A Streamlit dashboard for exploring air-quality data from 174+ countries and predicting PM2.5.',
    categories: ['Data & BI', 'AI & Research'], status: 'Data science project', tags: ['Random Forest', 'Python', 'Streamlit'], featured: true, visual: 'air',
    problem: 'The air-quality data needed cleaning and preparation before it could be used for analysis and prediction.',
    approach: 'I worked on data preparation, feature engineering, Random Forest evaluation for PM2.5 prediction, and a Streamlit interface for visual analysis.',
    outcome: 'The interactive dashboard supports data exploration and PM2.5 prediction using records from 174+ countries.',
    note: 'I’ll add model scores and a public demo once they’re verified. The dashboard is a project showcase and does not provide live air-quality monitoring.',
    repo: 'https://github.com/Sakindu99/Global-Air-Pollution-Prediction-Model',
  },
  {
    id: 'luminalearn', title: 'Tuition and institute management.', eyebrow: 'LUMINALEARN · MERN FULL STACK',
    description: 'A MERN application for tuition institutes, with QR attendance, fee records, parent SMS alerts, and online learning.',
    categories: ['Full Stack'], status: 'Academic team project · Peradeniya', tags: ['MongoDB', 'Express.js', 'React', 'Node.js'], featured: false, visual: 'institute',
    problem: 'Tuition institutes need to manage in-person classes alongside online learning, with separate access for administrators, teachers, counter staff, students, and parents.',
    approach: 'I co-developed the platform using React, Tailwind CSS, Node.js, Express APIs, and MongoDB. It includes five role-based dashboards, QR attendance, digital student IDs, counter payment records, SMS notifications, live classrooms, quizzes, and learning materials.',
    outcome: 'The application brings together institute administration, parent oversight, and student learning. It also includes progress tracking, early-warning indicators, and a Gemini-powered assistant.',
    note: 'This was a four-member Group F team project for CSC3213: Project in Computer Science I at the University of Peradeniya. Online card checkout is simulated, with SMS OTP verification; it is not a production payment gateway. A live deployment is not yet confirmed.',
    repo: '',
  },
  {
    id: 'healthcare-bi', title: 'Healthcare data warehouse and BI.', eyebrow: 'HEALTHCARE DATA WAREHOUSE · ACADEMIC BI',
    description: 'An academic data warehouse covering appointments, patients, doctors, and billing, with dimensional modelling, ETL, and reports.',
    categories: ['Data & BI'], status: 'Academic project', tags: ['SQL Server', 'SSIS', 'SSAS', 'Power BI'], featured: false, visual: 'warehouse',
    problem: 'Appointment and billing records needed a consistent structure for analysis.',
    approach: 'I designed facts and dimensions using a star schema, staging, lookups, and slowly changing dimensions, including Type 2. The project also covered ETL, cube/reporting concepts, and interactive Power BI analysis.',
    outcome: 'The academic solution combines data preparation, a dimensional model, and BI reporting.',
    note: 'This is an academic project, not a live clinical system. No patient data is displayed.',
  },
  {
    id: 'motor', title: 'Sensor-based motor monitoring.', eyebrow: 'SMART MOTOR MONITORING · IOT',
    description: 'An ESP32 project for collecting sensor readings and sending live telemetry to Firebase Realtime Database.',
    categories: ['IoT'], status: 'IoT project', tags: ['ESP32', 'Firebase', 'Arduino IDE'], featured: false, visual: 'motor',
    problem: 'The project involved collecting motor sensor readings and transmitting them to a database.',
    approach: 'I worked with ESP32, L298N, ACS712, MPU6050, and DHT11 components. Troubleshooting covered sensor noise, wiring, firmware uploads, Arduino libraries, and Firebase SSL connectivity.',
    outcome: 'The work helped me explore sensor integration and real-time telemetry between an embedded device and Firebase.',
  },
  {
    id: 'vision', title: 'Image processing with OpenCV.', eyebrow: 'COMPUTER VISION · EXPERIMENTS',
    description: 'Python and OpenCV experiments with edges, contours, and object counting.',
    categories: ['AI & Research'], status: 'Academic experiments', tags: ['Python', 'OpenCV', 'Image processing'], featured: false, visual: 'vision',
    problem: 'The experiments focused on separating simple objects from the background so they could be detected and counted.',
    approach: 'I experimented with preprocessing, thresholding, morphology, Canny edge detection, and contour analysis for coin and object detection and counting.',
    outcome: 'A set of image-processing experiments that helped me understand how these steps affect detection and counting.',
  },
  {
    id: 'mas-bi', title: 'Sample tracking and folder tools.', eyebrow: 'MAS INTIMATES · BI & LOW-CODE',
    description: 'A Power BI sample-tracking dashboard and a Power Apps Folder Room application for Industrial Engineering.',
    categories: ['Enterprise', 'Data & BI'], status: 'Professional case study', tags: ['Power BI', 'Power Apps', 'Power Automate'], featured: false, visual: 'folder',
    problem: 'Sample tracking and folder requests needed clearer reports and a more consistent process.',
    approach: 'I cleaned and structured Excel data for the Sample Room Sample Tracking Dashboard. In Power Apps, I developed search, filters, request views, edit/view/location controls, and pending-folder status. I also worked on FI-date reminders and VBA value mapping.',
    outcome: 'I built reports and internal app features for sample tracking, folder management, and repeatable data preparation in the Industrial Engineering department.',
  },
];

export const experiences = [
  {
    company: 'AperionTech', discipline: 'Oracle Fusion Cloud & enterprise integrations',
    logo: {src: '/logos/aperiontech.png', width: 148, height: 152},
    officialTitle: 'Oracle Fusion Cloud Support Intern', dates: 'Oct–Nov 2026 · Internship', context: 'Professional experience',
    description: 'I worked on Oracle Fusion reports and integrations based on business requirements.',
    bullets: [
      'Developed and troubleshot BI Publisher reports, parameterized SQL Data Models, RTF layouts, and dependent LOVs.',
      'Supported ERP and HCM reporting across finance, fixed assets, employee records, leave, and benefits workflows.',
      'Built and tested OIC flows using SOAP/REST, XML/JSON mapping, Stage File processing, database adapters, and fault handling.',
    ],
    tags: ['Oracle Fusion ERP/HCM', 'BI Publisher', 'OIC', 'SQL', 'OTBI'],
    details: [
      { title: 'Finance & fixed assets', text: 'I worked on receipt details, invoice/tax reporting, and asset additions and retirements. This involved investigating joins, accounting fields, null handling, date filters, and report calculations, with MD50 technical documentation.' },
      { title: 'HCM reports & parameters', text: 'I worked on employee, leave, benefits, and other HR reports. I configured legal-entity parameters and cascading LOVs, checked employee-specific datasets, and validated RTF mappings.' },
      { title: 'OIC development & testing', text: 'I configured Fusion/BI Publisher service calls, OIC transformations, Stage File reads and writes, for-each processing, and downstream REST/database operations. I also worked on tracking, test payloads, local/global fault handling, and error logging in a development environment.' },
    ],
  },
  {
    company: 'MAS Intimates', discipline: 'Industrial engineering analytics & automation',
    logo: {src: '/logos/mas-intimates.png', width: 258, height: 201},
    officialTitle: 'Power BI Intern', dates: 'Aug 2025 – Jan 2026', context: 'Internship experience',
    description: 'My work covered reporting, automation, and internal apps in the Work-Study / MCI environment.',
    bullets: [
      'Built a Power BI Sample Room Sample Tracking Dashboard from cleaned and structured operational Excel data.',
      'Automated Capacity Unlock Sheet processing with Python; internal documentation reported about 30 days reduced to five working days.',
      'Developed a Folder Room Power App and worked on Power Automate reminders, VBA mapping, and KPI reporting.',
    ],
    tags: ['Python', 'Power BI', 'Power Apps', 'Power Automate', 'VBA'],
    details: [
      { title: 'Capacity Unlock Sheet automation', text: 'I built and improved the style-code-to-SMV mapping used in Capacity Unlock Sheet processing. The reported time reduction applies to that workflow. I presented the Python automation at MAS Tech Wave and OPSCORE.' },
      { title: 'Daily reporting & internal apps', text: 'I worked on the sample-tracking dashboard and Power Apps features for folder requests, inventory views, search, filters, and pending statuses. I also automated FI-date reminders and supported report preparation.' },
    ],
  },
];

export const research = {
  title: 'Span-Level Hallucination Detection with Conformal Coverage Guarantees for Retrieval-Augmented Generation',
  conference: '8th IEEE International Conference on Advancements in Computing',
  status: 'Accepted · IEEE ICAC 2026',
  paperUrl: '',
  repoUrl: 'https://github.com/Sakindu99/TrustRAG',
  description: 'My research focuses on finding unsupported text in RAG answers. I work at the span level, using calibrated confidence to help decide when a system should flag text, pass it, or abstain.',
  methods: ['ModernBERT & BIO tagging', 'Platt scaling', 'Split conformal prediction', 'Flag · Pass · Abstain'],
  evaluation: 'I evaluate span-level detection, calibration, and the tradeoff between coverage and abstention. Distribution shift and transferring calibration across domains remain challenges.',
  manuscriptTitle: 'Racing the Quantum Clock: A Systematic Review of Post-Quantum Cryptography Migration and the Harvest-Now-Decrypt-Later Threat',
  manuscriptDescription: 'This manuscript reviews quantum threats, post-quantum standards, hybrid migration, crypto-agility, and implementation assurance. Its publication and peer-review status are not confirmed.',
  explorations: [
    { title: 'AI for Sri Lankan agriculture', description: 'I’m exploring agentic and edge AI for paddy disease detection, environmental reasoning, and yield optimization in Sri Lanka.' },
    { title: 'Human–AI decision systems', description: 'I’m exploring confidence estimation, feedback memory, recovery from errors, and explainable decisions that keep people involved.' },
  ],
};

export interface EducationEntry {
  institution: string;
  shortName: string;
  kind: 'university' | 'school';
  status: 'Completed' | 'Ongoing';
  degree: string;
  specialization: string;
  description: string;
  formalTitle: string;
  enrollmentDate: string;
  logo: { src: string; width: number; height: number; style: 'wordmark' | 'seal' | 'crest' };
  results?: { qualification: string; grades: string; detail?: string }[];
}

export const education: EducationEntry[] = [
  { institution: 'Sri Lanka Institute of Information Technology', shortName: 'SLIIT', kind: 'university', status: 'Completed', degree: 'B.Sc. (Hons) in Information Technology', specialization: 'Specializing in Data Science', description: 'My studies covered statistics, machine learning, predictive modelling, databases, software engineering, and applied research.', formalTitle: '', enrollmentDate: '', logo: { src: '/logos/sliit-transparent.png', width: 640, height: 262, style: 'wordmark' } },
  { institution: 'University of Peradeniya', shortName: 'PERADENIYA', kind: 'university', status: 'Ongoing', degree: 'Computer Science degree', specialization: 'Faculty of Science', description: 'I’m continuing my Computer Science studies in the Faculty of Science. This complements my completed Data Science degree at SLIIT.', formalTitle: '', enrollmentDate: '', logo: { src: '/logos/peradeniya-transparent.png', width: 384, height: 351, style: 'seal' } },
  {
    institution: 'Kingswood College, Kandy', shortName: 'KINGSWOOD', kind: 'school', status: 'Completed',
    degree: 'Kingswood College, Kandy', specialization: 'Grade 1 to Advanced Level',
    description: 'I studied at Kingswood College, Kandy from Grade 1 through G.C.E. Advanced Level, taking the Combined Mathematics stream.',
    formalTitle: '', enrollmentDate: '',
    logo: { src: '/logos/kingswood-college-transparent.png', width: 256, height: 324, style: 'crest' },
    results: [
      { qualification: 'G.C.E. Ordinary Level', grades: '8 As & 1 B' },
      { qualification: 'G.C.E. Advanced Level', grades: '3 Bs', detail: 'Combined Mathematics stream' },
    ],
  },
];

export const skills = [
  { title: 'Enterprise & integration', context: 'Professional experience', items: ['Oracle Fusion ERP/HCM', 'BI Publisher', 'OTBI', 'OIC', 'ESS', 'SQL Data Models', 'RTF layouts', 'LOVs', 'REST / SOAP', 'XML / JSON / XSLT', 'Stage File', 'Database adapters', 'Fault handling'] },
  { title: 'Data, BI & automation', context: 'Professional & academic work', items: ['Python', 'Power BI', 'Power Query', 'Excel', 'Power Apps', 'Power Automate', 'VBA', 'SQL Server', 'SSIS', 'SSAS', 'ETL', 'Dimensional modelling'] },
  { title: 'Software development', context: 'Project experience', items: ['JavaScript', 'React', 'HTML / CSS', 'Tailwind CSS', 'Java', 'Spring Boot', 'FastAPI', 'Node.js', 'Express.js', 'JWT', 'SQL', 'C++', 'R'] },
  { title: 'Machine learning & AI', context: 'Academic work & research', items: ['pandas', 'NumPy', 'scikit-learn', 'Streamlit', 'OpenCV', 'Predictive analytics', 'Model evaluation', 'NLP / RAG', 'Calibration', 'Conformal prediction'] },
  { title: 'Databases & connected devices', context: 'Project experience', items: ['Oracle Database', 'MySQL', 'MongoDB', 'Firebase', 'ESP32', 'Arduino IDE', 'Sensor integration'] },
  { title: 'Tools & other interests', context: 'Tools, platform exposure & interests', items: ['Git / GitHub', 'VS Code', 'Visual Studio', 'SSMS', 'RStudio', 'AWS · exposure', 'Azure · exposure', 'Post-quantum cryptography', 'Agentic AI', 'Edge AI'] },
];

export const milestones = [
  { label: 'Accepted paper', title: 'IEEE ICAC 2026', detail: 'My paper on span-level hallucination detection for RAG was accepted.' },
  { label: 'MAS automation', title: '30 days to 5', detail: 'Reported for the Capacity Unlock Sheet workflow at MAS: about 30 days down to five working days.' },
  { label: 'Internal presentations', title: 'Tech Wave & OPSCORE', detail: 'I presented my Python automation work at MAS Tech Wave and OPSCORE.' },
];

export const interests = [
  { title: 'Cricket', description: 'I follow Virat Kohli and RCB, and enjoy thinking about IPL team strategy.', icon: 'cricket' },
  { title: 'Formula 1', description: 'I follow Formula 1, enjoy the Silverstone and Barcelona race weekends, and like learning about the engineering behind the cars.', icon: 'racing' },
  { title: 'Gaming & Marvel', description: 'I enjoy Marvel, gaming, and keeping up with new PC technology.', icon: 'gaming' },
  { title: 'Curiosity', description: 'I like experimenting with software and figuring out why something isn’t working.', icon: 'spark' },
];
