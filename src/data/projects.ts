export interface Project {
    id: number;
    title: string;
    description: string;
    features: string[];
    technologies: string[];
    githubUrl?: string;
    liveUrl?: string;
    imageUrl?: string;
}

export const projects: Project[] = [
    {
        id: 1,
        title: "Face Recognition System",
        description: "Developed a face recognition system for image and live video identification using computer vision techniques.",
        features: [
            "Real-time face detection",
            "Image recognition",
            "Database authentication",
            "Attendance tracking"
        ],
        technologies: ["Python", "OpenCV", "Machine Learning"],
        githubUrl: "#",
        liveUrl: "#",
        imageUrl: "/images/face-recognition.avif",
    },
    {
        id: 2,
        title: "AI Based In/Out Entry Detection System",
        description: "Built an automated entry and exit monitoring system using computer vision.",
        features: [
            "Real-time monitoring",
            "Face recognition",
            "Movement tracking",
            "Attendance management",
            "Automated reports"
        ],
        technologies: ["Python", "OpenCV", "Machine Learning", "SQL Database", "Django"],
        githubUrl: "#",
        liveUrl: "#",
        imageUrl: "/images/in-out-detection.avif",
    },
    {
        id: 3,
        title: "Business Website",
        description: "Developed responsive business website with modern UI and backend integration.",
        features: [
            "Responsive design",
            "Contact form",
            "Inquiry management",
            "API integration"
        ],
        technologies: ["React.js", "Flask", "Python", "MySQL"],
        githubUrl: "#",
        liveUrl: "#",
        imageUrl: "/images/business-web.avif",
    },
    {
        id: 4,
        title: "AI Chatbot",
        description: "An intelligent generative AI chatbot built to assist users with real-time conversations.",
        features: [
            "NLP Processing",
            "Context Awareness",
            "Seamless Integration"
        ],
        technologies: ["Python", "Transformers", "React.js"],
        githubUrl: "#",
        liveUrl: "#",
        imageUrl: "/images/chatbot.avif",
    },
    {
        id: 5,
        title: "AI Billing Automation",
        description: "Automated invoice reading and digital transaction management for billing operations.",
        features: [
            "OCR Integration",
            "Automated Parsing",
            "Data Export"
        ],
        technologies: ["Python", "Computer Vision", "Django"],
        githubUrl: "#",
        liveUrl: "#",
        imageUrl: "/images/billing.avif",
    },
    {
        id: 6,
        title: "Modern Real Estate Platform",
        description: "A comprehensive real estate listing platform with advanced property search and responsive modern UI.",
        features: [
            "Property Search & Filtering",
            "Interactive Property Details",
            "Responsive Web Design",
            "Lead Generation Forms"
        ],
        technologies: ["React.js", "Next.js", "Tailwind CSS"],
        liveUrl: "https://real-xx28.vercel.app/",
        imageUrl: "/images/real-estate.png",
    },
    {
        id: 7,
        title: "Aurora Luxury Real Estate",
        description: "A premium luxury real estate website with high-quality visual aesthetics and smooth animations.",
        features: [
            "Cinematic Scroll Animations",
            "Sleek Dark Theme",
            "Exclusive Property Listings",
            "Smooth Navigation"
        ],
        technologies: ["React", "Three.js", "GSAP", "Tailwind CSS"],
        liveUrl: "https://aurora-real-estate-rouge.vercel.app/",
        imageUrl: "/images/aurora-real-estate.png",
    },
    {
        id: 8,
        title: "Salon Appointment & Management",
        description: "An elegant web portal for salon services, showcasing stylists, services, and online booking flow.",
        features: [
            "Services Gallery",
            "Stylist Profiles",
            "Mobile Responsive Design",
            "User-friendly Interface"
        ],
        technologies: ["Next.js", "React", "Framer Motion"],
        liveUrl: "https://salon-wez9.vercel.app/",
        imageUrl: "/images/salon.png",
    },
    {
        id: 9,
        title: "Healthcare Medical Portal",
        description: "A trusted healthcare provider website featuring 3D animated medical elements and clean informative UI.",
        features: [
            "3D Medical Visualizations",
            "Department Showcase",
            "Clincal Light-mode Aesthetic",
            "Patient Resources"
        ],
        technologies: ["React", "Three.js", "Next.js", "Tailwind"],
        liveUrl: "https://health-care-lj42.vercel.app/",
        imageUrl: "/images/health-care.png",
    },
    {
        id: 10,
        title: "Jewellery ERP",
        description: "A comprehensive Enterprise Resource Planning system designed specifically for the jewellery industry.",
        features: [
            "Inventory & Stock Management",
            "Billing & Invoicing",
            "Analytics & Reporting",
            "Customer Relationship Management"
        ],
        technologies: ["React.js", "Node.js", "PostgreSQL"],
    },
    {
        id: 11,
        title: "APEX GYM - Train Beyond Limits",
        description: "An ultra-premium fitness club platform with elite training programs and dynamic modern UI.",
        features: [
            "Elite Training Programs",
            "World-Class Features",
            "Modern UI/UX",
            "Responsive Design"
        ],
        technologies: ["Next.js", "React", "Tailwind CSS"],
        liveUrl: "https://gym-y15w.vercel.app/",
        imageUrl: "/images/apex-gym.png",
    }
];
