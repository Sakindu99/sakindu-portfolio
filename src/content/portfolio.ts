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
  headline: 'Data Science Graduate · Oracle Fusion Technical Professional · Software & AI Developer',
  intro: 'I turn complex data and business workflows into practical software, automation, and intelligent systems.',
  about: [
    'I’m Sakindu, a Sri Lankan developer with a foundation in Data Science and a curiosity for how things work. I’ve completed my Data Science degree at SLIIT and my Computer Science degree at the University of Peradeniya.',
    'My work has taken me from industrial analytics and Python automation at MAS Intimates to enterprise reporting and integrations at AperionTech. Along the way, I’ve built full-stack applications and explored how AI can become more reliable.',
    'I enjoy the complete journey: understanding the problem, connecting the data, building the solution, and making it useful to people.',
  ],
};

export type ProjectCategory = 'Enterprise' | 'AI & Research' | 'Data & BI' | 'Full Stack' | 'IoT';
export type VisualKind = 'research' | 'oracle' | 'automation' | 'diet' | 'air' | 'learning' | 'institute' | 'warehouse' | 'motor' | 'vision' | 'folder';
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
    id: 'trustrag', title: 'Making AI answers more trustworthy.', eyebrow: 'TRUSTRAG · APPLIED RESEARCH',
    description: 'Detecting unsupported text inside generated answers, with calibrated confidence and conformal coverage guarantees.',
    categories: ['AI & Research'], status: 'Accepted · IEEE ICAC 2026', tags: ['ModernBERT', 'RAG', 'Conformal prediction'], featured: true, visual: 'research',
    problem: 'Retrieval-augmented generation can still produce claims that are not grounded in its retrieved context. A whole-answer score can obscure the specific text that needs attention.',
    approach: 'Investigated span-level BIO tagging with a ModernBERT-based method, Platt scaling, and split conformal prediction. Selective decisions allow the method to flag, pass, or abstain on text.',
    outcome: 'The paper “Span-Level Hallucination Detection with Conformal Coverage Guarantees for Retrieval-Augmented Generation” was accepted for the 8th IEEE International Conference on Advancements in Computing (ICAC 2026).',
    note: 'Status as of 3 December 2026. Presentation, proceedings publication, and IEEE Xplore indexing are not yet confirmed. Final results and a public paper link will be added after approval.',
    repo: 'https://github.com/Sakindu99/TrustRAG',
  },
  {
    id: 'oracle', title: 'Connecting enterprise workflows.', eyebrow: 'APERIONTECH · ENTERPRISE SYSTEMS',
    description: 'Oracle Fusion reporting and OIC integrations across finance, fixed assets, and HCM workflows.',
    categories: ['Enterprise'], status: 'Professional work · Development & testing', tags: ['Oracle Fusion', 'OIC', 'BI Publisher'], featured: true, visual: 'oracle',
    problem: 'Enterprise reporting needs accurate datasets, adaptable parameters, and reliable movement of information between applications.',
    approach: 'Built and troubleshot SQL Data Models and RTF layouts, dependent LOVs, and SOAP/REST integrations. Worked with XML/JSON transformations, Stage File processing, database adapters, business identifiers, and fault handling.',
    outcome: 'Supported reporting across ERP and HCM domains, validated outputs, resolved mapping issues, and documented implementations. Integration work was developed and tested in a development environment.',
    note: 'This case study is anonymized. Some tasks remained in testing or were constrained by environment and database access; production deployment is not claimed.',
  },
  {
    id: 'mas-automation', title: 'Less repetition. More possibility.', eyebrow: 'MAS INTIMATES · PYTHON AUTOMATION',
    description: 'Automating Capacity Unlock Sheet processing and style-to-SMV mapping for industrial engineering.',
    categories: ['Enterprise', 'Data & BI'], status: 'Professional case study', tags: ['Python', 'Excel', 'Workflow automation'], featured: true, visual: 'automation',
    problem: 'Manual Capacity Unlock Sheet processing and repeated style-code mapping consumed substantial time in an industrial engineering workflow.',
    approach: 'Built and improved a Python automation bot to process sheets and map style codes to SMV values, turning repeated spreadsheet operations into a reusable workflow.',
    outcome: 'Internal documentation reported a reduction from about 30 days to five working days for this specific workflow. The automation work was presented at MAS Tech Wave and OPSCORE.',
    note: 'The reported duration applies to this workflow. It is not a generalized productivity percentage. No internal datasets or screenshots are included.',
  },
  {
    id: 'diet-plan', title: 'A smarter approach to meal planning.', eyebrow: 'DIET PLAN AI AGENT · FULL STACK',
    description: 'An AI-enabled application bringing meal planning, recipe information, and authenticated user experiences together.',
    categories: ['Full Stack', 'AI & Research'], status: 'Software project · Public repository', tags: ['React', 'FastAPI', 'MongoDB'], featured: true, visual: 'diet',
    problem: 'Meal planning involves connecting personal preferences with useful recipe and meal information in a cohesive application.',
    approach: 'Connected a React and Tailwind frontend with a FastAPI backend, MongoDB, JWT authentication, recipe APIs, and AI agents.',
    outcome: 'A full-stack project demonstrating frontend/backend integration, authenticated workflows, and AI-assisted diet planning. The source repository is publicly available.',
    note: 'An educational software project; the system is not presented as clinically validated health advice.',
    repo: 'https://github.com/Sakindu99/Diet-Plan-AI-Agent',
  },
  {
    id: 'aqi', title: 'Reading the air through data.', eyebrow: 'GLOBAL AQI · DATA SCIENCE',
    description: 'Exploring air-quality data from 174+ countries and predicting PM2.5 through an interactive dashboard.',
    categories: ['Data & BI', 'AI & Research'], status: 'Data science project', tags: ['Random Forest', 'Python', 'Streamlit'], featured: true, visual: 'air',
    problem: 'Global air-quality datasets need cleaning and interpretation before their patterns can support useful exploration.',
    approach: 'Prepared data, engineered features, evaluated a Random Forest model for PM2.5 prediction, and built a Streamlit interface for visual analysis.',
    outcome: 'An interactive exploration and prediction dashboard using data covering 174+ countries.',
    note: 'Model scores and a public demo link are awaiting verification. This is a project showcase, not a live air-quality monitoring service.',
    repo: 'https://github.com/Sakindu99/Global-Air-Pollution-Prediction-Model',
  },
  {
    id: 'edubridge', title: 'Learning is better together.', eyebrow: 'EDUBRIDGE · SOFTWARE DEVELOPMENT',
    description: 'A skill-sharing platform connecting learning progress, tutorials, and community interactions.',
    categories: ['Full Stack'], status: 'Full-stack project', tags: ['React', 'Spring Boot', 'MySQL'], featured: true, visual: 'learning',
    problem: 'Learners need a way to share progress, track completed tutorials, and interact around newly learned skills.',
    approach: 'Worked on creating, editing, and deleting learning progress updates and on likes, comments, and notifications. Used REST APIs with controllers, services, DTOs, database integration, and security.',
    outcome: 'A full-stack learning project demonstrating connected application layers and social learning workflows.',
  },
  {
    id: 'luminalearn', title: 'Unifying physical and online tuition.', eyebrow: 'LUMINALEARN · MERN FULL STACK',
    description: 'A tuition and institute management platform connecting QR attendance, fee payments, parent SMS alerts, and online learning.',
    categories: ['Full Stack'], status: 'Academic team project · Peradeniya', tags: ['MongoDB', 'Express.js', 'React', 'Node.js'], featured: false, visual: 'institute',
    problem: 'Tuition institutes need to coordinate physical classroom operations and online learning while keeping administrators, teachers, counter staff, students, and parents informed.',
    approach: 'Co-developed a MERN platform using React and Tailwind CSS, Node.js and Express APIs, and MongoDB. Connected five role-based dashboards with QR attendance and digital student IDs, counter payment records, SMS notifications, live classrooms, quizzes, and learning materials.',
    outcome: 'An academic application bringing institute administration and learning workflows into one platform, with parent oversight, student progress tracking, early-warning indicators, and a Gemini-powered assistant.',
    note: 'Developed by a four-member Group F team for CSC3213: Project in Computer Science I at the University of Peradeniya. Online card checkout is simulated, with SMS OTP verification. A production payment gateway or live deployment is not claimed.',
    repo: '',
  },
  {
    id: 'healthcare-bi', title: 'From operational data to insight.', eyebrow: 'HEALTHCARE DATA WAREHOUSE · ACADEMIC BI',
    description: 'Dimensional modelling, ETL, and reporting across appointments, patients, doctors, and billing.',
    categories: ['Data & BI'], status: 'Academic project', tags: ['SQL Server', 'SSIS', 'SSAS', 'Power BI'], featured: false, visual: 'warehouse',
    problem: 'Operational records across appointments and billing need a consistent analytical model.',
    approach: 'Designed facts and dimensions with a star schema, staging, lookups, and slowly changing dimensions including Type 2. Explored ETL, cube/reporting concepts, and interactive Power BI analysis.',
    outcome: 'An academic data warehouse and BI solution connecting data preparation, dimensional modelling, and reporting.',
    note: 'Academic work, not a live clinical system. No patient data is shown.',
  },
  {
    id: 'motor', title: 'Giving a motor a digital pulse.', eyebrow: 'SMART MOTOR MONITORING · IOT',
    description: 'ESP32 sensor monitoring and live telemetry with Firebase Realtime Database.',
    categories: ['IoT'], status: 'IoT project', tags: ['ESP32', 'Firebase', 'Arduino IDE'], featured: false, visual: 'motor',
    problem: 'Motor monitoring involves collecting and transmitting sensor readings from a connected physical system.',
    approach: 'Worked with ESP32, L298N, ACS712, MPU6050, and DHT11 components. Troubleshot sensor noise, wiring, firmware uploads, Arduino libraries, and Firebase SSL connectivity.',
    outcome: 'Explored sensor integration and real-time telemetry between an embedded device and Firebase.',
  },
  {
    id: 'smart-lms', title: 'Designing a clearer learning journey.', eyebrow: 'SMART LMS · SYSTEM DESIGN',
    description: 'Requirements, workflows, and interface concepts for a learning management system.',
    categories: ['Full Stack'], status: 'SRS & system-design project', tags: ['Requirements analysis', 'System design', 'UI/UX'], featured: false, visual: 'learning',
    problem: 'A learning management platform requires clearly defined user needs and connected learning workflows.',
    approach: 'Developed requirements analysis, learning management workflows, system-design concepts, and UI/UX considerations.',
    outcome: 'A software requirements and system-design project. A launched or production application is not claimed.',
  },
  {
    id: 'vision', title: 'Finding structure in an image.', eyebrow: 'COMPUTER VISION · EXPERIMENTS',
    description: 'Image processing experiments in edges, contours, and object counting.',
    categories: ['AI & Research'], status: 'Academic experiments', tags: ['Python', 'OpenCV', 'Image processing'], featured: false, visual: 'vision',
    problem: 'Counting and recognizing simple objects requires separating useful image structure from background noise.',
    approach: 'Explored preprocessing, thresholding, morphology, Canny edge detection, contour analysis, and coin/object detection and counting.',
    outcome: 'A collection of computer vision experiments and practical image-processing lessons.',
  },
  {
    id: 'mas-bi', title: 'Making operations easier to see.', eyebrow: 'MAS INTIMATES · BI & LOW-CODE',
    description: 'Sample tracking dashboards and a Folder Room application for everyday operational workflows.',
    categories: ['Enterprise', 'Data & BI'], status: 'Professional case study', tags: ['Power BI', 'Power Apps', 'Power Automate'], featured: false, visual: 'folder',
    problem: 'Operational spreadsheets and folder requests needed clearer visibility and more repeatable processes.',
    approach: 'Cleaned and structured Excel data for a Sample Room Sample Tracking Dashboard. Developed search, filtering, request views, edit/view/location controls, and pending-folder status in Power Apps. Worked on FI-date reminders and VBA value mapping.',
    outcome: 'Built reporting and internal application support for the Industrial Engineering department, including sample tracking, folder management, and repeatable data preparation.',
  },
];

