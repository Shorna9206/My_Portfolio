export let profile = {
  name: "Rokeya Khatun Shorna",
  shortName: "Rokeya Shorna",
  image: "/assets/profile.png",
  heroImage: "/assets/hero-profile.jpg",
  role: "RESEARCHER  /  PROGRAMMER  /  WEB DEVELOPER",
  heroTitleLines: ["Researcher,", "Programmer &", "Developer."],
  email: "rokeyashorna5@gmail.com",
  phone: "+880 1788179121",
  location: "Dhaka, Bangladesh",
  linkedin: "https://linkedin.com/in/rokeya-shorna",
  github: "https://github.com/Shorna9206",
  birth: "02 Nov, 1997",
  summary:
    "Computer Science and Engineering professional working across digital image processing, pattern recognition, artificial intelligence, machine learning and web development.",
  interests: [
    "Digital image processing",
    "Pattern recognition",
    "Artificial Intelligence",
    "Machine Learning"
  ]
};

export let education = [
  {
    degree: "M.Sc in Computer Science and Engineering",
    period: "November 2021 – February 2023",
    institution: "Jahangirnagar University",
    result: "3.78 / 4.00",
    detail: "Thesis: An Application of Machine Learning Algorithms to Detect Facial Expression"
  },
  {
    degree: "B.Sc in Computer Science and Engineering",
    period: "January 2017 – March 2021",
    institution: "Daffodil International University",
    result: "3.90 / 4.00",
    detail: "Thesis-based project: Inventory Management System"
  }
];

export let experiences = [
  {
    role: "Junior Programmer",
    period: "January 2024 – Present",
    organization: "GIS-based Development for Rural Road Master Plan under RCIP, LGED Funded by ADB",
    description: "Manage the design and development of GIS-based systems for the Rural Road Master Plan. Handle database queries, ensure data backups, and implement robust data security measures."
  },
  {
    role: "Web Developer",
    period: "December 2021 – December 2023",
    organization: "Third Party ME of Overall Project Implementation — Sheladia USA in association with BETS",
    description: "Designed, coded, tested and maintained websites to support project implementation, ensuring functionality, user-friendliness and cross-platform compatibility."
  },
  {
    role: "Technical Support Engineer",
    period: "September 2021 – November 2021",
    organization: "Efoli",
    description: "Diagnosed and resolved technical issues, supported troubleshooting and system maintenance, and helped optimize performance for end users."
  },
  {
    role: "Teaching Assistant",
    period: "September 2019 – April 2020",
    organization: "Daffodil International University",
    description: "Provided academic guidance, facilitated discussions, conducted review sessions, assisted with grading and supported lecture preparation."
  }
];

export let skills = {
  "Research": ["Systematic Literature Review", "Quantitative Data Analysis", "Qualitative Data Analysis"],
  "Languages": ["Python", "JavaScript"],
  "Web": ["HTML", "CSS", "PHP", "Bootstrap"],
  "Database": ["MySQL"],
  "Graphics": ["Adobe Illustrator"]
};

export let projects = [
  {
    slug: "facial-expression-recognition",
    title: "Facial Expression Recognition System",
    year: "May 2022 – Dec 2022",
    category: "AI / Computer Vision",
    team: "Solo",
    image: "/assets/facial-expression.svg",
    images: ["/assets/facial-expression.svg"],
    summary: "A Python-based facial expression recognition system using a hybrid HaarCascade + Deep Convolutional Neural Network approach with LBP histogram analysis.",
    stack: ["Python", "HaarCascade", "DCNN", "LBP"],
    problem: "Recognizing facial expressions efficiently while balancing accuracy and execution time.",
    solution: "A hybrid pipeline combines HaarCascade detection, DCNN-based recognition and LBP histogram analysis.",
    outcome: "The CV describes improved accuracy and faster execution time."
  },
  {
    slug: "inventory-management",
    title: "Inventory Management System",
    year: "Jan 2020 – Feb 2021",
    category: "Web Application",
    team: "3 members",
    image: "/assets/inventory.svg",
    images: ["/assets/inventory.svg"],
    summary: "A PHP and MySQL inventory management application with jQuery-driven operations and a Bootstrap interface.",
    stack: ["PHP", "MySQL", "jQuery", "HTML", "CSS", "Bootstrap"],
    problem: "Managing inventory data and operations through a practical web interface.",
    solution: "Built a PHP/MySQL application with dynamic data operations and a responsive Bootstrap UI.",
    outcome: "Delivered a secure application for data handling and inventory workflows."
  },
  {
    slug: "tour-mate",
    title: "Tour Mate",
    year: "Apr 2019 – Sep 2019",
    category: "Android",
    team: "2 members",
    image: "/assets/tour-mate.svg",
    images: ["/assets/tour-mate.svg"],
    summary: "An Android app for trip planning and navigation, designed around a user-friendly experience and real-time data.",
    stack: ["Android", "Mobile Development"],
    problem: "Helping users plan trips and navigate destinations.",
    solution: "Created a mobile experience focused on trip planning, navigation and real-time information.",
    outcome: "A user-friendly travel planning and navigation application."
  },
  {
    slug: "kids-online-book",
    title: "KID's Online Book",
    year: "Sep 2018 – Dec 2018",
    category: "Assembly / Education",
    team: "2 members",
    image: "/assets/kids-book.svg",
    images: ["/assets/kids-book.svg"],
    summary: "An interactive assembly-language application providing children with a simple platform to access and read digital books.",
    stack: ["Assembly Language"],
    problem: "Creating an engaging and simple digital reading experience for children.",
    solution: "Developed an interactive application centered on accessible digital books.",
    outcome: "The project emphasized simplicity and engagement in the reading experience."
  }
];

