// All portfolio content lives here. Edit this file to update the site.

export const profile = {
    name: 'Saif Ali Nagori',
    firstName: 'Saif',
    roles: [
        'Software Developer',
        'MERN Stack Developer',
        'AI / LLM Integrator',
        'Python Automation Engineer',
    ],
    tagline: 'I build full-stack web apps with the MERN stack and Python, and bring AI (LLM / RAG) into real products.',
    summary: 'Software Developer with hands-on experience in the MERN stack, Python, REST APIs, CI/CD pipelines, and AI/ML (LLM/RAG) integration, plus professional experience in AI data annotation and Python automation. Seeking to contribute to innovative projects while learning and growing professionally in a dynamic environment.',
    location: 'Noida, India',
    email: 'saifalinagori78@gmail.com',
    phone: '+91 7869043178',
    phoneRaw: '+917869043178',
    linkedin: 'https://linkedin.com/in/saif-ali-nagori914b67250',
    github: 'https://github.com/Nagorisaifali',
    resume: '/Saif_Ali_Nagori_Resume.pdf',
    avatar: '/images/avatar-3d.svg',
}

export const stats = [
    { value: 3, suffix: '', label: 'Companies worked with' },
    { value: 20, suffix: '+', label: 'Months of experience' },
    { value: 13, suffix: '+', label: 'Projects built' },
    { value: 40, suffix: '+', label: 'Tools & technologies' },
]

export const skillGroups = [{
        id: 'languages',
        title: 'Languages',
        icon: '</>',
        skills: [
            { name: 'Python', level: 90 },
            { name: 'JavaScript', level: 88 },
            { name: 'C++', level: 75 },
            { name: 'C', level: 72 },
            { name: 'SQL', level: 80 },
        ],
    },
    {
        id: 'frontend',
        title: 'Frontend',
        icon: '◧',
        skills: [
            { name: 'React.js', level: 90 },
            { name: 'HTML5', level: 92 },
            { name: 'CSS3', level: 88 },
            { name: 'Tailwind CSS', level: 85 },
            { name: 'Responsive Design', level: 88 },
        ],
    },
    {
        id: 'backend',
        title: 'Backend',
        icon: '⚙',
        skills: [
            { name: 'Node.js', level: 86 },
            { name: 'Express.js', level: 86 },
            { name: 'Flask', level: 82 },
            { name: 'FastAPI', level: 78 },
            { name: 'RESTful APIs', level: 90 },
            { name: 'JWT Auth', level: 85 },
            { name: 'MVC Architecture', level: 80 },
        ],
    },
    {
        id: 'databases',
        title: 'Databases',
        icon: '⛁',
        skills: [
            { name: 'MongoDB', level: 86 },
            { name: 'PostgreSQL', level: 76 },
            { name: 'SQLite', level: 78 },
        ],
    },
    {
        id: 'ai',
        title: 'AI / ML',
        icon: '✦',
        skills: [
            { name: 'LLM', level: 82 },
            { name: 'RAG', level: 80 },
            { name: 'Machine Learning', level: 72 },
            { name: 'Prompt Engineering', level: 85 },
            { name: 'Model Integration', level: 80 },
            { name: 'Data Analysis', level: 78 },
        ],
    },
    {
        id: 'annotation',
        title: 'Data Annotation',
        icon: '◎',
        skills: [
            { name: 'Data Labeling', level: 90 },
            { name: 'Data Cleaning', level: 86 },
            { name: 'Quality Assurance', level: 85 },
            { name: 'Dataset Validation', level: 84 },
            { name: 'Annotation Guidelines', level: 82 },
        ],
    },
    {
        id: 'devops',
        title: 'Cloud & DevOps',
        icon: '☁',
        skills: [
            { name: 'AWS', level: 70 },
            { name: 'CI/CD Pipelines', level: 78 },
            { name: 'GitHub Actions', level: 76 },
            { name: 'Git & GitHub', level: 90 },
            { name: 'Render Deployment', level: 85 },
        ],
    },
    {
        id: 'tools',
        title: 'Automation & Tools',
        icon: '⚡',
        skills: [
            { name: 'n8n', level: 75 },
            { name: 'Zapier', level: 72 },
            { name: 'Postman', level: 88 },
            { name: 'VS Code', level: 92 },
            { name: 'Jupyter Notebook', level: 80 },
            { name: 'MongoDB Compass', level: 82 },
            { name: 'pgAdmin4', level: 74 },
        ],
    },
]

export const coreConcepts = [
    'Data Structures',
    'Algorithms',
    'Problem Solving',
    'OOP',
    'Agile',
    'SDLC',
    'Code Review',
]

