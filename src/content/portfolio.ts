/**
 * Public portfolio content, reviewed against the owner's research documents
 * and the public TrustRAG implementation on 8 December 2026.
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
  intro: 'I work on business reports, web applications, and Python tools that reduce manual spreadsheet work.',
  about: [
    'I’m Sakindu Nivein Rathnasiri, a Data Science graduate from SLIIT. I’m also studying Computer Science at the Faculty of Science, University of Peradeniya.',
    'I enjoy using technology to solve a problem or make an existing process easier. During my internship at MAS Intimates, I built Power BI dashboards, automated spreadsheet work with Python, and worked on apps for the Industrial Engineering department.',
    'At AperionTech, I gained experience with Oracle Fusion Cloud, including BI Publisher reports, SQL Data Models, HCM and Finance reporting, and Oracle Integration Cloud. My web projects include Diet Plan AI Agent, which connects a React interface to a FastAPI backend for meal planning.',
    'My final-year research project, TrustRAG, studies unsupported information in AI-generated answers. Within the team, my focus is evidence grounding: connecting parts of an answer to relevant sentences in the source documents so a reviewer can check them.',
    'Outside work and university, I enjoy trying new technologies and building personal projects. I learn a lot by testing ideas, debugging, and working out why something isn’t behaving as expected.',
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
  liveUrl?: string;
  stack?: string[];
  galleryCaption?: string;
  keepAbstractVisual?: boolean;
  screenshots?: ProjectImage[];
  walkthrough?: { title: string; body: string; images: ProjectImage[] }[];
}

export interface ProjectImage {
  name: string;
  src: string;
  thumbnail: string;
  alt: string;
  cover?: boolean;
}

function healthcareImage(file: string, name: string, alt: string, cover = false): ProjectImage {
  const src = `/projects/healthcare-dwbi/${file}`;
  return { name, src, thumbnail: src, alt, cover };
}

export const projects: Project[] = [
  {
    id: 'trustrag', title: 'Hallucination detection for RAG.', eyebrow: 'TRUSTRAG · APPLIED RESEARCH',
    description: 'TrustRAG highlights words in an AI answer that the source document may not support. My part of our final-year project helps reviewers find the sentences to check.',
    categories: ['AI & Research'], status: 'Accepted · IEEE ICAC 2026', tags: ['ModernBERT', 'RAG', 'Conformal prediction'], featured: true, visual: 'research',
    galleryCaption: 'In our prototype, you can try an example or enter a question, source document and AI answer. Adjust the coverage setting to see which decisions change. Previous checks stay in your browser.',
    screenshots: [
      { name: 'TrustRAG overview', cover: true, src: '/projects/trustrag/hero.webp', thumbnail: '/projects/trustrag/hero.webp', alt: 'TrustRAG homepage introducing checks against source documents and summarizing the team’s evaluation' },
      { name: 'Five steps from answer to evidence', src: '/projects/trustrag/workflow.webp', thumbnail: '/projects/trustrag/workflow-thumb.webp', alt: 'Five steps for comparing an answer with its source, highlighting spans, calibrating confidence, deferring uncertain cases and finding evidence' },
      { name: 'Choosing an example', src: '/projects/trustrag/interactive-demo.webp', thumbnail: '/projects/trustrag/interactive-demo-thumb.webp', alt: 'Three recorded examples for checking answers and summaries, with an option to enter your own text' },
      { name: 'A flagged claim and its source', src: '/projects/trustrag/hallucination-detection.webp', thumbnail: '/projects/trustrag/hallucination-detection-thumb.webp', alt: 'A cricket answer with the winning margin and venue highlighted, a confidence estimate and the conflicting source sentence' },
      { name: 'Evidence shortlisted for review', src: '/projects/trustrag/evidence-verification.webp', thumbnail: '/projects/trustrag/evidence-verification-thumb.webp', alt: 'A sentence grid showing an average shortlist of 4.6 sentences from 19.1 in the source document' },
      { name: 'Detection, coverage and calibration', src: '/projects/trustrag/performance.webp', thumbnail: '/projects/trustrag/performance-thumb.webp', alt: 'Three research summaries for answer-level F1, measured coverage and the change in calibration error' },
      { name: 'Confidence before and after calibration', src: '/projects/trustrag/calibration.webp', thumbnail: '/projects/trustrag/calibration-thumb.webp', alt: 'Reliability plot comparing model confidence with observed outcomes before and after calibration against a diagonal reference line' },
      { name: 'Target and observed coverage', src: '/projects/trustrag/conformal-coverage.webp', thumbnail: '/projects/trustrag/conformal-coverage-thumb.webp', alt: 'Six coverage targets from 60% to 95% with observed results and tolerance bands, including 88.1% at the 90% target' },
      { name: 'Simulated review under distribution shift', src: '/projects/trustrag/distribution-shift.webp', thumbnail: '/projects/trustrag/distribution-shift-thumb.webp', alt: 'Coverage over 19,713 spans with fixed and adaptive settings compared against the 90% target' },
      { name: 'Revisiting previous checks', src: '/projects/trustrag/history.webp', thumbnail: '/projects/trustrag/history-thumb.webp', alt: 'Browser-local history with search, filters, flagged claim counts and controls to reopen earlier checks' },
    ],
    problem: 'An answer can get most of a story right and still give the wrong score or venue. A single score for the whole answer leaves the reader to find the mistake. We wanted to show exactly which words need checking and where to look in the source.',
    approach: 'Our team used ModernBERT and BIO tagging to locate spans, then calibrated confidence on held-out data with Platt scaling. Split conformal prediction marks a span as supported (PASS), unsupported (FLAG) or uncertain (ABSTAIN) for review. For my component, Retrieval Attribution Alignment and Evidence Grounding, I compared sentence embeddings and natural language inference with word overlap. The demo uses word overlap to suggest source sentences and can withhold a match when evidence is weak.',
    outcome: 'Our paper “Span-Level Hallucination Detection with Conformal Coverage Guarantees for Retrieval-Augmented Generation” was accepted at IEEE ICAC 2026. On RAGTruth, the detector scored 0.7623 example-level F1. Calibration reduced expected calibration error from 0.2293 to 0.0644. Detection and coverage fell on RAGBench. In my separate evidence evaluation, the shortlist averaged 4.6 of 19.1 sentences per flagged span. We measured shortlist size, not time saved.',
    note: 'In a separate RAGBench simulation, we used gold labels as reviewer feedback. Adaptive conformal prediction raised coverage from 74.0% to 89.5%, but deferred 88.3% of spans for review. Coverage measures how often the prediction set includes the correct label for a detected span. It excludes missed spans and cannot guarantee that an individual answer is correct.',
    repo: 'https://github.com/Sakindu99/TrustRAG',
  },
  {
    id: 'oracle', title: 'Oracle Fusion reports and integrations.', eyebrow: 'APERIONTECH · ENTERPRISE SYSTEMS',
    description: 'Finance, fixed-asset, and HR reports in Oracle Fusion Cloud, with Oracle Integration Cloud (OIC) flows connecting applications.',
    categories: ['Enterprise'], status: 'Professional work · Development & testing', tags: ['Oracle Fusion', 'OIC', 'BI Publisher'], featured: true, visual: 'oracle',
    problem: 'Users needed reports with the right data and filters, while integrations had to move that data between business applications.',
    approach: 'I built and troubleshot SQL Data Models, RTF layouts, dependent LOVs, and SOAP/REST integrations. I worked with XML/JSON transformations, Stage File processing, database adapters, business identifiers, and fault handling.',
    outcome: 'I validated ERP and HCM reports, fixed mapping issues, and documented the implementations. The integrations were developed and tested in a development environment.',
    note: 'Client details are kept private. Some tasks were still in testing or limited by environment and database access; I’m not presenting them as production deployments.',
  },
  {
    id: 'mas-automation', title: 'Automating Capacity Unlock Sheets.', eyebrow: 'MAS INTIMATES · PYTHON AUTOMATION',
    keepAbstractVisual: true,
    galleryCaption: 'Original automation screenshots shared with permission. Login usernames and passwords have been blacked out. Select an image to enlarge it.',
    screenshots: [
      { name: 'SMV Mapping Script — Setup', src: '/projects/mas/automation/smv-mapping-setup.webp', thumbnail: '/projects/mas/automation/smv-mapping-setup-thumb.webp', alt: 'Python SMV mapping setup and helper functions with login credentials redacted' },
      { name: 'SMV Mapping Script — Processing', src: '/projects/mas/automation/smv-mapping-processing.webp', thumbnail: '/projects/mas/automation/smv-mapping-processing-thumb.webp', alt: 'Python code for matching variants and saving mapped SMV values' },
      { name: 'SMV Mapping — Execution Log', src: '/projects/mas/automation/smv-execution-log.webp', thumbnail: '/projects/mas/automation/smv-execution-log-thumb.webp', alt: 'Command prompt showing the SMV mapping script processing spreadsheet rows' },
      { name: 'Solution Availability Script — Setup', src: '/projects/mas/automation/solution-mapping-setup.webp', thumbnail: '/projects/mas/automation/solution-mapping-setup-thumb.webp', alt: 'Python solution availability mapping setup with login credentials redacted' },
      { name: 'Solution Availability — Processing', src: '/projects/mas/automation/solution-mapping-processing.webp', thumbnail: '/projects/mas/automation/solution-mapping-processing-thumb.webp', alt: 'Python solution lookup and Excel mapping logic' },
      { name: 'Solution Availability — Execution Log', src: '/projects/mas/automation/solution-execution-log.webp', thumbnail: '/projects/mas/automation/solution-execution-log-thumb.webp', alt: 'Command prompt output from the solution availability mapping script' },
      { name: 'Excel Output', src: '/projects/mas/automation/excel-output.webp', thumbnail: '/projects/mas/automation/excel-output-thumb.webp', alt: 'Excel worksheet after script execution and cloud data extraction' },
    ],
    description: 'During my MAS Intimates internship, I maintained and improved Python automation for Capacity Unlock Sheets, matching garment style codes with Standard Minute Values (SMVs).',
    categories: ['Enterprise', 'Data & BI'], status: 'Professional case study', tags: ['Python', 'Excel', 'Workflow automation'], featured: true, visual: 'automation',
    problem: 'Processing Capacity Unlock Sheets and mapping style codes to SMV values took repeated manual spreadsheet work.',
    approach: 'I maintained and enhanced an existing automation solution, improving Python scripts for data extraction, processing, and SMV matching. This helped reduce repetitive spreadsheet work for the Industrial Engineering team.',
    outcome: 'My internship report documents a reduction in manual report preparation from approximately 30 days to five working days for this workflow. I presented the automation at MAS Tech Wave and OPSCORE.',
    stack: ['Python', 'Pandas', 'Excel', 'Data Processing', 'Process Automation'],
    note: 'These timings refer only to this workflow, not overall productivity.',
  },
  {
    id: 'diet-plan', title: 'AI-assisted meal planning.', eyebrow: 'DIET PLAN AI AGENT · FULL STACK',
    description: 'A university group project for meal planning, nutrition questions, and daily food tracking, built with React, FastAPI, and three specialized AI agents.',
    categories: ['Full Stack', 'AI & Research'], status: 'Software project · Public repository', tags: ['React', 'FastAPI', 'MongoDB'], featured: true, visual: 'diet',
    problem: 'We wanted users to plan meals, understand nutritional information, and keep track of their eating habits in one place, using their dietary preferences, fitness goals, and profiles.',
    approach: 'The React frontend connects to a Python FastAPI backend through REST APIs. A coordinator routes questions to the Nutrition Calculator, Recipe Finder, and Diet Tracker agents, then combines their responses. MongoDB stores profiles, meal plans, nutrition logs, and chat history, with JWT authentication for user accounts.',
    outcome: 'The app brings together personalized meal planning, AI nutrition chat, recipe recommendations, and calorie and macronutrient analysis. Users can manage their profiles, log daily meals, and track their progress. The group project’s source code is public on GitHub.',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'MongoDB', 'REST APIs', 'JWT', 'AI agent orchestration'],
    screenshots: [
      { name: 'Dashboard overview', src: '/projects/diet-plan/dashboard.webp', thumbnail: '/projects/diet-plan/dashboard-thumb.webp', alt: 'Demo dashboard with nutrition summary cards and shortcuts to chat, meal planning, progress, and recipes' },
      { name: 'AI Nutrition Assistant', src: '/projects/diet-plan/assistant.webp', thumbnail: '/projects/diet-plan/assistant-thumb.webp', alt: 'Nutrition assistant with nutrition analysis, recipe and tracking options, suggested questions, and a chat input' },
      { name: 'Daily food tracking', src: '/projects/diet-plan/food-log.webp', thumbnail: '/projects/diet-plan/food-log-thumb.webp', alt: 'Daily food log with Add Meal and AI analysis controls, calories, protein, carbohydrates, fats, and fiber' },
      { name: 'Profile and dietary preferences', src: '/projects/diet-plan/preferences.webp', thumbnail: '/projects/diet-plan/preferences-thumb.webp', alt: 'Profile setup form with activity level and dietary preference checkboxes' },
      { name: 'Sign in', src: '/projects/diet-plan/login.webp', thumbnail: '/projects/diet-plan/login-thumb.webp', alt: 'Sign-in screen with email and password fields beside a food photograph' },
    ],
    repo: 'https://github.com/Sakindu99/Diet-Plan-AI-Agent',
  },
  {
    id: 'aqi', title: 'Global air quality prediction.', eyebrow: 'GLOBAL AQI · DATA SCIENCE',
    description: 'A university group project comparing Linear Regression and Random Forest to predict PM2.5 AQI from pollutant and country data, with an interactive Streamlit app.',
    categories: ['Data & BI', 'AI & Research'], status: 'Data science project', tags: ['Random Forest', 'Python', 'Streamlit'], featured: true, visual: 'air',
    problem: 'Our group worked with approximately 23,463 air-quality records covering 174 countries. Missing location data and target-related columns needed attention before we could model PM2.5 AQI values.',
    approach: 'We removed 428 rows with missing country or city values, excluded the high-cardinality city field, and one-hot encoded country. We removed overall AQI and category columns to prevent target leakage, then compared Linear Regression with Random Forest using an 80/20 train/test split. Pollutant distributions and a correlation heatmap supported exploratory analysis; the heatmap is not a list of training features.',
    outcome: 'The report gives Random Forest test-set scores of R² 0.7152, MAE 16.06, and RMSE 30.17. R² measures explained variance, not classification accuracy. Our Streamlit app lets users enter country and pollutant AQI values, view PM2.5 AQI predictions, and compare model outputs.',
    stack: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'Streamlit', 'Matplotlib', 'Seaborn'],
    galleryCaption: 'Application screens and analysis figures extracted from our project report. Gauge and bar-chart values are example predictions, not evaluation scores. Select an image to enlarge it.',
    screenshots: [
      { name: 'PM2.5 AQI prediction gauges', src: '/projects/aqi/prediction-gauges.webp', thumbnail: '/projects/aqi/prediction-gauges-thumb.webp', alt: 'Random Forest and Linear Regression gauges showing example PM2.5 AQI predictions of 175.6 and 117.5' },
      { name: 'Model predictions and input summary', src: '/projects/aqi/model-comparison.webp', thumbnail: '/projects/aqi/model-comparison-thumb.webp', alt: 'Bar chart comparing model predictions with the supplied country and pollutant AQI inputs' },
      { name: 'Streamlit pollutant inputs', src: '/projects/aqi/pollutant-inputs.webp', thumbnail: '/projects/aqi/pollutant-inputs-thumb.webp', alt: 'Streamlit sidebar with country selection, CO, ozone and NO2 AQI controls, and the prediction button' },
      { name: 'Random Forest feature importance', src: '/projects/aqi/feature-importance.webp', thumbnail: '/projects/aqi/feature-importance-thumb.webp', alt: 'Top ten Random Forest feature importances, led by country India, CO AQI and ozone AQI' },
      { name: 'Exploratory correlation heatmap', src: '/projects/aqi/correlation-heatmap.webp', thumbnail: '/projects/aqi/correlation-heatmap-thumb.webp', alt: 'Exploratory correlation matrix for overall AQI and four pollutant AQI values, separate from training feature selection' },
      { name: 'Pollutant AQI distributions', src: '/projects/aqi/pollutant-distributions.webp', thumbnail: '/projects/aqi/pollutant-distributions-thumb.webp', alt: 'Four histograms showing the distributions of CO, ozone, NO2 and PM2.5 AQI values' },
    ],
    repo: 'https://github.com/Sakindu99/Global-Air-Pollution-Prediction-Model',
  },
  {
    id: 'luminalearn', title: 'LuminaLearn', eyebrow: 'Full Stack Web Application / Education Technology',
    description: 'LuminaLearn brings student registration, courses, attendance, payments, user accounts and analytics together for tuition centers and other educational institutions.',
    categories: ['Full Stack'], status: 'Institute Management and Learning Platform', tags: ['MongoDB', 'Express.js', 'React', 'Node.js'], featured: false, visual: 'institute',
    problem: 'When tuition centers keep attendance on paper and payments in separate spreadsheets, staff have to cross-check several records to see who enrolled, attended class or paid their fees.',
    approach: 'Our team used React, Tailwind CSS, Node.js, Express and MongoDB to build dashboards for administrators, teachers, counter staff, students and parents. Administrators can assign students to courses, review bank slips, record counter payments and check settlement status. They can also look up attendance by date or scan a student’s QR card.',
    outcome: 'The dashboard shows recent registrations, student and teacher counts, active courses, attendance and revenue. Staff can filter reports by instructor or class mode, manage user roles and access SMS settings. The public site describes class schedules, quizzes, learning materials and automated SMS alerts. Our university project also included live classrooms, progress tracking, early warnings and a Gemini-powered assistant.',
    note: 'I co-developed LuminaLearn as part of the four-member Group F team for CSC3213, Project in Computer Science I, at the University of Peradeniya. The public site credits Thanuka Vishal as Lead Developer. Online card checkout is simulated in our university project and uses an SMS verification code.',
    repo: '',
    liveUrl: 'https://luminalearn.edu.lk/',
    galleryCaption: 'The first two images show the public site. The rest show the administrator’s view, with private details hidden. Select an image to enlarge it.',
    screenshots: [
      { name: 'LuminaLearn overview', cover: true, src: '/projects/luminalearn/hero.webp', thumbnail: '/projects/luminalearn/hero-thumb.webp', alt: 'Landing page with the institute management suite and a demo request button' },
      { name: 'Platform features', src: '/projects/luminalearn/features.webp', thumbnail: '/projects/luminalearn/features-thumb.webp', alt: 'Public overview of courses, QR attendance, fees, analytics, role-based portals and SMS alerts' },
      { name: 'Administrator dashboard', src: '/projects/luminalearn/admin-dashboard.webp', thumbnail: '/projects/luminalearn/admin-dashboard-thumb.webp', alt: 'Student, staff and course totals above registration trends and fee collection charts' },
      { name: 'Course directory', src: '/projects/luminalearn/courses.webp', thumbnail: '/projects/luminalearn/courses-thumb.webp', alt: 'Course cards with instructor details hidden and filters for online and in-person classes' },
      { name: 'Attendance and QR scanning', src: '/projects/luminalearn/attendance.webp', thumbnail: '/projects/luminalearn/attendance-thumb.webp', alt: 'Student search, live QR scanning, daily attendance logs and attendance history' },
      { name: 'Course payments', src: '/projects/luminalearn/payments.webp', thumbnail: '/projects/luminalearn/payments-thumb.webp', alt: 'Payment history with settlement status, transaction filters and a counter payment option' },
      { name: 'Institute analytics', src: '/projects/luminalearn/analytics.webp', thumbnail: '/projects/luminalearn/analytics-thumb.webp', alt: 'Instructor and class mode filters above lesson, attendance, teaching hours, enrollment and revenue indicators' },
      { name: 'User roles and access', src: '/projects/luminalearn/user-management.webp', thumbnail: '/projects/luminalearn/user-management-thumb.webp', alt: 'Student and parent accounts with grade and role controls and identifying details hidden' },
      { name: 'Enrollments and bank slips', src: '/projects/luminalearn/enrollments.webp', thumbnail: '/projects/luminalearn/enrollments-thumb.webp', alt: 'Course enrollments with student details hidden and tabs for reviewing bank deposit slips' },
    ],
  },
  {
    id: 'healthcare-bi', title: 'Healthcare Data Warehouse & Business Intelligence', eyebrow: 'ACADEMIC PROJECT · DATA ENGINEERING & BI',
    description: 'I built a SQL Server warehouse with SSIS and used SSAS and Power BI to explore appointments, billing and transaction processing times by procedure.',
    categories: ['Data & BI'], status: 'IT3021 · Data Warehousing and Business Intelligence', featured: false, visual: 'warehouse',
    tags: ['SQL Server', 'SSIS', 'SSAS', 'Power BI', 'ETL', 'Dimensional Modelling'],
    problem: 'Which procedures accounted for the most processing hours? Did the pattern change by doctor or month? The appointment file alone couldn’t answer either question. The procedure, doctor and billing details were in separate files.',
    approach: 'I worked on this in two connected university assignments. First I built the warehouse and its loading process. Then I created a cube, explored it in Excel and built four Power BI reports.',
    walkthrough: [
      {
        title: 'Connecting five source files',
        body: 'I matched the patient and doctor IDs in Appointment.csv to Patient.csv and Doctor.csv. Billing.csv supplied the financial records. The fifth file, MedicalProcedure.txt, used tabs instead of commas and linked each procedure to an appointment by ID.',
        images: [
          healthcareImage('01-architecture-data-to-insights.webp', 'From source files to the warehouse', 'Architecture diagram showing source records moving through staging, validation and transformation into the warehouse'),
        ],
      },
      {
        title: 'Designing the star schema',
        body: 'I put FactAppointment at the center of the model. It holds the billing amount, creation and completion times, and processing hours. I kept AppointmentID to trace a record back to its source. Foreign keys link each fact to the surrogate primary keys in DimPatient, DimDoctor, DimProcedure and DimDate. That lets one query group the same measures by specialty, procedure or month.',
        images: [
          healthcareImage('02-healthcare-star-schema.webp', 'SQL Server star schema', 'FactAppointment linked to the patient, doctor, procedure and date dimensions by four foreign keys'),
        ],
      },
      {
        title: 'Staging and loading with SSIS',
        body: 'In Healthcare_Staging.dtsx, I used Flat File Sources to load the five files into staging tables. I checked for missing values and NULLs in SQL, removed duplicates and checked the table relationships. In Healthcare_DW.dtsx, I mapped the staged columns to warehouse tables using OLE DB sources and destinations.',
        images: [
          healthcareImage('04-ssis-staging-workflow.webp', 'Five staging tasks in SSIS', 'Control flow loading doctors, billing, appointments, procedures and patients in sequence'),
        ],
      },
      {
        title: 'Keeping patient history',
        body: 'If a patient’s email changes, an older appointment should still point to the version on file at the time. I used the SSIS Slowly Changing Dimension transformation for Type 2 history in DimPatient. StartDate and EndDate mark when each version applied, and IsCurrent identifies the latest one.',
        images: [
          healthcareImage('03-patient-scd-type2-flow.webp', 'Patient history in SSIS', 'Slowly Changing Dimension transformation with update and insert paths for patient versions'),
        ],
      },
      {
        title: 'Measuring transaction time',
        body: 'A completion time can arrive after the appointment row has been loaded. My AccumulatingFactTable package read the TxnCompletionUpdates CSV, converted the timestamps and used a Lookup to find the existing fact. A Derived Column calculated the hour difference with DATEDIFF, and an OLE DB Command updated the row. This let me compare processing hours without counting the same appointment twice.',
        images: [
          healthcareImage('05-accumulating-fact-update.webp', 'Updating an appointment on completion', 'Flat File Source, Data Conversion, Lookup, Derived Column and OLE DB Command in the update flow'),
        ],
      },
      {
        title: 'Building the SSAS cube',
        body: 'I connected SQL Server Analysis Services to the warehouse in Data Source Designer. I defined the fact and dimension relationships in a Data Source View, then used the cube wizard to select the measures and dimensions. Excel could now query the cube directly through PivotTables.',
        images: [
          healthcareImage('06-ssas-cube-model.webp', 'SSAS Data Source View', 'Cube source diagram with transaction timestamps and processing hours in the appointment fact table'),
        ],
      },
      {
        title: 'Exploring the cube in Excel',
        body: 'I rolled monthly processing hours up to quarters and years, then drilled down to see which days contributed to a total. To isolate one procedure, I sliced the cube by procedure name. I diced it further by combining that filter with year and doctor specialization. Pivoting the view put specialties side by side, with a row for each year.',
        images: [
          healthcareImage('07-olap-rollup.webp', 'Quarterly processing hours', 'Excel PivotTable and chart comparing transaction hours by specialty for the first quarter of 2020'),
          healthcareImage('08-olap-drilldown.webp', 'From quarter to day', 'Excel PivotTable expanded from year and quarter to month and day of the week by specialty'),
        ],
      },
      {
        title: 'Comparing doctors and procedures in Power BI',
        body: 'My first report put doctors in rows and months in columns so I could compare counts across periods. In the second, I plotted total transaction processing hours by procedure. Slicers for doctor name and specialization let me check whether the same procedures still accounted for the most hours within a smaller group.',
        images: [
          healthcareImage('09-powerbi-doctor-month-matrix.webp', 'Doctor and month matrix', 'Power BI matrix with doctors down the rows, months across the columns and totals for each'),
          healthcareImage('10-powerbi-procedure-time-slicers.webp', 'Processing hours by procedure', 'Bar chart of total transaction hours by procedure with slicers for doctor name and specialization', true),
        ],
      },
      {
        title: 'Drill-down and drill-through',
        body: 'In the third report, I could drill down from a procedure’s Amount Count to see the breakdown by doctor specialization in the same visual. The fourth report used a monthly bar chart and a weekday pie chart. Right-clicking a data point and choosing drill-through opened a separate detail page with the selection applied. For example, the February view breaks down counts by doctor, weekday and specialty.',
        images: [
          healthcareImage('11-powerbi-procedure-drilldown.webp', 'Drilling down by procedure', 'Power BI chart of the Amount Count measure by procedure before expanding to doctor specialization'),
          healthcareImage('12-powerbi-appointment-drillthrough.webp', 'Monthly and weekday summaries', 'Monthly appointment counts in a bar chart and the Amount Count measure by weekday in a pie chart'),
          healthcareImage('13-powerbi-drillthrough-detail.webp', 'February drill-through detail', 'Three detail matrices for February showing counts by doctor, weekday and specialization'),
        ],
      },
    ],
    outcome: 'The most useful design decision was keeping both timestamps on the appointment fact. I could compare the number of appointments with the hours their transactions took to process, using the same doctor, date and procedure filters.',
    note: 'I used a healthcare-style dataset for coursework. For a larger, regularly updated dataset, I’d automate more validation checks and add monitoring for incremental loads.',
  },
  {
    id: 'motor', title: 'Sensor-based motor monitoring.', eyebrow: 'SMART MOTOR MONITORING · IOT',
    description: 'An ESP32 project that collects motor sensor readings and sends them to Firebase Realtime Database for monitoring.',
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
    id: 'mas-bi', title: 'Sample Room Production Tracking Dashboard', eyebrow: 'MAS INTIMATES · POWER BI',
    galleryCaption: 'Anonymized project screenshot shared with company permission. Names and identifying codes have been replaced with dummy text; the dashboard layout and colors are preserved. Select the image to enlarge it.',
    screenshots: [
      { name: 'Sample Room Dashboard', src: '/projects/mas/sample-room/dashboard.webp', thumbnail: '/projects/mas/sample-room/dashboard-thumb.webp', alt: 'Sample Room Power BI dashboard with production status tables, filters and summary charts; names and identifying codes replaced with dummy text' },
    ],
    description: 'My main internship project: a Power BI dashboard for tracking sample production, reviewing progress, and identifying pending work without checking several Excel sheets.',
    categories: ['Enterprise', 'Data & BI'], status: 'Main internship project', tags: ['Power BI', 'Excel', 'Data Visualization'], featured: true, visual: 'folder',
    problem: 'Sample production information was spread across spreadsheets, making it difficult to see the overall status and identify delays.',
    approach: 'I connected Excel data to Power BI, cleaned and transformed the records, modeled the data, and built interactive visualizations and filters for sample status and performance information.',
    outcome: 'The dashboard helped the Industrial Engineering team review pending and completed samples, monitor production progress, and identify delays. It was the main project highlighted in my internship report.',
    stack: ['Microsoft Power BI', 'Microsoft Excel', 'Data Cleaning', 'Data Transformation', 'Data Modeling', 'Data Visualization'],
  },
  {
    id: 'mas-folder-app', title: 'Folder Room Request Management App', eyebrow: 'MAS INTIMATES · MICROSOFT POWER APPS',
    galleryCaption: 'These app screens use sample names and folder IDs for privacy. Select an image to enlarge it.',
    screenshots: [
      { name: 'Home and Search', src: '/projects/mas/folder-app/home.webp', thumbnail: '/projects/mas/folder-app/home-thumb.webp', alt: 'Folder library with machine type, finish, trim, cut width and folder type filters beside searchable records; sample names and folder IDs' },
      { name: 'Folder Request Form', src: '/projects/mas/folder-app/request-form.webp', thumbnail: '/projects/mas/folder-app/request-form-thumb.webp', alt: 'Folder request form with style, machine, material and date fields and a Submit button' },
      { name: 'Request List', src: '/projects/mas/folder-app/request-list.webp', thumbnail: '/projects/mas/folder-app/request-list-thumb.webp', alt: 'Folder request list with selectable records; sample customer names' },
      { name: 'Pending Requests', src: '/projects/mas/folder-app/pending-list.webp', thumbnail: '/projects/mas/folder-app/pending-list-thumb.webp', alt: 'Pending folder requests with record navigation; sample customer names and folder IDs' },
      { name: 'Completed Requests', src: '/projects/mas/folder-app/completed-list.webp', thumbnail: '/projects/mas/folder-app/completed-list-thumb.webp', alt: 'Completed folder records with detail navigation; sample customer names and folder IDs' },
      { name: 'Navigation Screen', cover: true, src: '/projects/mas/folder-app/navigation.webp', thumbnail: '/projects/mas/folder-app/navigation-thumb.webp', alt: 'Power Apps navigation with Folder Library, Folder Request, Request List, Pending List and Completed List buttons' },
    ],
    description: 'A Power Apps application for submitting folder requests, searching records, and checking progress, with Power Automate email notifications for new requests.',
    categories: ['Enterprise'], status: 'Internship project', tags: ['Power Apps', 'Power Automate', 'Workflow Automation'], featured: false, visual: 'folder',
    problem: 'Manual folder requests made it difficult to keep track of submissions, status updates, and completed folder information.',
    approach: 'I designed the screens, request form, and record views, connected the relevant data, and integrated Power Automate email notifications. The app included a searchable folder library, filters, folder details, and separate request, pending, and completed lists. Completed folder information was added to a master list for later lookup.',
    outcome: 'The application gave the Industrial Engineering team a more organized way to submit, track, and review folder requests, reducing reliance on manual communication.',
    stack: ['Microsoft Power Apps', 'Microsoft Power Automate', 'Low-Code Development', 'Workflow Automation'],
  },
  {
    id: 'mas-folder-inventory', title: 'Folder Room Inventory Dashboard', eyebrow: 'MAS INTIMATES · BUSINESS INTELLIGENCE',
    galleryCaption: 'The material codes, part numbers and financial total shown here are examples. Select the image to enlarge it.',
    screenshots: [
      { name: 'Folder Room Inventory Dashboard', src: '/projects/mas/folder-inventory/dashboard.webp', thumbnail: '/projects/mas/folder-inventory/dashboard-thumb.webp', alt: 'Power BI inventory dashboard with part names, stock and reorder levels, filters and a stock chart; sample codes and financial total' },
    ],
    description: 'A Power BI dashboard bringing together machine-related part details, stock levels, and reorder information for the Folder Room team.',
    categories: ['Enterprise', 'Data & BI'], status: 'Internship project', tags: ['Power BI', 'Data Modeling', 'Data Visualization'], featured: false, visual: 'warehouse',
    problem: 'The team needed a clearer way to review inventory and parts used for machine maintenance.',
    approach: 'I prepared and modeled the source data, then built inventory tables, charts, and filters in Power BI to review part details, stock levels, and reorder information.',
    outcome: 'The dashboard made inventory and part-level information easier to access and review alongside day-to-day machine maintenance needs.',
    stack: ['Microsoft Power BI', 'Data Analysis', 'Data Modeling', 'Data Visualization'],
  },
];

export const experiences = [
  {
    company: 'AperionTech', discipline: 'Oracle Fusion Cloud & enterprise integrations',
    logo: {src: '/logos/aperiontech.png', width: 148, height: 152},
    officialTitle: 'Oracle Fusion Cloud Support Intern', dates: 'Oct to Nov 2026 · Internship', context: 'Professional experience',
    description: 'I worked on business reports in Oracle Fusion Cloud and tested integrations between applications.',
    bullets: [
      'Developed and troubleshot BI Publisher reports, SQL Data Models with user-selected parameters, RTF layouts, and dependent lists of values (LOVs).',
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
    officialTitle: 'Power BI Intern', dates: 'Aug 2025 to Jan 2026', context: 'Internship experience',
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
  projectTitle: 'TrustRAG: Span-Level Calibrated Hallucination Detection for Retrieval-Augmented Generation',
  title: 'Span-Level Hallucination Detection with Conformal Coverage Guarantees for Retrieval-Augmented Generation',
  conference: '8th IEEE International Conference on Advancements in Computing',
  authors: ['Samadhi Rathnayake', 'Wimukthi Gunarathna', 'Sadini Wanniarachchi', 'Sakindu Rathnasiri', 'Sivakumar Ranya'],
  status: 'Accepted · IEEE ICAC 2026',
  paperUrl: '',
  repoUrl: 'https://github.com/Sakindu99/TrustRAG',
  description: 'AI answers can sound convincing even when the source documents do not support them. This can happen in Retrieval-Augmented Generation (RAG), where an AI uses retrieved documents to answer a question. Our research identifies parts of an answer that need checking and studies how much confidence to place in those warnings.',
  focusIntro: 'TrustRAG is our collaborative final-year project at SLIIT. My focus is evidence grounding: matching parts of an answer with relevant source sentences so a reviewer can investigate the prediction.',
  methods: ['ModernBERT & BIO tagging', 'Platt scaling', 'Split conformal prediction', 'Flag · Pass · Abstain'],
  scope: 'The university project has four components: span detection, calibration and conformal prediction, error explanation, and retrieval attribution. The original plan also proposed bounded verification within the explanation component. Our ICAC paper reports the detection and calibration study, including conformal prediction and tests on a different dataset. It does not report the results of all four components.',
  workflow: [
    'The system takes a question, retrieved context, and an AI-generated answer. A ModernBERT token classifier examines the answer. BIO tags mark the beginning, inside, and outside of predicted spans, helping locate the words that may be unsupported. A single score for the whole answer cannot show this detail.',
    'Token probabilities are averaged into a score for each predicted span. Platt scaling adjusts these scores using held-out calibration data, so we can compare confidence with observed correctness. Split conformal prediction then returns a set of possible labels at a chosen risk level.',
  ],
  decisions: 'FLAG means the set contains only the unsupported label. PASS means it contains only the supported label. ABSTAIN means both labels, or neither, remain, so the span is left for review. A PASS is not a guarantee that the entire answer is correct.',
  contribution: [
    'My assigned component is Component 4: Retrieval Attribution Alignment and Evidence Grounding. I investigate which sentences in the retrieved documents can help someone check an answer span. Evidence may support a statement, contradict it, or be missing.',
    'I developed a pipeline that splits retrieved context into sentences and compares them with answer spans and their surrounding sentences. The offline experiments compare sentence embeddings and natural language inference (NLI) with simpler word-overlap methods. They also examine disagreements between the detector and the evidence assessment, and whether the quoted evidence actually comes from the supplied context.',
    'The demo uses a lightweight word-overlap scorer and can withhold an attribution when evidence is weak. The neural comparisons and attribution evaluations are recorded separately in the repository. Combining evidence with detection did not show a reliable improvement over the detector alone. These are Component 4 findings, separate from the conference results below.',
  ],
  findingsIntro: 'These four findings come from our joint ICAC paper’s detection and calibration experiments.',
  findings: [
    { title: 'Detection on RAGTruth', text: 'ModernBERT achieved an example-level F1 of 0.7623 on the test set, compared with 0.7607 for the similarly sized LettuceDetect base model. F1 balances precision and recall. The difference was within variation across training runs, so we report this as a competitive reproduction on a free-tier GPU.' },
    { title: 'Confidence calibration', text: 'Platt scaling reduced predicted-span expected calibration error (ECE) from 0.2293 to 0.0644, about 71.9%. A constant predictor that ignores the input scored 0.0601, so lower ECE alone does not establish better hallucination detection. Calibration changes how confidence is expressed, not the detector’s ability to rank spans.' },
    { title: 'Coverage and abstention', text: 'At a 90% target, measured RAGTruth coverage was 88.08%. The target lay within the reported 95% bootstrap interval of 85.3% to 90.1%. About 48% of predicted spans led to abstention. Coverage measures how often the prediction set contains the correct span label, including sets that leave a decision open for review.' },
    { title: 'Transfer to RAGBench', text: 'Example-level F1 fell to 0.1861 on this different dataset. In the question-grouped comparison, coverage was 73.98% against a 90% target. Refitting the calibration layer on 25 labelled target responses brought mean coverage to 90.36% across draws containing both classes. This restored average coverage in that protocol, not the underlying detection accuracy or a guarantee for every draw.' },
  ],
  limitations: [
    'Finding exact character boundaries remains difficult. Strict span-exact F1 was 0.1485. The conformal guarantee applies only to predicted spans under the method’s assumptions, including calibration and future data being exchangeable, or statistically comparable. It does not cover spans the detector missed.',
    'RAGTruth and RAGBench also use different annotation methods, so the transfer result reflects more than a change of subject matter. The ICAC study did not measure whether abstention saves reviewers time. Better span boundaries, matched annotations across datasets, and studies of human review costs remain useful next steps.',
  ],
  significance: 'For me, a useful warning should give someone a place to start checking. Highlighting a questionable phrase, showing the relevant source text, and leaving uncertain cases for review could make AI answers easier to investigate. The research measures parts of that process; it does not guarantee that every answer is correct.',
  explorations: [
    { title: 'AI for Sri Lankan agriculture', description: 'I’m exploring agentic and edge AI for paddy disease detection, environmental reasoning, and yield optimization in Sri Lanka.' },
    { title: 'Human and AI decision making', description: 'I’m interested in how confidence estimates, feedback, and explanations can help people review AI suggestions and recover from errors.' },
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
  { label: 'Accepted paper', title: 'IEEE ICAC 2026', detail: 'Our team’s paper on span-level hallucination detection for RAG was accepted.' },
  { label: 'MAS automation', title: '30 days to 5', detail: 'Reported for the Capacity Unlock Sheet workflow at MAS: about 30 days down to five working days.' },
  { label: 'Internal presentations', title: 'Tech Wave & OPSCORE', detail: 'I presented my Python automation work at MAS Tech Wave and OPSCORE.' },
];

export const interests = [
  { title: 'Cricket', description: 'I follow Virat Kohli and RCB. Part of the fun of watching the IPL is seeing how teams change their plans as a match unfolds.', icon: 'cricket' },
  { title: 'Formula 1 & cars', description: 'I follow Formula 1, enjoy the Silverstone and Barcelona race weekends, and like learning about the engineering behind the cars. I’m also into BMWs and sporty cars.', icon: 'racing' },
  { title: 'Gaming & Marvel', description: 'I enjoy Marvel, gaming, and keeping up with new PC technology.', icon: 'gaming' },
  { title: 'Personal projects', description: 'When I’m curious about a new tool, I build something small with it to see how it works.', icon: 'spark' },
];
