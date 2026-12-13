import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  flutter,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  zoopos,
  threejs,
  wondersmind,
  freelance,
  molex,
  key4tours,
  imageminds,
  jasai,
  tatamd,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Agentic AI & MCP",
    description: "Multi-agent systems, tool use, context engineering",
    icon: backend,
  },
  {
    title: "Local & Hosted LLMs",
    description: "Ollama, fine-tuning, GPU inference; OpenAI, Gemini, Sarvam AI",
    icon: creator,
  },
  {
    title: "Real-time Voice AI",
    description: "Streaming STT → LLM → TTS over WebSockets",
    icon: mobile,
  },
  {
    title: "Full-stack Delivery",
    description: "Python/Django, React, Flutter, Docker, AWS",
    icon: web,
  },
];

const technologies = [
  {
    name: "Flutter",
    icon: flutter,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Flutter",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Technical Lead – AI",
    company_name: "Tata MD",
    icon: tatamd,
    iconBg: "#E6DEDD",
    date: "May 2024 - Present",
    points: [
      "Leading a 15-member team building agentic AI products for healthcare.",
      "Designed agent architecture with MCP tool integration and context engineering for production LLM workflows.",
      "Built and fine-tuned local LLMs (Ollama) and optimized GPU inference for latency and cost; integrated OpenAI, Google Gemini and Sarvam AI models alongside them.",
      "Built real-time voice AI: streaming STT → LLM → TTS over WebSockets for live conversations.",
      "Own architecture, code review and production releases across Python backend, React web and Flutter mobile.",
    ],
  },
  {
    title: "Mobile FrontEnd Developer",
    company_name: "WondersMind",
    icon: wondersmind,
    iconBg: "#383E56",
    date: "March 2020 - April 2021",
    points: [
      "Developing and maintaining android applications using flutter and other related technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "WondersMind",
    icon: wondersmind,
    iconBg: "#E6DEDD",
    date: "Jan 2021 - Feb 2022",
    points: [
      "Developing and maintaining Mobile applications using Flutter and Django technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Active participant in Deployment team and server maintainance team",
    ],
  },
  {
    title: "Freelance",
    company_name: "",
    icon: freelance,
    iconBg: "#383E56",
    date: "Jan 2022 - Jan 2023",
    points: [
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },

];

const testimonials = [];

const projects = [
  {
    name: "JAS.AI",
    description:
      "Voice-first copilot for community health workers (ASHAs). It listens to a home visit, suggests the next question, triages Green / Yellow / Red, and rolls every visit up into village- and district-level knowledge graphs.",
    tags: [
      { name: "LLM", color: "blue-text-gradient" },
      { name: "Speech AI", color: "green-text-gradient" },
      { name: "Knowledge Graphs", color: "pink-text-gradient" },
      { name: "Python", color: "yellow-text-gradient" },
      { name: "Flutter", color: "blue-text-gradient" },
    ],
    image: jasai,
    source_code_link: "https://github.com/sunilimpereal/jas-ai",
  },


  {
    name: "Molex",
    description:
      "Designed and built an Android app for Molex Inc. that connects with their ERP for tracking and monitoring manufacturing on the shop floor.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "Network Printer SDK",
        color: "pink-text-gradient",
      },

    ],
    image: molex,
    source_code_link: "https://github.com/sunilimpereal/molex_tablet",
  },

  {
    name: "Zoo Ticket POS System",
    description:
      "Built the front end for the Mysore Zoo ticket-counter POS system: issuing tickets, validating them with a scanner, and daily Excel reports.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Django",
        color: "green-text-gradient",
      },
      {
        name: "Redis",
        color: "pink-text-gradient",
      },
      {
        name: "AWS",
        color: "pink-text-gradient",
      },
      {
        name: "Excel",
        color: "yellow-text-gradient",
      },

    ],
    image: zoopos,
    source_code_link: "https://github.com/",
  },
  {
    name: "E-Commerce App",
    description:
      "Built the frontend for Scale Model Cart Outlet so they could sell their models online through the app.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Django",
        color: "green-text-gradient",
      },
      {
        name: "Redis",
        color: "pink-text-gradient",
      },
      {
        name: "AWS",
        color: "pink-text-gradient",
      },
      {
        name: "Excel",
        color: "yellow-text-gradient",
      },

    ],
    image: zoopos,
    source_code_link: "https://github.com/",
  },
  {
    name: "Imageminds Online Course App",
    description:
      "Built a full-stack Android app for students to view tutorials provided by Imageminds.",
    tags: [
      {
        name: "Flutter",
        color: "blue-text-gradient",
      },
      {
        name: "Django",
        color: "green-text-gradient",
      },

      {
        name: "AWS",
        color: "pink-text-gradient",
      },
      {
        name: "Excel",
        color: "yellow-text-gradient",
      },
      {
        name: "Docker",
        color: "yellow-text-gradient",
      },

    ],
    image: imageminds,
    source_code_link: "https://github.com/sunilimpereal/imageminds_backend",
  },

  {
    name: "Tour Company Site - Key4tours",
    description:
      "Built the full-stack website for tour company Key4tours, with a Django backend and CRM.",
    tags: [
      {
        name: "React-JS",
        color: "blue-text-gradient",
      },
      {
        name: "Django",
        color: "green-text-gradient",
      },

      {
        name: "VPS",
        color: "pink-text-gradient",
      },
      {
        name: "Docker",
        color: "yellow-text-gradient",
      },
      {
        name: "CRM",
        color: "yellow-text-gradient",
      },

    ],
    image: key4tours,
    source_code_link: "https://github.com/sunilimpereal/key4tours-backend",
  },
];

export { services, technologies, experiences, testimonials, projects };
