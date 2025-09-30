
import React from 'react';
import type { Project, Skill, Experience, Education, Achievement, Testimonial, ProjectCategory } from './types';

export const PERSONAL_INFO = {
  name: "Alex Doe",
  roles: ["Data Analyst", "Full-Stack Developer", "Problem Solver"],
  profilePic: "https://picsum.photos/seed/profile/400/400",
  about: "A passionate and results-driven Full-Stack Developer with a knack for data analysis and a love for solving complex problems. I thrive on building elegant, efficient, and scalable web applications from the ground up. My journey from data analytics to web development has equipped me with a unique perspective, allowing me to bridge the gap between raw data and compelling user experiences.",
};

export const SKILLS: Skill[] = [
  { name: "JavaScript / TypeScript", level: 95, tools: ["React", "Node.js", "Next.js", "Vue"] },
  { name: "Python", level: 90, tools: ["Pandas", "NumPy", "Flask", "Django"] },
  { name: "HTML & CSS", level: 98, tools: ["TailwindCSS", "Sass", "Framer Motion"] },
  { name: "Databases", level: 85, tools: ["SQL (PostgreSQL)", "NoSQL (MongoDB)", "Firebase"] },
  { name: "DevOps & Cloud", level: 75, tools: ["Docker", "AWS", "Google Cloud", "Vercel"] },
  { name: "Data Science", level: 80, tools: ["Jupyter", "Scikit-learn", "Matplotlib"] },
];

export const SKILLS_DATA_CHART = [
  { subject: 'Frontend', A: 95, fullMark: 100 },
  { subject: 'Backend', A: 85, fullMark: 100 },
  { subject: 'Data Science', A: 80, fullMark: 100 },
  { subject: 'UI/UX Design', A: 75, fullMark: 100 },
  { subject: 'DevOps', A: 70, fullMark: 100 },
  { subject: 'Problem Solving', A: 98, fullMark: 100 },
];

export const PROJECTS: Project[] = [
  { id: 1, title: "Insightify - BI Dashboard", category: "Data Science", description: "A comprehensive business intelligence platform for visualizing sales data and generating predictive analytics reports.", imageUrl: "https://picsum.photos/seed/project1/600/400", previewUrl: "https://i.imgur.com/g8KdQ6j.gif", tags: ["React", "D3.js", "Node.js", "PostgreSQL"], liveUrl: "#", repoUrl: "#" },
  { id: 2, title: "E-Commerce Pro", category: "Web Dev", description: "A full-stack e-commerce solution with features like product search, user authentication, and a Stripe-integrated checkout process.", imageUrl: "https://picsum.photos/seed/project2/600/400", previewUrl: "https://i.imgur.com/g8KdQ6j.gif", tags: ["Next.js", "TypeScript", "MongoDB", "TailwindCSS"], liveUrl: "#", repoUrl: "#" },
  { id: 3, title: "Sentiment Analysis API", category: "ML", description: "A RESTful API that analyzes text sentiment using a custom-trained NLP model, deployed on AWS Lambda for scalability.", imageUrl: "https://picsum.photos/seed/project3/600/400", previewUrl: "https://i.imgur.com/g8KdQ6j.gif", tags: ["Python", "Flask", "Scikit-learn", "AWS"], liveUrl: "#", repoUrl: "#" },
  { id: 4, title: "Real-time Chat App", category: "Web Dev", description: "A WebSocket-based chat application allowing users to join rooms and communicate in real-time. Built with Node.js and Socket.IO.", imageUrl: "https://picsum.photos/seed/project4/600/400", previewUrl: "https://i.imgur.com/g8KdQ6j.gif", tags: ["React", "Node.js", "Socket.IO", "Express"], liveUrl: "#", repoUrl: "#" },
  { id: 5, title: "Portfolio Website v2", category: "Web Dev", description: "This very portfolio, designed with a focus on animations, interactivity, and a clean user experience to showcase my skills.", imageUrl: "https://picsum.photos/seed/project5/600/400", previewUrl: "https://i.imgur.com/g8KdQ6j.gif", tags: ["React", "TypeScript", "Framer Motion", "TailwindCSS"], repoUrl: "#" },
  { id: 6, title: "Housing Price Predictor", category: "ML", description: "A machine learning model that predicts housing prices based on various features, with a web interface to interact with the model.", imageUrl: "https://picsum.photos/seed/project6/600/400", previewUrl: "https://i.imgur.com/g8KdQ6j.gif", tags: ["Python", "Pandas", "Streamlit", "ML"], liveUrl: "#", repoUrl: "#" },
];
export const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'Web Dev', 'Data Science', 'ML'];


