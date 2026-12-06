import { Github, Linkedin, Mail, FileText, Home, FolderGit2 } from "lucide-react";

// Single source of truth. Edit this file to update the whole site.
export const DATA = {
  name: "Shobhit Singh",
  initials: "SS",
  url: "https://shobhit-singh.vercel.app", // TODO: replace with your Vercel URL
  avatar: "/avatar.png",
  description: "MCA Student at NIT Patna | Aspiring Software Developer | Data Science & Machine Learning Enthusiast",
  summary: "I enjoy building technology that solves real-world problems. I'm passionate about software development, data science, machine learning and creating applications that make a meaningful impact.",
  about: "I am currently pursuing a Master of Computer Applications (MCA) in Data Science and Informatics at the National Institute of Technology, Patna. I have a background in Computer Science and a strong interest in software development, data analysis and artificial intelligence. I enjoy learning new technologies and building practical projects that solve real-world problems. My goal is to create useful, reliable and accessible digital solutions while continuously improving my technical and problem-solving skills.",
  resume: "/Shobhit_Singh_Resume.pdf",
  contact: { email: "shobhits.mca25@nitp.ac.in", github: "https://github.com/Shobhit978", linkedin: "https://www.linkedin.com/in/shobhit-singh-26b8b9296/", phone: "+91-9289098196" },
  education: [
    { school: "National Institute of Technology, Patna", degree: "Master of Computer Applications (MCA)", detail: "Data Science and Informatics", period: "2025 – 2028 (Currently pursuing)", logo: "NIT" },
    { school: "Chaudhary Charan Singh University", degree: "B.Sc. Computer Science", detail: "61.1%", period: "2021 – 2024", logo: "CCS" },
    { school: "Kendriya Vidyalaya, Greater Noida", degree: "Senior Secondary", detail: "71%", period: "2021", logo: "KV" },
    { school: "Kendriya Vidyalaya, Greater Noida", degree: "Secondary", detail: "70%", period: "2019", logo: "KV" },
  ],
  // Resume lists no work experience, so this stays empty and the section is hidden.
  work: [] as { company: string; title: string; period: string; description: string; logo: string }[],
  skills: [
    { category: "Languages", items: ["Java (OOP)", "C", "JavaScript", "Python"] },
    { category: "Web Development", items: ["HTML", "CSS", "Servlets", "JDBC", "React", "Flask", "Bootstrap"] },
    { category: "Machine Learning", items: ["NumPy", "Pandas", "Scikit-learn", "Random Forest", "Matplotlib", "Seaborn"] },
    { category: "Databases", items: ["MySQL", "MongoDB", "SQLite", "Oracle SQL"] },
    { category: "Developer Tools", items: ["Git", "GitHub", "Postman", "VS Code", "Eclipse"] },
    { category: "AI Assistants", items: ["Claude Code", "ChatGPT", "Cursor AI"] },
  ],
  projects: [
    { title: "PAWS – Project Analytics & Warning System", period: "", image: "/projects/paws.png", featured: true,
      description: "A dashboard that flags public infrastructure projects at risk of running over budget or behind schedule. It is built on 2,000+ real project records from the Ministry of Statistics and Programme Implementation (MoSPI), Government of India.",
      problem: "Government project data is hard to read, and cost or time overruns are often noticed late.",
      impact: "Compares spending with work done and shows predicted extra cost and delay in months, so teams can decide where to act first. The delay model reports 91% accuracy.",
      tech: ["Python", "Flask", "scikit-learn", "React", "Bootstrap", "MUI X Charts"], live: "", source: "" },
    { title: "Food Box – Online Food Ordering System", period: "", image: "/projects/foodbox.png", featured: false,
      description: "A web-based food ordering application where users browse the menu, sign in and place orders.",
      problem: "Ordering food by phone or in person is slow and easy to get wrong.",
      impact: "Gives customers a simple way to order, and keeps users, orders and menu information in one MySQL database. Uses Java authentication and session management.",
      tech: ["Java", "JavaScript", "HTML", "CSS", "MySQL"], live: "", source: "" },
    { title: "Online Voting System (In Progress)", period: "", image: "/projects/voting.jpg", featured: false,
      description: "A web application that aims to make voting more organised and accessible. Backend logic uses Java Servlets with JDBC, and the Oracle schema includes vote validation.",
      problem: "Manual voting needs a lot of paperwork and is harder to keep consistent.",
      impact: "Aims to cut manual work, using SQL transactions to keep vote data consistent.",
      tech: ["Java", "JDBC", "Oracle SQL", "HTML", "CSS"], live: "", source: "" },
  ],
  achievements: [
    { title: "Gold Medal, National Level Handball Championship", date: "", description: "Secured the gold medal at the national level championship.", logo: "🥇" },
    { title: "Senior State-Level Handball Championship", date: "", description: "Participated twice at the senior state level.", logo: "🤾" },
    { title: "Team Captain, National Handball Team", date: "2018", description: "Led the team as captain, building teamwork and leadership skills.", logo: "🏅" },
    { title: "Oracle Certified Foundations Associate (Java)", date: "October 2023", description: "Certification from Oracle University.", logo: "☕" },
  ],
  nav: [
    { href: "#home", icon: Home, label: "Home", external: false },
    { href: "#projects", icon: FolderGit2, label: "Projects", external: false },
    { href: "/Shobhit_Singh_Resume.pdf", icon: FileText, label: "Resume", external: true },
    { href: "https://github.com/Shobhit978", icon: Github, label: "GitHub", external: true },
    { href: "https://www.linkedin.com/in/shobhit-singh-26b8b9296/", icon: Linkedin, label: "LinkedIn", external: true },
    { href: "mailto:shobhits.mca25@nitp.ac.in", icon: Mail, label: "Email", external: true },
  ],
};
