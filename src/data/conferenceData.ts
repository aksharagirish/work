export const REGISTRATION_URL = 'https://mathcon.vercel.app';
export const CONVENOR_EMAIL = 'tpandit@cusat.ac.in';
export const CONFERENCE_EMAIL = 'icmpqc2027@gmail.com';

export const HERO_IMAGE = '/src/assets/images/hero_quantum_lattice_1798435235683.jpg';
export const ABOUT_IMAGE = '/src/assets/images/about_topology_sculpture_1798435237087.jpg';
export const INDUSTRY_IMAGE = '/src/assets/images/industry_matrix_band_1798435237602.jpg';
export const QUANTUM_IMAGE = '/src/assets/images/quantum_computing_core_1798521774270.jpg';
export const MODELLING_IMAGE = '/src/assets/images/math_modelling_surface_1798521775687.jpg';
export const PQC_PRISM_IMAGE = '/src/assets/images/pqc_lattice_prism_1798521773463.jpg';

export interface HighlightItem {
  value: string;
  label: string;
}

export const HIGHLIGHTS: HighlightItem[] = [
  { value: '6', label: 'Days' },
  { value: '2', label: 'Institutions' },
  { value: '11', label: 'Research Topics' },
  { value: 'International', label: 'Experts' },
];

export const MATHEMATICAL_FOUNDATIONS = [
  'Linear Algebra',
  'Abstract Algebra',
  'Fuzzy Logic',
  'Functional Analysis',
  'Probability Theory',
  'Numerical Methods',
];

export const APPLICATION_DOMAINS = [
  'Industrial Control Systems (ICS/SCADA)',
  'Internet of Things (IoT)',
  'Smart Grids',
  'Cloud & Edge Networks',
  'Automated Manufacturing',
];

export interface InstitutionProfile {
  code: string;
  shortName: string;
  name: string;
  role: string;
  description: string[];
  bullets?: string[];
  highlightMeta: string;
  logoSrc?: string;
  logoAlt?: string;
  campusImageSrc?: string;
  campusImageAlt?: string;
}

export const INSTITUTIONS: InstitutionProfile[] = [
  {
    code: 'A',
    shortName: 'GRI, Dindigul',
    name: 'The Gandhigram Rural Institute (GRI)',
    role: 'Deemed to be University · Workshop Host (22–24 Feb 2027)',
    highlightMeta: 'Founded 1956 · NAAC ‘A’ Grade',
    description: [
      'Founded in 1956 by Dr. G. Ramachandran and Dr. T. S. Soundaram Ramachandran based on Mahatma Gandhi’s Nai Talim philosophy.',
      'The institute pioneers rural higher education by organically integrating teaching, research, and extension.',
      'Conferred Deemed University status by UGC in 1976 and accredited with NAAC ‘A’ Grade.',
    ],
  },
  {
    code: 'B',
    shortName: 'CUSAT, Kochi',
    name: 'Cochin University of Science and Technology (CUSAT)',
    role: 'University Host · Conference Host (25–27 Feb 2027)',
    highlightMeta: 'Constituted 1971 · Government of Kerala',
    description: [
      'Constituted in 1971 by an Act of the Government of Kerala.',
      'A premier world-ranking university dedicated to advanced studies and cutting-edge research in applied sciences, engineering, and technology.',
      'Consistently featured in Times Higher Education World Rankings, QS World Rankings, and NIRF rankings of India.',
    ],
  },
  {
    code: 'C',
    shortName: 'CMMQC, GRI',
    name: 'Centre for Mathematical Modelling and Quantum Computing (CMMQC)',
    role: 'Organizing Centre · In association with Dept. of Mathematics, GRI',
    highlightMeta: 'Interdisciplinary Research Centre',
    description: [
      'A specialized research centre at The Gandhigram Rural Institute, functioning in association with the Department of Mathematics.',
      'Drives global collaboration and advanced algorithmic developments for quantum technologies.',
    ],
    bullets: [
      'Mathematical modelling',
      'Quantum computing',
      'Quantum dynamics',
      'Post-quantum cryptography',
      'Artificial intelligence',
    ],
  },
  {
    code: 'D',
    shortName: 'DoM, CUSAT',
    name: 'Department of Mathematics, CUSAT',
    role: 'Organizing Department · Centre of Excellence',
    highlightMeta: 'Established 1976 · M.Sc. & Ph.D.',
    description: [
      'Established in 1976 as a Centre of Excellence in mathematical sciences and applications.',
      'Conducts prestigious M.Sc. and Ph.D. programmes.',
      'Its scholars are frequently admitted to IITs, IMSc, ISI, and TIFR.',
      'Actively champions advanced research in pure and applied mathematics.',
    ],
  },
];