export const EXPERIENCES: Experience[] = [
  { role: "Full-Stack Developer", company: "Innovate Inc.", period: "2021 - Present", description: ["Developed and maintained scalable web applications using the MERN stack.", "Collaborated with cross-functional teams to define, design, and ship new features.", "Improved application performance by 30% through code optimization and database indexing."] },
  { role: "Data Analyst", company: "DataCorp", period: "2019 - 2021", description: ["Analyzed large datasets to extract actionable insights and support business decisions.", "Created interactive dashboards and reports using Tableau and Power BI.", "Automated data collection and processing tasks, saving over 10 hours of manual work per week."] },
];

export const EDUCATIONS: Education[] = [
  { degree: "M.S. in Computer Science", institution: "Stanford University", period: "2017 - 2019", description: "Focused on artificial intelligence and machine learning." },
  { degree: "B.S. in Statistics", institution: "University of California, Berkeley", period: "2013 - 2017", description: "Graduated with honors." },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: 1, type: 'certification', title: "AWS Certified Developer", issuer: "Amazon Web Services", imageUrl: "https://picsum.photos/seed/cert1/600/400" },
  { id: 2, type: 'certification', title: "Google Data Analytics", issuer: "Google", imageUrl: "https://picsum.photos/seed/cert2/600/400" },
  { id: 3, type: 'certification', title: "Full-Stack Web Development", issuer: "Coursera", imageUrl: "https://picsum.photos/seed/cert3/600/400" },
  { id: 4, type: 'certification', title: "TensorFlow Developer", issuer: "DeepLearning.AI", imageUrl: "https://picsum.photos/seed/cert4/600/400" },
];

export const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: "Jane Smith", title: "Project Manager", company: "Innovate Inc.", quote: "Alex is a proactive and brilliant developer. His ability to tackle complex problems with innovative solutions was instrumental to our project's success. A true team player.", avatarUrl: "https://picsum.photos/seed/avatar1/100/100" },
  { id: 2, name: "John Davis", title: "Lead Data Scientist", company: "DataCorp", quote: "His analytical skills are top-notch. Alex has a unique talent for translating raw data into clear, compelling stories that drive business strategy. Highly recommended.", avatarUrl: "https://picsum.photos/seed/avatar2/100/100" },
  { id: 3, name: "Emily White", title: "UX Designer", company: "Innovate Inc.", quote: "Working with Alex is a pleasure. He has a great eye for design and user experience, which is rare for a developer. He always goes the extra mile to create a polished product.", avatarUrl: "https://picsum.photos/seed/avatar3/100/100" },
];


// SVG Icons as Components
export const SunIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591" />
  </svg>
);

export const MoonIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25c0 5.385 4.365 9.75 9.75 9.75 2.572 0 4.92-.99 6.697-2.648Z" />
  </svg>
);

export const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className={className}><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"></path></svg>
);

export const LinkedinIcon = ({ className }: { className?: string }) => (
 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 1 1 8.25 6.5 1.75 1.75 0 0 1 6.5 8.25ZM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0 0 13 14.19a.66.66 0 0 0 0 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 0 1 2.7-1.4c1.55 0 3.36.86 3.36 3.66z"></path></svg>
);

export const TwitterIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className={className}><path d="M16 3.539a6.839 6.839 0 0 1-1.95.535A3.425 3.425 0 0 0 15.48.22a6.824 6.824 0 0 1-2.155.823A3.422 3.422 0 0 0 7.502 3.407a9.702 9.702 0 0 1-7.04-3.57A3.426 3.426 0 0 0 1.52 5.03a3.42 3.42 0 0 1-1.55-.427v.043a3.424 3.424 0 0 0 2.744 3.356 3.43 3.43 0 0 1-1.545.058 3.425 3.425 0 0 0 3.195 2.376 6.866 6.866 0 0 1-4.252 1.465A6.95 6.95 0 0 1 0 11.97a9.668 9.668 0 0 0 5.252 1.538c6.301 0 9.75-5.22 9.75-9.75 0-.148 0-.297-.01-.444A6.963 6.963 0 0 0 16 3.539Z"></path></svg>
);
