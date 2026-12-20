import user_image from "./user-image.jpg";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import react from "./react.png";
import figma from "./figma.png";
import git from "./git.png";
import next from "./next.png";
import mongodb from "./mongodb.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.jpg";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import web_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";
import home from "./home.png";
import about from "./about.png";
import service from "./service.png";
import email from "./email.png";
import ai from "./ai.png";
import background from "./background.png";
import briefcase from "./briefcase.png";
import avatar from "./avatar.png";
import chart from "./chart.png";
import heart from "./heart.png";
import linkedin from "./linkedin.png";
import github from "./github.png";
import instagram from "./instagram.png";
import whatsapp from "./whatsapp.png";
import web from "./web.png";
import xd from "./xd.png";
import google from "./google-cloud.png";
import aws from "./aws.png";
import azure from "./azure.png";
import jest from "./Jest.png";
import junit from "./junit.png";
import tensorflow from "./tensorflow.png";
import pytorch from "./pytorch.png";
import jupyter from "./jupyter.png";
import wireshark from "./wireshark.png";
import burpsuite from "./burpsuite.png";
import kali from "./kali.png";
import nmap from "./nmap.png";
import selenium from "./selenium.png";
import nodejs from "./nodejs.png";
import shield from "./shield.png";
import brain from "./brain.png";
import chart_icon from "./chart-icon.png";

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  react,
  next,
  firebase,
  figma,
  git,
  mongodb,
  right_arrow_white,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  web_icon,
  mobile_icon,
  ui_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
  home,
  about,
  service,
  email,
  ai,
  background,
  briefcase,
  avatar,
  chart,
  heart,
  linkedin,
  github,
  instagram,
  whatsapp,
  web,
  xd,
  google,
  aws,
  azure,
  jest,
  junit,
  tensorflow,
  pytorch,
  jupyter,
  wireshark,
  burpsuite,
  kali,
  nmap,
  selenium,
  nodejs,
  shield,
  brain,
  chart_icon,
  logo_dark,
};

export const serviceData = [
  {
    icon: assets.web_icon,
    title: "Web Design & Development",
    description: "Build beautiful, responsive, and secure websites.",
    link: "",
  },
  {
    icon: assets.mobile_icon,
    title: "Mobile App Development",
    description: "Create modern mobile apps with optimal UX.",
    link: "",
  },
  {
    icon: assets.ui_icon,
    title: "UI/UX Design",
    description: "Design seamless user interfaces and journeys.",
    link: "",
  },
  {
    icon: assets.shield,
    title: "Cybersecurity Consulting",
    description:
      "Identify vulnerabilities & implement secure coding practices.",
    link: "",
  },
  {
    icon: assets.brain,
    title: "AI-Powered Features",
    description: "Add smart, adaptive AI functionalities to products.",
    link: "",
  },
  {
    icon: assets.chart_icon,
    title: "Data Visualization",
    description: "Tell compelling data stories using elegant visualizations.",
    link: "",
  },
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: "Languages",
    description: "HTML, CSS, JavaScript, TypeScript, Python, Java, C, C++, SQL",
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: "Education",
    description:
      "Engineering degree (BAC+5) in Software Engineering from MEDTECH",
  },
  {
    icon: assets.briefcase,
    iconDark: assets.briefcase_dark,
    title: "Projects",
    description: "8+ real-world projects across web, AI & cybersecurity.",
  },
];

export const toolsData = [
  assets.vscode,
  assets.react,
  assets.next,
  assets.nodejs,
  assets.firebase,
  assets.mongodb,
  assets.git,
  assets.github,
  assets.selenium,
  assets.jest,
  assets.junit,
  assets.google,
  assets.aws,
  assets.azure,
  assets.tensorflow,
  assets.pytorch,
  assets.jupyter,
  assets.wireshark,
  assets.burpsuite,
  assets.kali,
  assets.nmap,
  assets.figma,
  assets.xd,
];