export interface PartnerOrganization {
  id: string;
  name: string;
  displayLabel?: string;
  subtitle?: string;
  tier: 'host' | 'associated';
  logoSrc?: string;
  logoAlt: string;
}

export const ORGANIZING_PARTNERS: PartnerOrganization[] = [
  {
    id: 'gri',
    name: 'The Gandhigram Rural Institute (GRI)',
    displayLabel: 'GRI',
    subtitle: 'Deemed to be University · Dindigul · Workshop Host (22–24 Feb 2027)',
    tier: 'host',
    logoAlt: 'Official logo of The Gandhigram Rural Institute (GRI), Deemed to be University',
  },
  {
    id: 'cusat',
    name: 'Cochin University of Science and Technology (CUSAT)',
    displayLabel: 'CUSAT',
    subtitle: 'Kochi, Kerala · Conference Host (25–27 Feb 2027)',
    tier: 'host',
    logoAlt: 'Official logo of Cochin University of Science and Technology (CUSAT)',
  },
];

export const ASSOCIATED_ORGANIZATIONS: PartnerOrganization[] = [
  {
    id: 'kireap',
    name: 'KIREAP',
    tier: 'associated',
    logoAlt: 'KIREAP logo',
  },
  {
    id: 'geojit',
    name: 'GEOJIT',
    tier: 'associated',
    logoAlt: 'GEOJIT logo',
  },
  {
    id: 'south-indian-bank',
    name: 'South Indian Bank',
    tier: 'associated',
    logoAlt: 'South Indian Bank logo',
  },
  {
    id: 'greenfn',
    name: 'greenfn',
    tier: 'associated',
    logoAlt: 'greenfn logo',
  },
  {
    id: 'gccoss',
    name: 'GCCOSS',
    tier: 'associated',
    logoAlt: 'GCCOSS logo',
  },
  {
    id: 'ageless',
    name: 'ageless',
    tier: 'associated',
    logoAlt: 'ageless logo',
  },
  {
    id: 'ssofia',
    name: 'ssofia',
    tier: 'associated',
    logoAlt: 'ssofia logo',
  },
];

