export interface ExperienceItem {
    id: number;
    type: "education" | "internship" | "achievement" | "work";
    title: string;
    organization: string;
    duration: string;
    description?: string;
    details?: string[];
    cgpa?: string;
}

export const timelineData: ExperienceItem[] = [
    {
        id: 0,
        type: "work",
        title: "Business Development Executive (BDE)",
        organization: "PRNexGen",
        duration: "3 Months",
        details: [
            "Identifying and pursuing new business opportunities",
            "Building and maintaining client relationships",
            "Collaborating with technical teams for project proposals"
        ]
    },
    {
        id: 1,
        type: "work",
        title: "FullStack Developer",
        organization: "PRNexGen",
        duration: "3 Months",
        details: [
            "Developing advanced full-stack web applications",
            "Integrating backend with modern frontend systems",
            "Collaborating with cross-functional technical teams"
        ]
    },
    {
        id: 2,
        type: "education",
        title: "Bachelor of Engineering (AI & Data Science)",
        organization: "Government Engineering College Rajkot (GTU)",
        duration: "2023 - 2026",
        cgpa: "7.66",
    },
    {
        id: 3,
        type: "internship",
        title: "Python Programming Internship",
        organization: "Tech Solutions",
        duration: "3 Months",
        details: [
            "Python Development",
            "Automation",
            "Data Processing",
            "AI Fundamentals",
            "Mini Projects"
        ]
    },
    {
        id: 4,
        type: "education",
        title: "Diploma Engineering (Computer Engineering)",
        organization: "A.V. Parekh Technical Institute Rajkot (GTU)",
        duration: "2020 - 2023",
        cgpa: "7.98",
    },

];

export const services = [
    "AI Application Development",
    "Machine Learning Solutions",
    "Computer Vision Systems",
    "Website Development",
    "Full Stack Development",
    "Business Automation",
    "AI Chatbot Development",
    "API Integration",
    "Data Analysis Dashboard",
    "UI/UX Design"
];