export const experiences = [
  {
    company: 'AperionTech', discipline: 'Oracle Fusion Cloud & enterprise integrations',
    logo: {src: '/logos/aperiontech.png', width: 148, height: 152},
    officialTitle: 'Oracle Fusion Cloud Support Intern', dates: 'Oct–Nov 2026 · Internship', context: 'Professional experience',
    description: 'Bringing business requirements into the details of enterprise data, reporting, and integration.',
    bullets: [
      'Developed and troubleshot BI Publisher reports, parameterized SQL Data Models, RTF layouts, and dependent LOVs.',
      'Supported ERP and HCM reporting across finance, fixed assets, employee records, leave, and benefits workflows.',
      'Built and tested OIC flows using SOAP/REST, XML/JSON mapping, Stage File processing, database adapters, and fault handling.',
    ],
    tags: ['Oracle Fusion ERP/HCM', 'BI Publisher', 'OIC', 'SQL', 'OTBI'],
    details: [
      { title: 'Finance & fixed assets', text: 'Worked on receipt details, invoice/tax reporting, asset additions and retirements. Investigated joins, accounting fields, null handling, date filters, and report calculations, with MD50 technical documentation.' },
      { title: 'HCM reporting & dynamic parameters', text: 'Worked on employee, leave, benefits, and related HR reports. Configured legal-entity parameters and cascading LOVs, checked employee-specific dataset behavior, and validated RTF mappings.' },
      { title: 'Integration engineering', text: 'Configured Fusion/BI Publisher service calls, OIC transformations, Stage File write/read operations, for-each processing, and downstream REST/database operations. Worked on tracking, test payloads, local/global fault handling, and error logging in a development environment.' },
    ],
  },
  {
    company: 'MAS Intimates', discipline: 'Industrial engineering analytics & automation',
    logo: {src: '/logos/mas-intimates.png', width: 258, height: 201},
    officialTitle: 'Power BI Intern', dates: 'Aug 2025 – Jan 2026', context: 'Internship experience',
    description: 'Turning repeated operational tasks into practical tools for the Work-Study / MCI environment.',
    bullets: [
      'Built a Power BI Sample Room Sample Tracking Dashboard from cleaned and structured operational Excel data.',
      'Automated Capacity Unlock Sheet processing with Python; internal documentation reported about 30 days reduced to five working days.',
      'Developed a Folder Room Power App and worked on Power Automate reminders, VBA mapping, and KPI reporting.',
    ],
    tags: ['Python', 'Power BI', 'Power Apps', 'Power Automate', 'VBA'],
    details: [
      { title: 'From manual sheets to repeatable automation', text: 'Built and improved style-code-to-SMV mapping for Capacity Unlock Sheet processing. The reported duration change relates to this specific workflow. Presented the Python automation work at MAS Tech Wave and OPSCORE.' },
      { title: 'Tools for day-to-day operations', text: 'Created dashboard visibility for sample tracking and supported folder requests, inventory views, searching, filtering, and pending statuses in Power Apps. Automated FI-date reminders and supported repeatable reporting preparation.' },
    ],
  },
];