export interface ResearchVisualPillar {
  number: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export const RESEARCH_VISUAL_PILLARS: ResearchVisualPillar[] = [
  {
    number: '01',
    title: 'Mathematical Modelling',
    caption: 'Abstract algebra, linear algebra, functional analysis, fuzzy logic, and numerical methods underpinning resilient security frameworks.',
    imageSrc: MODELLING_IMAGE,
    imageAlt: 'Sculpted dark slate hyperbolic saddle surface with fine cyan parametric coordinate contours representing mathematical modelling',
  },
  {
    number: '02',
    title: 'Quantum Computing & Dynamics',
    caption: 'Interdisciplinary investigations spanning quantum computing, quantum dynamics, and algorithmic developments for emerging technologies.',
    imageSrc: QUANTUM_IMAGE,
    imageAlt: 'Precision concentric metallic and electric teal cryogenic ring geometry representing quantum computing dynamics',
  },
  {
    number: '03',
    title: 'Post-Quantum Cryptography',
    caption: 'Lattice-based, multivariate, isogeny-based, and code-based cryptographic primitives engineered for the post-quantum era.',
    imageSrc: PQC_PRISM_IMAGE,
    imageAlt: 'Interlocking frosted optical glass polyhedral prisms connected by fine geometric lattice vectors representing post-quantum cryptography',
  },
];

export type TopicTrack = 'all' | 'algebra' | 'analysis' | 'models';

export interface ResearchTopic {
  number: string;
  title: string;
  track: Exclude<TopicTrack, 'all'>;
  trackLabel: string;
  symbol: string;
  keywords: string[];
}

export const RESEARCH_TOPICS: ResearchTopic[] = [
  {
    number: '01',
    title: 'Abstract Algebra & Algebraic Structures in Cryptography',
    track: 'algebra',
    trackLabel: 'Algebra & Cryptography',
    symbol: '(G, ∘) ≅ R[x]/⟨f⟩',
    keywords: ['Groups, Rings & Fields', 'Homomorphisms', 'Cryptographic Structures'],
  },
  {
    number: '02',
    title: 'Lattice-based, Multivariate & Isogeny-Based Cryptography',
    track: 'algebra',
    trackLabel: 'Algebra & Cryptography',
    symbol: 'Λ = { Bz : z ∈ ℤⁿ }',
    keywords: ['Lattice Hardness', 'Multivariate Systems', 'Isogeny Graphs'],
  },
  {
    number: '03',
    title: 'Linear Algebra in Spectral Threat Analysis',
    track: 'analysis',
    trackLabel: 'Analysis & Spectral',
    symbol: 'Av = λv,  σ(A)',
    keywords: ['Eigenvalue Spectra', 'Matrix Decomposition', 'Threat Signatures'],
  },
  {
    number: '04',
    title: 'Coding Theory & Error Correction',
    track: 'algebra',
    trackLabel: 'Algebra & Cryptography',
    symbol: 'd_min = min w(c)',
    keywords: ['Error-Correcting Codes', 'Minimum Distance', 'Code-Based Schemes'],
  },
  {
    number: '05',
    title: 'Functional Analysis in Signal & Anomaly Detection',
    track: 'analysis',
    trackLabel: 'Analysis & Spectral',
    symbol: '‖T(x)‖_ℋ ≤ C‖x‖',
    keywords: ['Hilbert & Banach Spaces', 'Operator Norms', 'Anomaly Signals'],
  },
  {
    number: '06',
    title: 'Dynamical Systems & Control Theory',
    track: 'models',
    trackLabel: 'Models & Data',
    symbol: 'ẋ = f(x, u)',
    keywords: ['State-Space Stability', 'Feedback Control', 'Phase Trajectories'],
  },
  {
    number: '07',
    title: 'Epidemiological Models (ODE/PDE Frameworks)',
    track: 'models',
    trackLabel: 'Models & Data',
    symbol: '∂u/∂t = D∇²u + F(u)',
    keywords: ['Differential Equations', 'Propagation Dynamics', 'ODE & PDE Systems'],
  },
  {
    number: '08',
    title: 'Spectral Graph Theory & Algebraic Graph Theory',
    track: 'analysis',
    trackLabel: 'Analysis & Spectral',
    symbol: 'L = D − A',
    keywords: ['Graph Laplacian', 'Algebraic Connectivity', 'Network Spectra'],
  },
  {
    number: '09',
    title: 'Combinatorial & Fuzzy Optimization',
    track: 'models',
    trackLabel: 'Models & Data',
    symbol: 'μ_A(x) ∈ [0, 1]',
    keywords: ['Discrete Structures', 'Membership Functions', 'Optimization Under Uncertainty'],
  },
  {
    number: '10',
    title: 'Topological Data Analysis (TDA)',
    track: 'models',
    trackLabel: 'Models & Data',
    symbol: 'β_k = rank H_k(X)',
    keywords: ['Persistent Homology', 'Simplicial Complexes', 'Betti Numbers'],
  },
  {
    number: '11',
    title: 'Extreme Value Theory',
    track: 'analysis',
    trackLabel: 'Analysis & Spectral',
    symbol: 'P(M_n ≤ z) → G(z)',
    keywords: ['Tail Distributions', 'Maxima & Minima', 'Rare Event Modelling'],
  },
];

export interface PaperCategory {
  number: string;
  title: string;
  pageLimit: string;
  summary?: string;
  items?: string[];
  accentNote: string;
}

export const PAPER_CATEGORIES: PaperCategory[] = [
  {
    number: '01',
    title: 'Full Research Papers',
    pageLimit: '5–9 pages',
    accentNote: 'Theoretical & Applied',
    summary:
      'Presenting novel, unpublished theoretical or applied mathematical formulations for cybersecurity and post-quantum cryptography.',
  },
  {
    number: '02',
    title: 'Industrial Application Papers',
    pageLimit: '5–7 pages',
    accentNote: 'Operational Technology',
    items: [
      'Mathematical software implementation',
      'Fuzzy logic systems',
      'Industrial case studies',
      'Benchmark datasets',
      'Algorithm deployment in operational technology (OT) environments',
    ],
  },
  {
    number: '03',
    title: 'Poster Extended Abstracts',
    pageLimit: '2–4 pages',
    accentNote: 'Emerging Research',
    items: [
      'Early-stage conceptual work',
      'Preliminary mathematical proofs',
      'Emerging mathematical challenges in cybersecurity',
    ],
  },
];

export const TARGET_INDEXING = [
  'Scopus',
  'Web of Science (WoS)',
  'Ei Compendex',
  'Mathematical Reviews (MathSciNet)',
];

export interface FeeRow {
  category: string;
  workshop: string;
  conference: string;
  both: string;
}

export const REGISTRATION_FEES: FeeRow[] = [
  {
    category: 'Faculty / Industrialists',
    workshop: '₹1,500',
    conference: '₹3,500',
    both: '₹4,500',
  },
  {
    category: 'Full Time Research Scholars',
    workshop: '₹1,000',
    conference: '₹2,500',
    both: '₹3,000',
  },
  {
    category: 'Part Time Research Scholars',
    workshop: '₹1,250',
    conference: '₹3,000',
    both: '₹3,750',
  },
  {
    category: 'Students',
    workshop: '₹500',
    conference: '₹1,500',
    both: '₹1,500',
  },
];

export interface Day3Tier {
  category: string;
  subtitle?: string;
  fee: string;
}

export const DAY3_TIERS: Day3Tier[] = [
  {
    category: 'Students',
    fee: '₹500',
  },
  {
    category: 'Researchers',
    subtitle: 'Ph.D. / Post-Doctoral Scholars',
    fee: '₹750',
  },
  {
    category: 'Faculty & Industry Delegates',
    fee: '₹1,000',
  },
];

export interface ImportantDate {
  step: string;
  date: string;
  label: string;
  detail: string;
}

export const IMPORTANT_DATES: ImportantDate[] = [
  {
    step: '01',
    date: '31 January 2027',
    label: 'Last Date of Registration',
    detail: 'Final date to complete participant registration.',
  },
  {
    step: '02',
    date: '7 February 2027',
    label: 'Last Date of Abstract Submission',
    detail: 'Final date for submitting anonymized abstracts.',
  },
  {
    step: '03',
    date: '22–24 February 2027',
    label: 'Workshop',
    detail: 'CMMQC, The Gandhigram Rural Institute (GRI), Dindigul.',
  },
  {
    step: '04',
    date: '25–27 February 2027',
    label: 'Conference',
    detail: 'Department of Mathematics, CUSAT, Kochi.',
  },
];

export interface CommitteeMember {
  name: string;
  affiliation: string;
}

export interface CommitteeGroup {
  role: string;
  members: CommitteeMember[];
}

export const ORGANIZING_LEADERSHIP: CommitteeGroup[] = [
  {
    role: 'Chief Patron',
    members: [
      { name: 'Dr. M. Junaid Bushiri', affiliation: 'Vice-Chancellor (i/c), CUSAT' },
    ],
  },
  {
    role: 'Patron',
    members: [
      { name: 'Dr. Harigovind P. C', affiliation: 'Registrar, CUSAT' },
    ],
  },
  {
    role: 'Convenor',
    members: [
      { name: 'Dr. Tanushree Pandit', affiliation: 'Assistant Professor, DoM, CUSAT' },
    ],
  },
  {
    role: 'Joint-Convenor(s)',
    members: [
      { name: 'Dr. Aparna Lakshmanan', affiliation: 'Professor, DoM, CUSAT' },
      { name: 'Dr. V. B. Kiran Kumar', affiliation: 'Assistant Professor, DoM, CUSAT' },
    ],
  },
  {
    role: 'Organizing Secretary',
    members: [
      { name: 'Dr. Shery Fernandez', affiliation: 'Professor & Head, DoM, CUSAT' },
    ],
  },
  {
    role: 'Industry Academia Collaborator',
    members: [
      { name: 'Dr. Sasi Gopalan', affiliation: 'Former Professor, DoM, CUSAT' },
    ],
  },
];

export const ORGANIZING_TEAM_MEMBERS: CommitteeMember[] = [
  { name: 'Dr. A. Noufal', affiliation: 'Associate Professor, DoM, CUSAT' },
  { name: 'Dr. Ambily A. A.', affiliation: 'Assistant Professor, DoM, CUSAT' },
  { name: 'Dr. Tathagata Banerjee', affiliation: 'Assistant Professor, DoM, CUSAT' },
  { name: 'Dr. Shankar P.', affiliation: 'Assistant Professor, DoM, CUSAT' },
  { name: 'Dr. Linu Pinto', affiliation: 'Assistant Professor, DoM, CUSAT' },
];

export interface SpeakerEntry {
  number: string;
  name: string;
  affiliation: string;
  initials: string;
  region: 'India' | 'International';
  photoSrc?: string;
}

export const INVITED_SPEAKERS: SpeakerEntry[] = [
  {
    number: '01',
    name: 'Prof. Stefano Serra-Capizzano',
    affiliation: 'Department of Science and Technology, University of Insubria, Italy',
    initials: 'SS',
    region: 'International',
  },
  {
    number: '02',
    name: 'Dr. Sudhir Ghorpade',
    affiliation: 'IIT Bombay',
    initials: 'SG',
    region: 'India',
  },
  {
    number: '03',
    name: 'Dr. M. Lakshmanan',
    affiliation: 'Bharathidasan University, Tiruchirappalli',
    initials: 'ML',
    region: 'India',
  },
  {
    number: '04',
    name: 'Dr. M. N. N. Namboodiri',
    affiliation: 'Emeritus Professor, DoM, CUSAT',
    initials: 'MN',
    region: 'India',
  },
  {
    number: '05',
    name: 'Dr. Laltu Sardar',
    affiliation: 'IISER Thiruvananthapuram',
    initials: 'LS',
    region: 'India',
  },
  {
    number: '06',
    name: 'Dr. Mohd Azmi',
    affiliation: 'SRM Institute of Science and Technology',
    initials: 'MA',
    region: 'India',
  },
  {
    number: '07',
    name: 'Dr. Divyansh Shrimali',
    affiliation: 'CDAC, Bangalore',
    initials: 'DS',
    region: 'India',
  },
  {
    number: '08',
    name: 'Dr. Manish K Gupta',
    affiliation: 'Kaushalya: The Skill University, Ahmedabad',
    initials: 'MG',
    region: 'India',
  },
  {
    number: '09',
    name: 'Jayadev Sekhar',
    affiliation: 'Muthoot Institute of Technology and Science, Kochi',
    initials: 'JS',
    region: 'India',
  },
  {
    number: '10',
    name: 'Dr. Morteza Saberi Kamarposhti',
    affiliation: 'Sunway University, Malaysia',
    initials: 'MK',
    region: 'International',
  },
  {
    number: '11',
    name: 'Dr. Binayak S. Choudhury',
    affiliation: 'IIEST, Shibpur',
    initials: 'BC',
    region: 'India',
  },
  {
    number: '12',
    name: 'Dr. V. Natarajan',
    affiliation: 'SETS Chennai',
    initials: 'VN',
    region: 'India',
  },
  {
    number: '13',
    name: 'Dr. S. Sountharrajan',
    affiliation: 'Amrita Vishwa Vidyapeetham, Chennai',
    initials: 'SS',
    region: 'India',
  },
  {
    number: '14',
    name: 'Dr. Sanjit Chatterjee',
    affiliation: 'IISc Bangalore',
    initials: 'SC',
    region: 'India',
  },
];

export interface AdvisoryEntry {
  number: string;
  name: string;
  affiliation: string;
}

export const ADVISORY_COMMITTEE: AdvisoryEntry[] = [
  { number: '01', name: 'Dr. Chao Zhang', affiliation: 'Shanxi University, China' },
  { number: '02', name: 'Dr. Tan Chee Pin', affiliation: 'Monash University, Malaysia' },
  { number: '03', name: 'Dr. Igor Rotin', affiliation: 'BwBM Germany' },
  { number: '04', name: 'Dr. Manish K Gupta', affiliation: 'Kaushalya: The Skill University' },
  { number: '05', name: 'Dr. S. Ponnusamy', affiliation: 'IIT Madras' },
  { number: '06', name: 'Dr. A. Karnan', affiliation: 'Scientist-C, CSIR-NIDSA, Bengaluru' },
  { number: '07', name: 'Mr. Henry Sukumar', affiliation: 'Scientist-F, C-DAC, Bengaluru' },
  { number: '08', name: 'Dr. Sanjit Chatterjee', affiliation: 'IISc, Bangalore' },
  { number: '09', name: 'Dr. T. Baiju', affiliation: 'Manipal Institute of Technology' },
  { number: '10', name: 'Prof. P. Veeramani', affiliation: 'IIT Madras' },
  { number: '11', name: 'Dr. Chee Peng Lim', affiliation: 'IISRI, Deakin University, Australia' },
  { number: '12', name: 'Dr. Sunil Jacob John', affiliation: 'NIT Calicut' },
  { number: '13', name: 'Dr. Srinivasan Dwarakanath', affiliation: 'IISc Bangalore' },
  { number: '14', name: 'Dr. R. Balasubramanian', affiliation: 'Former Director, IMSC, Chennai' },
  { number: '15', name: 'Dr. Viswanathan PuthanVeedu', affiliation: 'IIT Delhi' },
  { number: '16', name: 'Dr. Bindu Krishnan', affiliation: 'IBM Kochi' },
  { number: '17', name: 'Prof. M. Lakshmanan', affiliation: 'Bharathidasan University' },
  {
    number: '18',
    name: 'Mr. Ganesan Narayanasamy',
    affiliation: 'Founder & CEO, Object Automation System Solutions, USA',
  },
];