// Words shown on the rotating 3D skill globe
export const globeSkills = [
    'React', 'Node.js', 'Python', 'MongoDB', 'Express', 'Flask', 'FastAPI',
    'LLM', 'RAG', 'JWT', 'AWS', 'Git', 'CI/CD', 'SQL', 'PostgreSQL', 'SQLite',
    'Tailwind', 'HTML5', 'CSS3', 'JavaScript', 'C++', 'n8n', 'Zapier',
    'Postman', 'REST', 'ML', 'Prompting', 'Render', 'Jupyter', 'OOP', 'DSA',
]

export const experience = [{
        role: 'Young Professional (Software Developer)',
        company: 'International Centre for Information Systems and Audit (iCISA)',
        short: 'iCISA',
        location: 'Noida',
        period: 'Dec 2026 – Present',
        current: true,
        points: [
            'Developing the Knowledge Repository platform to store, organize, search and retrieve audit knowledge, documents and research material.',
            'Building responsive frontends with React.js, TypeScript, JavaScript, HTML and CSS, and backend services and REST APIs with Node.js, Python and Flask.',
            'Integrating AI/ML features such as intelligent document search, summarization and LLM-based query answering into the repository.',
            'Performing data analysis with Python on audit datasets to extract insights and support data-driven audit practices.',
            'Researching and contributing to research papers on auditing, including IS audit, data analytics and the use of AI in audit.',
            'Collaborating with auditors and the technical team to gather requirements, document work and deliver reliable releases following SDLC practices.',
        ],
        tags: ['React', 'TypeScript', 'Node.js', 'Flask', 'LLM', 'Data Analysis'],
    },
    {
        role: 'Python Data Annotation Specialist (Gaming Ads)',
        company: 'Mercor',
        short: 'Mercor',
        location: 'Remote',
        period: 'May 2026 – Present',
        current: true,
        points: [
            'Annotated and labeled large datasets to support training and evaluation of AI/ML models for gaming advertisement content.',
            'Developed Python scripts to automate data cleaning, validation and quality-check workflows for annotation pipelines.',
            'Reviewed and verified annotation accuracy against project guidelines to maintain high-quality labeled datasets.',
            'Identified edge cases, flagged ambiguous samples and gave feedback to improve annotation guidelines and consistency.',
            'Collaborated remotely with a distributed team to meet project deadlines and annotation throughput targets.',
        ],
        tags: ['Python', 'Data Labeling', 'QA', 'Automation'],
    },
    {
        role: 'Full Stack Developer',
        company: 'Zaalima Development',
        short: 'Zaalima',
        location: 'Remote',
        period: 'Apr 2025 – May 2026',
        current: false,
        summary: 'Designed, developed and deployed web applications using the MERN stack with CI/CD automation and AI/ML integration.',
        points: [
            'Developed responsive React.js UI components with Tailwind CSS for dynamic, user-friendly web applications.',
            'Built and integrated RESTful APIs with Node.js and Express.js for CRUD operations and real-time data handling.',
            'Implemented secure authentication and authorization using JWT.',
            'Set up CI/CD pipelines to automate build, testing and deployment, enabling faster and more reliable releases.',
            'Integrated AI/ML features (LLM/RAG chatbot and model APIs) into full-stack applications using Python, Flask and FastAPI.',
            'Deployed and maintained applications on cloud platforms (AWS, Render) and monitored them after release.',
            'Used Git and GitHub for version control, took part in code reviews and applied feedback to improve code quality.',
        ],
        tags: ['MERN', 'Tailwind', 'JWT', 'CI/CD', 'FastAPI', 'AWS'],
    },
]

// Projects live in their own file
export { projects } from './projects'

export const education = [{
        degree: 'Master of Computer Applications (MCA)',
        school: 'Medicaps University',
        period: '2024 – 2026',
        score: 'CGPA: 8.4',
        icon: '🎓',
    },
    {
        degree: 'B.Sc. in Computer Science',
        school: 'Deshbandhu College, University of Delhi',
        period: '2021 – 2024',
        score: 'CGPA: 7.59',
        icon: '🏛️',
    },
    {
        degree: 'Class XII',
        school: 'Govt Model H S School, Mahidpur',
        period: 'Higher Secondary',
        score: '89%',
        icon: '📘',
    },
    {
        degree: 'Class X',
        school: 'Govt Model H S School, Mahidpur',
        period: 'Secondary',
        score: '89.2%',
        icon: '📗',
    },
]

export const achievements = [{
        title: 'Certified in AI-LLM Role',
        org: 'HCL Tech',
        icon: '🏅',
        text: 'Certification covering large language models and their use in real applications.',
    },
    {
        title: 'Second Position in Code-a-thon',
        org: 'Competitive coding',
        icon: '🏆',
        text: 'Placed 2nd in a timed coding competition on problem solving and algorithms.',
    },
]

export const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
]