export let publications = [
  {
    title: "Deep learning based sentiment analysis from Bangla text using glove word embedding along with convolutional neural network",
    venue: "2022 13th International Conference on Computing Communication and Networking Technologies (ICCCNT), IEEE",
    year: "2022",
    doi: "https://doi.org/10.1109/ICCCNT54827.2022.9984392"
  },
  {
    title: "Development of Multiple Combined Regression Methods for Rainfall Measurement",
    venue: "Research publication",
    year: "2022",
    doi: "https://doi.org/10.52458/978-93-91842-08-6-7"
  }
];

export let awards = [
  "2nd Runner Up as a team of DESTELLOS in Jobcon Logo Design Competition 2019.",
  "Certified from DIU CPC in Graphics Design, Dec 2019.",
  "Recipient of 30% waiver for excellence in results in the Bachelor's Degree program at DIU.",
  "Certified from BITM (BASIS Institute of Technology and Management) in Mobile App Development.",
  "Winner of public speaking session in IEEE Day 2018 Program.",
  "Scholarship on Primary School Certificate, 2008, Bangladesh Education Board.",
  "Award for obtaining GPA 5 in S.S.C examination from Prothom Alo.",
  "Awarded for writing contribution to the book 'Art of Living' published by DIU HRDI."
];

export let workshops = [
  "Industrial Attachment and Future Prospects of Engineering Students — IEEE DIU Student Branch.",
  "+Mindshift: An Empathy Camp — three-day brain boot camp.",
  "Big Data Analytics in Digital Economy: A New Paradigm of Innovation and Growth — DIU.",
  "Technical Session on CLI and Shell — DIU CPC.",
  "Communication Camp 2.0 — IEEE North South University WIE.",
  "Supply Chain Management — DIU HRDI.",
  "Start your journey to be a programmer or a successful technology professional — online session."
];

export let leadership = [
  ["Co-Founder", "100 Million Mindset", "2019 – Present", "Promoted growth mindset philosophy and positive thinking."],
  ["Volunteer", "ALOKITO SHISHU", "2020", "Supported the Stop Violence Against Women and Children campaign."],
  ["Program Launch Organizer", "Buddhi Diye Buddhi Aki — EMK Center", "2020", "Launched a critical-thinking program with primary school students."],
  ["Volunteer", "Growth Mindset Campaign at DIU", "2020", "Contributed to growth mindset activities and discussions."],
  ["Writing Contributor", "Art of Living Workbook — DIU", "2019", "Contributed written content to the publication."],
  ["Volunteer", "Teach for Bangladesh", "2019", "Worked with underprivileged children and learning initiatives."],
  ["Executive Member", "IEEE Computer Society Bangladesh Chapter", "2018 – Present", "Participated in professional development and technology initiatives."],
  ["Member", "DIU Computer and Programming Club", "2017 – 2020", "Participated in workshops, hackathons and coding competitions."]
];

export let references = [
  ["Dr. Md. Golam Moazzam", "Professor, Department of Computer Science and Engineering, Jahangirnagar University", "khokan@juniv.edu"],
  ["Mr. Md. Ejaj-Ur-Rahaman", "Assistant Professor, Department of Business Administration, Daffodil International University", "ejaj@daffodilvarsity.edu.bd"],
  ["Mr. Md. Aynul Hasan Nahid", "Lecturer, Department of Computer Science and Engineering, Daffodil International University", "aynul.cse@diu.edu.bd"]
];
export let coursework = [
  "Data Mining", "Artificial Intelligence and Expert Systems", "Discrete Mathematics", "Software Testing",
  "Medical Imaging", "Neuroinformatics", "Parallel and Distributed Computing", "Switching and Routing Technology", "Web Design and Programming"
];

export let hobbies = ["Writing", "Painting", "Graphics Designing"];


// Allows the public site to hydrate editable content from Firestore while keeping
// the supplied local portfolio as a safe fallback when Firebase is not configured.
export function applyPortfolioData(remote = {}) {
  const keys = [
    "profile", "education", "experiences", "skills", "projects", "publications",
    "awards", "workshops", "leadership", "references", "coursework", "hobbies"
  ];
  for (const key of keys) {
    if (remote[key] !== undefined && remote[key] !== null) {
      // ES module exports are live bindings, so importing components see the new data on rerender.
      switch (key) {
        case "profile": profile = remote[key]; break;
        case "education": education = remote[key]; break;
        case "experiences": experiences = remote[key]; break;
        case "skills": skills = remote[key]; break;
        case "projects": projects = remote[key]; break;
        case "publications": publications = remote[key]; break;
        case "awards": awards = remote[key]; break;
        case "workshops": workshops = remote[key]; break;
        case "leadership": leadership = remote[key]; break;
        case "references": references = remote[key]; break;
        case "coursework": coursework = remote[key]; break;
        case "hobbies": hobbies = remote[key]; break;
      }
    }
  }
}