export const research = {
  title: 'Span-Level Hallucination Detection with Conformal Coverage Guarantees for Retrieval-Augmented Generation',
  conference: '8th IEEE International Conference on Advancements in Computing',
  status: 'Accepted · IEEE ICAC 2026',
  paperUrl: '',
  repoUrl: 'https://github.com/Sakindu99/TrustRAG',
  description: 'When an AI answer sounds convincing, is every part supported? My research investigates that question at the text-span level—connecting hallucination detection with calibrated uncertainty and selective decisions.',
  methods: ['ModernBERT & BIO tagging', 'Platt scaling', 'Split conformal prediction', 'Flag · Pass · Abstain'],
  evaluation: 'Evaluation examines span-level detection, calibration, and the tradeoff between coverage and abstention. Current challenges include distribution shift and calibration transfer across domains.',
  manuscriptTitle: 'Racing the Quantum Clock: A Systematic Review of Post-Quantum Cryptography Migration and the Harvest-Now-Decrypt-Later Threat',
  manuscriptDescription: 'A review of quantum threats, post-quantum standards, hybrid migration, crypto-agility, and implementation assurance. Research manuscript; publication and peer-review status are not claimed.',
  explorations: [
    { title: 'AI for Sri Lankan agriculture', description: 'Exploring agentic and edge AI for paddy disease detection, environmental reasoning, and yield optimization.' },
    { title: 'Human–AI decision systems', description: 'Exploring confidence estimation, feedback memory, intelligent recovery, and explainable decisions with people in the loop.' },
  ],
};

