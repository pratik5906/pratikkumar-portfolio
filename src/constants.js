// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import intellij from './assets/tech_logo/intellij.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';

// Education Section Logo's
import CU from './assets/education_logo/cu.jpg';
import VVS from './assets/education_logo/VVS.png';
import SOS from './assets/education_logo/SOS.png';

// Project Section Images
import tour1 from "./assets/work_logo/tours/tour1.png";
import tour2 from "./assets/work_logo/tours/tour2.png";
import tour3 from "./assets/work_logo/tours/tour3.png";
import tour4 from "./assets/work_logo/tours/tour4.png";
import tour5 from "./assets/work_logo/tours/tour5.png";
import v0 from "./assets/work_logo/VVA/vo.jpg";


// --------------------------- Skills Section ---------------------------

export const SkillsInfo = [
  {
    title: 'Languages',
    skills: [
      { name: 'Python', logo: pythonLogo },
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Technologies & Frameworks',
    skills: [
      { name: 'ReactJS', logo: reactjsLogo },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'IntelliJ IDEA', logo: intellij },
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
    ],
  },
];


// --------------------------- Education Section ---------------------------

export const education = [
  {
    id: 0,
    img: CU,
    school: "Chandigarh University, Mohali, Punjab",
    date: "Aug 2021 - July 2025",
    grade: "7.13 CGPA",
    desc: "Completed B.E. in Computer Science with strong fundamentals in DSA, OOP, DBMS, Web Development, and Software Engineering.",
    degree: "Bachelor of Engineering (Computer Science)",
  },
  {
    id: 1,
    img: SOS,
    school: "PremChand Intercollege, Messra, Jharkhand",
    date: "Sept 2020 - Aug 2021",
    desc: "Completed Class 12 with PCM (Physics, Chemistry, Mathematics).",
    degree: "State Board (XII) - PCM",
  },
  {
    id: 2,
    img: VVS,
    school: "Saraswati Sishu Vidya Mandir, Jharkhand",
    date: "Aug 2018 - March 2019",
    desc: "Completed Class 10 under CBSE board with major subjects including Science, Maths, English, and Social Science.",
    degree: "CBSE (X)",
  },
];


// --------------------------- Experience Section ---------------------------

export const experience = [
  {
    id: 0,
    role: "Cybersecurity Virtual Job Simulation",
    company: "Deloitte (Forage)",
    date: "Sep 2025 – Nov 2025",
    certificate:
      "https://drive.google.com/file/d/14I0VKlOHBZdd-_KsiIUq9GYb5B2rEQwB/view?usp=share_link",
    desc: [
      "Completed practical tasks covering essential cybersecurity concepts.",
      "Analyzed threat scenarios and prepared security recommendations.",
      "Hands-on exposure to real Deloitte-style cybersecurity workflows.",
    ],
    skills: ["Cybersecurity", "Threat Analysis", "Risk Assessment"],
  },

  {
    id: 1,
    role: "Data Analytics Virtual Job Simulation",
    company: "Deloitte (Forage)",
    date: "Nov 2025",
    certificate:
      "https://drive.google.com/file/d/18M8eCwZcSXfcQdsKVTkjuskKwkuoPRKE/view?usp=share_link",
    desc: [
      "Completed tasks involving data analysis and forensic technology.",
      "Delivered insights from structured/unstructured datasets.",
      "Worked with real Deloitte-style analytical case studies.",
    ],
    skills: ["Data Analysis", "Forensic Technology", "Problem Solving"],
  },
];


// --------------------------- Projects Section ---------------------------

export const projects = [
  {
    id: 0,
    title: "Virtual Voice Assistant Using Python",
    description: `
Virtual Voice Assistant is a Python-powered automation tool designed to perform tasks through natural voice commands.

🎙️ Voice Interaction & NLP  
- Real-time Speech Recognition  
- Natural Text-to-Speech responses  
- NLP-based intent detection  

🛠️ Core Features  
- Weather reports, reminders, alarms  
- Wikipedia summaries and jokes  
- Opens apps and automates web search  

💡 Tech Stack  
Python, SpeechRecognition, pyttsx3, Wikipedia API
`,
    images: [v0],
    tags: ["Python", "SpeechRecognition", "pyttsx3", "NLP"],
    github: "https://github.com/pratik5906/Virtual-Voice-Assistant-using-python",
    webapp:
      "https://github.com/pratik5906/Virtual-Voice-Assistant-using-python",
  },

  {
    id: 1,
    title: "Music Player Application (Android)",
    description: `
A feature-rich Android music player app built using Java with clean UI, smooth playback, and optimized performance.

🎵 Core Features  
- Play, pause, next, previous  
- Background playback with notifications  
- Material UI design  
- Handles large audio files smoothly  

💡 Tech Stack  
Android Studio, Java, MediaPlayer API
`,
    images: [tour1, tour2, tour3],
    tags: ["Android", "Java", "Material UI"],
    github:
      "https://github.com/pratik5906/Music-Player-Using-Java-and-android-studio",
    webapp:
      "https://github.com/pratik5906/Music-Player-Using-Java-and-android-studio",
  },

  {
    id: 2,
    title: "DarkwebMonitor – Credential Breach Detection",
    description: `
DarkwebMonitor is a cybersecurity tool that identifies whether a user's credentials have been leaked on the web.

🛡️ Security Features  
- Uses public breach APIs  
- Shows detailed breach info  
- Secure handling of sensitive data  

🗂️ Core Functionalities  
- Real-time breach lookup  
- Visual breach dashboard  
- Secure backend architecture  

💡 Tech Stack  
Django, Python, HTML, CSS, Public Breach APIs
`,
    images: [tour4, tour5],
    tags: ["Django", "Python", "HTML", "CSS", "Cybersecurity"],
    github: "https://github.com/pratik5906/DarkwebMonitor",
    webapp: "https://github.com/pratik5906/DarkwebMonitor",
  },
];
