// Every fact here comes from the resume (NYU version) or the Google Scholar profile.

export const links = {
  email: 'mailto:aryankarande007@gmail.com',
  emailText: 'aryankarande007@gmail.com',
  github: 'https://github.com/Hey-Aryan',
  linkedin: 'https://www.linkedin.com/in/aryan-karande-4781b7233/',
  scholar: 'https://scholar.google.com/citations?user=QleYE9EAAAAJ&hl=en',
  orcid: 'https://orcid.org/0009-0008-1786-1129',
}

export const scholarStats = { citations: 7, hIndex: 2, i10: 0, papers: 7 }

export const experience = [
  {
    role: 'AI Engineer',
    org: 'pi-labs.ai',
    logo: '/logos/pi-labs.png',
    place: 'Pune, India',
    period: 'Jun 2025 — Present',
    focus: 'Speech AI systems · Scalable inference · Model optimisation',
    points: [
      'Implement and optimise ASR pipelines, improving WER, DER and BLEU benchmarks.',
      'Scale and maintain Triton inference systems, improving throughput and latency across deployments.',
    ],
  },
  {
    role: 'AI Intern',
    org: 'pi-labs.ai',
    logo: '/logos/pi-labs.png',
    place: 'Pune, India',
    period: 'Jul 2024 — May 2025',
    focus: 'Face analytics · Multimodal AI · System enhancements',
    points: [
      'Developed face analytics and deepfake prevention modules, improving KYC verification accuracy by 25%.',
      'Built multimodal embedding retrieval workflows, reducing similarity search time by 40%.',
      'Fine-tuned audio models (AST), boosting speaker recognition performance by 15% on internal benchmarks.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'avivo.ai',
    logo: '/logos/avivo.png',
    place: 'Texas (Remote)',
    period: 'Jan 2024 — Jun 2024',
    focus: 'Vector databases · RAG optimisation · AWS deployment',
    points: [
      'Managed and optimised ChromaDB and Pinecone, increasing retrieval efficiency by 30% for production AI systems.',
      'Developed and maintained RAG pipelines with LangChain and LlamaIndex, improving retrieval accuracy by 20%.',
      'Deployed AI workloads on AWS for scalable, fault-tolerant, low-latency performance.',
    ],
  },
]

export const skillGroups = [
  {
    name: 'Research areas',
    items: [
      ['Deep Learning', 3],
      ['Computer Vision', 3],
      ['Multimodal AI', 2],
      ['ASR & Speech Processing', 2],
      ['NLP / RAG', 1],
    ],
  },
  {
    name: 'Frameworks',
    items: [
      ['PyTorch', 3],
      ['TensorFlow', 2],
      ['NVIDIA NeMo', 3],
      ['Vector databases', 3],
    ],
  },
  {
    name: 'Languages & infrastructure',
    items: [
      ['Python', 4],
      ['C++', 2],
      ['Triton & AWS deployment', 1],
    ],
  },
  {
    name: 'Practice',
    items: [
      ['Team collaboration & communication', 3],
      ['Research writing & publications', 2],
    ],
  },
] as const

export type Publication = {
  title: string
  authors: string
  venue: string
  date: string
  year: number
  cited?: number
  note?: string
  doi?: string
}

// Newest first, by publisher (DOI record) publication date; Google Scholar for entries without a DOI.
export const publications: Publication[] = [
  {
    title: 'Enhancing Trust in VideoKYC: Deepfake Detection and Source Attribution',
    authors: 'S Mangrulkar, A Karande, A Zilpelwar, RS Iyengar',
    venue: 'Digital Forensics and Cyber Crime (16th EAI ICDF2C, Miami, Florida), Springer, pp. 579–582',
    date: 'Jun 2026',
    year: 2026,
    cited: 2,
    note: 'Presented',
    doi: '10.1007/978-3-032-22545-0_33',
  },
  {
    title: 'Markovian Transformers: Bridging Sequential Modeling and Attention Mechanisms',
    authors: 'VK Joshi, S Nirkhi, A Karande, M Motghare, K Singh, B Dey',
    venue: '3rd IEEE International Conference on Artificial Intelligence and Quantum Computation-Based Sensor Applications (AIQSA-25), Nagpur, pp. 1–11',
    date: 'Dec 2025',
    year: 2025,
    note: 'Presented',
    doi: '10.1109/ICAIQSA67794.2025.11440371',
  },
  {
    title: 'Mitigating Risks in Vehicle Fires: An Integrated Approach for Early Detection and Real-Time Alert System',
    authors: 'R Suryawanshi, H Bhagat, A Karande, P More, V More',
    venue: 'Intelligent System and Data Analysis (SSIC 2023), Smart Innovation, Systems and Technologies, Springer, pp. 211–222',
    date: 'Jan 2025',
    year: 2025,
    cited: 1,
    doi: '10.1007/978-981-97-5200-3_15',
  },
  {
    title: '“RAKSHAK” — A Voice Controlled Smart Safety Device',
    authors: 'D Deshpande, C Rathadl, A Mali, S Jangral, A Karande, R Unde',
    venue: 'Grenze International Journal of Engineering & Technology (GIJET) 11 (Part 2), 2605',
    date: 'Jan 2025',
    year: 2025,
  },
  {
    title: 'Predictive Analysis of Autism Spectrum Disorder using Machine Learning',
    authors: 'B Chavan, A Karande, O Vyvhare, B Sadmake, N Mane, K Singh',
    venue: 'Grenze International Journal of Engineering & Technology (GIJET) 11 (Part 2), 4304',
    date: 'Jan 2025',
    year: 2025,
  },
  {
    title: 'Dynamic Character Replacement in Videos using Motion-Guided Diffusion Techniques',
    authors: 'P Ghadekar, A Karande, B Chavhan, B Sadmake, N Mane, O Vyavhare, K Singh',
    venue: 'Grenze International Journal of Engineering & Technology (GIJET) 11 (Part 2), 3639',
    date: 'Jan 2025',
    year: 2025,
  },
  {
    title: 'Lunar Ejecta Pattern Detection and Analysis using Faster R-CNN and GAN Augmentation',
    authors: 'P Ghadekar, C Rathad, S Jangral, R Unde, A Mali, A Karande',
    venue: '14th International Conference on Cloud Computing, Data Science & Engineering (Confluence), IEEE, pp. 652–656',
    date: 'Jan 2024',
    year: 2024,
    cited: 4,
    doi: '10.1109/Confluence60223.2024.10463225',
  },
]

export const certifications = [
  { name: 'Python for Energy System Modeling', issuer: 'TU Berlin', date: 'Aug 2025', url: 'https://drive.google.com/file/d/137bthVWZ-F87R9L99JVsJooK1HO0srx1/view?usp=sharing' },
  { name: 'AWS Cloud Technology Consultant', issuer: 'Coursera professional certificate', date: 'Oct 2024', url: 'https://coursera.org/verify/professional-cert/HSUN8GP4EIMP' },
  { name: 'Fundamentals of Deep Learning', issuer: 'NVIDIA Deep Learning Institute', date: 'Sep 2024', url: 'https://learn.nvidia.com/certificates?id=FhBlTeK5RSSgp6XXCkYj5w' },
  { name: 'High Performance Programming (HPP)', issuer: 'AstroMediComp', date: 'Mar 2024', url: 'https://astromedicomp.org/Certificate/StudentCertificate.php?cuid=HPP-2025-YHUR14IQZ0' },
  { name: 'Modern Operating Systems (MOS)', issuer: 'AstroMediComp', date: 'Feb 2024', url: 'https://astromedicomp.org/Certificate/StudentCertificate.php?cuid=MOS-2024-ZQM478350S' },
  { name: 'Fundamentals Certification', issuer: 'AstroMediComp', date: 'Jan 2024', url: 'https://astromedicomp.org/Certificate/StudentCertificate.php?cuid=FND-2024-4VQZI7DREW' },
]

export const achievements = [
  { what: 'Ranked among the top 10 students in the IT department', where: 'Vishwakarma Institute of Technology', when: '2021 — 2025' },
  { what: 'Led the department to victory in Vishwakarandak', where: 'VIT Pune', when: '' },
  { what: 'Winner, PICT MUN (United Kingdom)', where: 'PICT Pune', when: '2023' },
  { what: 'Runner-up, AIT MUN (France)', where: 'Army Institute of Technology, Pune', when: '2023' },
  { what: 'Winner (1st place), 3D Miniature', where: 'Firodia Karandak, Pune', when: '2022' },
  { what: 'Winner, VIT Pune MUN (Ecuador)', where: 'VIT Pune', when: '2022' },
]

export const leadership = [
  { role: 'International Relations & Alumni Secretary', org: 'Student Council, VIT Pune', period: 'Jul 2023 — Jun 2024', detail: 'Strengthened international partnerships and alumni outreach while supporting key engagement initiatives.' },
  { role: 'Logistics Head', org: 'VIT Pune MUN', period: 'Aug 2022 — Jul 2023', detail: 'Led logistics for 1,000+ participants, coordinating venue, scheduling and cross-team communication.' },
  { role: 'Execution Head', org: 'VishwaConclave, VIT Pune', period: 'Aug 2022 — Jul 2023', detail: 'Directed a team of 50 volunteers across event planning, workflows, guests and on-ground operations.' },
  { role: 'Lead Volunteer', org: 'VIT Cultural Production', period: 'Dec 2021 — Apr 2022', detail: 'Oversaw backstage coordination for the cultural club during the inter-state Firodiya Karandak competition.' },
  { role: 'Volunteer', org: 'Vishwakarandak ’22, VIT Pune', period: 'Feb 2022 — Apr 2022', detail: 'Supported planning and execution for a major intercollegiate competition.' },
]

export const community = {
  role: 'Volunteer, Camouflage NGO',
  place: 'Pune',
  period: '2020 — Present',
  detail:
    'Monthly citywide clean-ups removing and recycling tons of waste and glass, tree plantations, and public awareness campaigns for ecological responsibility across the city.',
}