export interface EducationEntry {
  institution: string;
  shortName: string;
  kind: 'university' | 'school';
  status: 'Completed' | 'Currently pursuing';
  degree: string;
  specialization: string;
  description: string;
  formalTitle: string;
  enrollmentDate: string;
  logo: { src: string; width: number; height: number; style: 'wordmark' | 'seal' | 'crest' };
  results?: { qualification: string; grades: string; detail?: string }[];
}

export const education: EducationEntry[] = [
  { institution: 'Sri Lanka Institute of Information Technology', shortName: 'SLIIT', kind: 'university', status: 'Completed', degree: 'B.Sc. (Hons) in Information Technology', specialization: 'Specializing in Data Science', description: 'A foundation in statistics, machine learning, predictive modelling, databases, software engineering, and applied research.', formalTitle: '', enrollmentDate: '', logo: { src: '/logos/sliit-transparent.png', width: 640, height: 262, style: 'wordmark' } },
  { institution: 'University of Peradeniya', shortName: 'PERADENIYA', kind: 'university', status: 'Completed', degree: 'Computer Science degree', specialization: 'Faculty of Science', description: 'A completed Computer Science qualification, complementing my Data Science degree with a broader foundation in computing.', formalTitle: '', enrollmentDate: '', logo: { src: '/logos/peradeniya-transparent.png', width: 384, height: 351, style: 'seal' } },
  {
    institution: 'Kingswood College, Kandy', shortName: 'KINGSWOOD', kind: 'school', status: 'Completed',
    degree: 'Kingswood College, Kandy', specialization: 'Grade 1 to Advanced Level',
    description: 'My primary and secondary education, completed through G.C.E. Advanced Level in the Combined Mathematics stream.',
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
  { title: 'Tools & wider exploration', context: 'Tools, platform exposure & interests', items: ['Git / GitHub', 'VS Code', 'Visual Studio', 'SSMS', 'RStudio', 'AWS · exposure', 'Azure · exposure', 'Post-quantum cryptography', 'Agentic AI', 'Edge AI'] },
];

export const milestones = [
  { label: 'Research accepted', title: 'IEEE ICAC 2026', detail: 'Span-level hallucination detection for more trustworthy RAG.' },
  { label: 'A practical improvement', title: '30 days to 5', detail: 'About 30 days to five working days, as reported for the MAS automation workflow.' },
  { label: 'Sharing the work', title: 'Tech Wave & OPSCORE', detail: 'Presented Python automation work at MAS internal innovation events.' },
];

export const interests = [
  { title: 'Cricket', description: 'Virat Kohli, RCB, and the strategy behind an IPL squad.', icon: 'cricket' },
  { title: 'Formula 1', description: 'Race weekends, Silverstone, Barcelona, and the engineering in between.', icon: 'racing' },
  { title: 'Stories & play', description: 'Marvel worlds, gaming, and a good reason to explore new PC technology.', icon: 'gaming' },
  { title: 'Curiosity', description: 'Experimenting with software and learning by troubleshooting real systems.', icon: 'spark' },
];
