export const person = {
  name: 'Stuart Lin',
  alternate: 'Xiao Lin',
  byline: 'Xiao Stuart Lin',
  university: 'Emory University',
  degree: 'CS master’s student',
  email: 'xlin233@emory.edu',
  github: 'https://github.com/Rheinixl',
  linkedin: 'https://www.linkedin.com/in/xiaostuartlin/',
  scholar: 'https://scholar.google.com/citations?user=WpZ82NQAAAAJ',
  directory:
    'https://computerscience.emory.edu/graduate-ms/recruit/cs-ms-students.html',
};

export const profiles = [
  ['Email', 'mailto:' + person.email, 'mail', person.email],
  ['GitHub', person.github, 'github', 'Rheinixl'],
  ['LinkedIn', person.linkedin, 'linkedin', 'Xiao Stuart Lin'],
  ['Google Scholar', person.scholar, 'scholar', 'Publications and citations'],
  [
    'Emory University',
    person.directory,
    'university',
    'CS master’s student directory',
  ],
] as const;

export const nav = [
  ['Home', '/'],
  ['Research', '/research/'],
  ['Publications', '/publications/'],
  ['Projects', '/projects/'],
  ['About', '/about/'],
  ['CV', '/cv/'],
  ['Contact', '/contact/'],
];

export const degrees = [
  ['M.S. in Computer Science', 'Expected May 2027'],
  ['B.S. in Mathematics and Computer Science', 'May 2026'],
];

export const experience = [
  [
    'M.S. thesis researcher',
    'Emory University · Advisor: Dr. Davide Fossati',
    '2025–present',
    'I study how cursor movements vary across people and tasks. I designed and implemented an IRB-approved browser study with five mouse-control tasks to investigate personalized aim training.',
  ],
  [
    'Library website usability study',
    'Emory University · Research Methods in HCI',
    '2026',
    'Two classmates and I studied how people navigate the library website, interpret its terminology and find resources. We presented our findings and design recommendations.',
  ],
  [
    'Research team member',
    'AI Data Lab · Emory University',
    'Spring 2025',
    'I led a four-student interdisciplinary team and analyzed web data, including public sentiment about transportation.',
  ],
  [
    'Backend development intern',
    'Global Infotech at Bank of Shanghai · Shanghai, China',
    'Summer 2024',
    'I built and debugged Java and MySQL 8 services for a WeChat credit application, including the operations for creating and updating records.',
  ],
];

export const skills = [
  ['Programming', 'Python, C++, Java, SQL, JavaScript, HTML and CSS'],
  [
    'Machine learning and data',
    'PyTorch, TensorFlow, scikit-learn, Pandas, NumPy',
  ],
  [
    'Games and graphics',
    'SDL3, Unity, Blender, entity–component–system architecture',
  ],
  ['Development and design', 'Git, LaTeX, Flask, Figma'],
  ['Physical computing', 'Arduino, CAD, 3D printing, laser cutting'],
];