export const workData = [
  {
    id: "darkshare",
    title: "DarkShare",
    description: "My capstone project",
    category: "Cybersecurity",
    cardSummary:
      "Secure threat sharing and behavioral analysis, combining Dark Web intelligence with machine learning.",
    fullDescription:
      "This capstone project focused on creating a secure and efficient platform for threat information sharing using Dark Web analysis. I integrated DarkBERT to identify and analyze malicious behaviors, applying machine learning for behavioral detection. I designed the system with a secure architecture to ensure data privacy and ethical compliance. The platform enabled threat uploading, real-time alerts, and visualization dashboards—enhancing intelligence capabilities. This project provided invaluable hands-on experience in both cybersecurity and AI-driven security automation.",
    bgImage: "/work-3.png",
    demoId: "darkshare",
  },
  {
    id: "mentalolife",
    title: "MentaloLife",
    description: "GDSC Solution Challenge",
    category: "Product design",
    cardSummary:
      "A Flutter app with personalized mental-health tools, Firebase-backed data, and an integrated chatbot.",
    fullDescription:
      "Developed for the Google Solution Challenge 2024, Mentalo is a Flutter-based app supporting mental health through personalized tools and a built-in chatbot. It integrates with Firebase for real-time data storage and includes features like daily quotes, activity suggestions, and chat interfaces. The project aimed to empower users to manage stress, anxiety, and mood through tailored content. It exemplifies my teamwork, design thinking, and AI integration capabilities.",
    bgImage: "/work-6.png",
  },
  {
    id: "odc-platform",
    title: "Self-Learn ODC Platform",
    description: "My senior year project",
    category: "Web & mobile",
    cardSummary:
      "A training platform with role-based dashboards, interactive modules, user management, and reports.",
    fullDescription:
      "A senior year project developed for Orange Digital Center as a web application. It facilitates coaches, managers, and participants in organizing and managing training programs through dashboards and interactive learning modules. The app also features user management and report generation, streamlining operations for digital education hubs. This project strengthened my experience in cross-platform development and enterprise-level UI/UX design.",
    bgImage: "/work-2.png",
  },
  {
    id: "program-management",
    title: "Program Management System",
    description: "My junior year project",
    category: "Web & mobile",
    cardSummary:
      "A web and mobile campus logistics platform for bookings, tasks, communication, schedules, and analytics.",
    fullDescription:
      "In my junior year, my team and I developed a complete web and mobile app that aids students and administrators in managing campus logistics. The platform allows students to book classrooms, manage tasks, and communicate with faculty. For administrators, it generates real-time statistics and automated schedules to enhance decision-making in classroom allocation and financial tracking. The mobile version is available on my GitHub. This project showcases my experience in React Native, dashboard creation, and system-level thinking.",
    bgImage: "/work-1.png",
    source: "https://github.com/NourSafta/Booking-chat",
  },
  {
    id: "cool-meals",
    title: "Cool Meals Responsive Website",
    description: "UI/UX Design",
    category: "Product design",
    cardSummary:
      "A responsive web and mobile concept for meal planning, recipe recommendations, and nutrition goals.",
    fullDescription:
      "Built during the Google UX Design Professional Certificate program, Cool Meals is a dual platform (web + app) that helps users plan healthy meals, get suggestions, and manage dietary goals. It includes profile management, recipe recommendations, and nutritional feedback. The goal was to offer intuitive interaction while educating users about balanced nutrition. I led both UI prototyping in Figma and responsive development using modern frameworks.",
    bgImage: "/work-4.png",
  },
  {
    id: "movie-seat",
    title: "Movie Seat Reservation App",
    description: "UI/UX Design",
    category: "Product design",
    cardSummary:
      "A mobile-first ticket booking flow with interactive seat selection and showtimes.",
    fullDescription:
      "This project was developed as part of the Google UX Design Professional Certificate and mimics real-world ticket booking. It allows users to select movies, reserve seats with interactive visuals, and view showtimes. Emphasis was placed on user journey optimization and responsive mobile-first design. A great representation of my UX research, mobile-first design, and flow logic skills.",
    bgImage: "/work-5.png",
    demoId: "movie-seat",
  },
  {
    id: "power-prediction",
    title: "Power Consumption Prediction",
    description: "Project from data analytics course",
    category: "AI & analytics",
    cardSummary:
      "Regression models and dashboards for building energy use and CO₂ emissions.",
    fullDescription:
      "As part of a Data Analytics course, this project predicted a building’s power usage and estimated associated CO₂ emissions. I utilized historical consumption data, built regression models, and visualized patterns using dashboards. It included KPIs, monthly trends, and real-time estimation visuals. The goal was to support sustainability goals by optimizing energy usage through data-driven insights.",
    bgImage: "/power-consumption.png",
  },
  {
    id: "housing-price",
    title: "Housing Price Prediction",
    description: "My sophomore year machine learning project",
    category: "AI & analytics",
    cardSummary:
      "A machine-learning project that predicts home prices from location, rooms, and square footage.",
    fullDescription:
      "This sophomore-year machine learning project used linear and decision tree regression to predict house prices based on features like location, room count, and square footage. I applied data preprocessing, feature engineering, and model evaluation techniques to improve accuracy. It provided a solid foundation in applied ML and real estate economics, refining my understanding of predictive analytics.",
    bgImage: "/housing-price.png",
  },
  {
    id: "pill-dispenser",
    title: "Pill Dispenser",
    description: "My freshman year hardware project",
    category: "Hardware",
    cardSummary:
      "An Arduino medication dispenser with scheduled doses, alerts, and physical override controls.",
    fullDescription:
      "This freshman-year hardware project aimed to assist elderly patients in following their medication schedules. Using an Arduino, a buzzer, LED indicators, and a real-time clock module, the dispenser would alert users and dispense pills at preprogrammed times. The mechanical system was controlled through code and featured physical buttons for overrides. It was my first dive into embedded systems, assistive tech, and circuit prototyping.",
    bgImage: "/pill-dispenser.png",
  },
];
