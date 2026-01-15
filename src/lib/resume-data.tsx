import { FaGithub, FaLinkedin, FaEnvelope, FaAws, FaDatabase, FaChartBar } from "react-icons/fa";
import {
    SiPython, SiSqlite, SiR, SiJavascript, SiReact, SiNodedotjs, SiScala, SiKotlin,
    SiTableau, SiApachekafka, SiApachespark, SiDocker, SiGit,
    SiGithubactions, SiPandas
} from "react-icons/si";

export const RESUME_DATA = {
    name: "Tanvi Patel",
    initials: "TP",
    location: "Tempe, AZ, USA",
    locationLink: "https://www.google.com/maps/place/Tempe,+AZ",
    about:
        "Data Scientist and Software Engineer with a strong background in building scalable data pipelines, machine learning models, and full-stack applications. Passionate about transforming complex data into actionable insights.",
    summary:
        "Master's student in Data Science at ASU with a Bachelor's in CS. Experienced in architecting interactive dashboards, orchestrating ETL pipelines, and building production-grade software. Proven track record of improving decision-making by 30% and reducing manual processing by 50%.",
    avatarUrl: "/me.jpg",
    personalWebsiteUrl: "https://tanvipatel.dev",
    contact: {
        email: "tanvipatel0104@gmail.com",
        tel: "+16025022246",
        social: [
            {
                name: "GitHub",
                url: "https://github.com/tanvi-04",
                icon: FaGithub,
            },
            {
                name: "LinkedIn",
                url: "https://linkedin.com/in/tanvi-patel",
                icon: FaLinkedin,
            },
            {
                name: "Email",
                url: "mailto:tanvipatel0104@gmail.com",
                icon: FaEnvelope,
            },
        ],
    },
    education: [
        {
            school: "Arizona State University",
            degree: "Master of Science in Data Science, Analytics and Engineering",
            start: "2024",
            end: "2026",
            gpa: "3.56/4.0",
        },
        {
            school: "Gujarat Technological University",
            degree: "Bachelor of Engineering in Computer Science and Engineering",
            start: "2020",
            end: "2024",
            gpa: "4.0/4.0",
        },
    ],
    work: [
        {
            company: "Arizona State University",
            link: "https://asu.edu",
            badges: ["Data Analyst"],
            title: "Data Analyst",
            start: "Dec 2025",
            end: "Present",
            description: "Architected interactive dashboards and data pipelines to drive strategic initiatives.",
            points: [
                "Architected interactive dashboards using Tableau and Power BI, accelerating decision-making by 30%.",
                "Orchestrated end-to-end data preparation pipelines with Alteryx and Python, eliminating 50% of manual processing.",
                "Derived actionable insights from large-scale datasets by identifying trends and performance drivers.",
                "Contributed to a 15% increase in program engagement through targeted, KPI-driven strategic initiatives.",
            ],
        },
        {
            company: "Arizona State University",
            link: "https://asu.edu",
            badges: ["Research Assistant"],
            title: "Research Assistant",
            start: "Aug 2025",
            end: "Present",
            description: "Built unified ML frameworks and automated simulation experiments.",
            points: [
                "Built and deployed a unified K-means-guided ML framework inside a reproducible Python ETL pipeline.",
                "Improved predictive accuracy by 19% and training speed by 40% through adaptive model selection.",
                "Designed modular, object-oriented Python components for data ingestion, feature engineering, and model training.",
                "Increased workflow efficiency by 35% and made cross-model comparisons easier.",
                "Developed and executed 100+ automated simulation experiments on synthetic high-dimensional datasets.",
                "Reduced model variance by 22% and improved reliability of results.",
            ],
        },
        {
            company: "Arizona State University",
            link: "https://asu.edu",
            badges: ["Software Developer"],
            title: "Software Developer",
            start: "Dec 2024",
            end: "Dec 2025",
            description: "Built production-grade software components and backend services.",
            points: [
                "Built and maintained production-grade software components using Python, SQL, and RESTful APIs.",
                "Improved system reliability and reduced manual operational workflows by 30%.",
                "Designed and implemented backend services and automation pipelines with a focus on modularity.",
                "Decreased processing latency and deployment turnaround by 40%.",
                "Collaborated in an agile environment to translate requirements into scalable features.",
                "Delivered reusable code and accelerated internal application development.",
            ],
        },
        {
            company: "York IE",
            link: "https://york.ie",
            badges: ["Data Analyst"],
            title: "Data Analyst",
            start: "Jan 2024",
            end: "June 2024",
            description: "Conducted data analysis and market research.",
            points: [
                "Analyzed large, complex datasets using SQL and Python to uncover actionable insights, translating raw data into metrics that informed product, operations, or growth decisions.",
                "Built automated dashboards and reporting pipelines (Tableau/Looker/Power BI) with clearly defined KPIs, improving visibility into performance trends and enabling data-driven decision-making for stakeholders.",
                "Partnered with cross-functional teams (product, engineering, business) to define metrics, validate assumptions, and answer ambiguous questions through structured analysis and experimentation.",
                "Ensured data quality and analytical rigor by performing data validation, anomaly detection, and root-cause analysis, increasing trust in data used for executive-level reporting.",
            ],
        },
        {
            company: "Kalol Institute and Research Center",
            link: "", // User didn't provide a link, leaving empty or could search, but empty is safer
            badges: ["Software Developer Intern"],
            title: "Software Developer Intern",
            start: "June 2022",
            end: "May 2023",
            description: "Designed and implemented production-grade backend services and data pipelines.",
            points: [
                "Designed and implemented production-grade backend services using Python/Java and RESTful APIs, focusing on modular architecture, clean abstractions, and scalability under increasing data and user load.",
                "Built and optimized data processing pipelines (ETL, feature generation, validation) handling large-scale datasets, reducing end-to-end latency and improving system reliability through better error handling and logging.",
                "Applied software engineering best practices including unit/integration testing, version control (Git), code reviews, and CI-style workflows, ensuring high code quality and maintainability across team contributions.",
                "Collaborated cross-functionally with product and analytics stakeholders to translate ambiguous business requirements into well-defined technical solutions, demonstrating strong ownership from design through deployment.",
            ],
        },
    ],
    skills: [
        { name: "Python", icon: SiPython },
        { name: "SQL", icon: SiSqlite }, // Using Sqlite as generic SQL icon or could use postgres
        { name: "R", icon: SiR },
        { name: "JavaScript", icon: SiJavascript },
        { name: "React.js", icon: SiReact },
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Scala", icon: SiScala },
        { name: "Kotlin", icon: SiKotlin },
        { name: "Tableau", icon: SiTableau },
        { name: "Power BI", icon: FaChartBar }, // Fallback to generic chart
        { name: "AWS", icon: FaAws },
        { name: "Kafka", icon: SiApachekafka },
        { name: "Spark", icon: SiApachespark },
        { name: "Docker", icon: SiDocker },
        { name: "Git", icon: SiGit },
        { name: "CI/CD", icon: SiGithubactions },
    ],
    projects: [
        {
            title: "Vendor Performance Analysis",
            techStack: ["Python", "SQL", "Pandas", "SQLAlchemy", "ETL"],
            description: "End-to-end ETL pipeline for vendor data analysis.",
            points: [
                "Built an end-to-end ETL pipeline to ingest and transform data from 5+ CSV sources into SQLite.",
                "Reduced manual data preparation by 80% through automation.",
                "Performed exploratory data analysis with SQL and Python to surface cost fluctuations and inefficiencies.",
                "Improved supplier evaluation accuracy by 35% through reliability trend analysis.",
                "Added validation checks and unit-test style scripts to enforce data consistency across vendor datasets.",
                "Created visual reports tracking KPIs (Gross Profit, Profit Margin) over 1,000+ transactions.",
            ],
            link: {
                label: "GitHub",
                href: "https://github.com/tanvi-04/Vendor-Performance-Analysis",
            },
        },
        {
            title: "Bank Management System",
            techStack: ["SQL Server", "Database Design", "Optimization"],
            description: "Relational database design and optimization for banking operations.",
            points: [
                "Designed and normalized a relational database schema with 6+ interlinked tables.",
                "Reduced data redundancy by 30% and improved consistency across 10,000+ potential records.",
                "Optimized query performance with unique indexes and foreign key constraints.",
                "Achieved 40% faster transaction retrieval versus a denormalized design.",
                "Implemented an audit logging system (UserLog) with 50+ test records to ensure 100% traceability.",
                "Improved system reliability and security through robust schema design.",
            ],
            link: {
                label: "GitHub",
                href: "https://github.com/tanvi-04/Bank-Management-System",
            },
        },
        {
            title: "Book Recommendation System",
            techStack: ["Python", "Machine Learning", "Scikit-learn", "Streamlit"],
            description: "Content-based recommendation engine for books.",
            points: [
                "Developed a content-based recommendation engine using cosine similarity.",
                "Suggests books based on user reading history and preferences.",
                "Implemented using Scikit-learn for similarity metrics and Streamlit for the frontend interface.",
            ],
            link: {
                label: "GitHub",
                href: "https://github.com/tanvi-04/Book-Recommendation-system",
            },
        },
        {
            title: "HR Analytics Dashboard",
            techStack: ["Tableau", "Data Visualization", "Business Intelligence"],
            description: "Dashboard for analyzing employee attrition and retention.",
            points: [
                "Interactive dashboard analyzing employee attrition trends, performance metrics, and demographics.",
                "Identified key retention drivers and actionable insights for HR strategy.",
                "Visualized complex data points to make them accessible for non-technical stakeholders.",
            ],
            link: {
                label: "Tableau",
                href: "https://public.tableau.com/app/profile/tanvi.patel1400/viz/HRANALYTICSDASHBOARDEMPLOYEEATTRITION_17646870064490/HRANALYTICSDASHBOARDEMPLOYEEATTRITION?publish=yes",
            },
        },
        {
            title: "Citysense",
            techStack: ["Python", "Data Analysis", "Urban Computing"],
            description: "Urban data analysis for smart city planning.",
            points: [
                "Data-driven project analyzing urban datasets to derive insights for smarter city planning.",
                "Focused on resource allocation and optimizing urban infrastructure.",
                "Utilized Python libraries for data processing and visualization.",
            ],
            link: {
                label: "GitHub",
                href: "https://github.com/tanvi-04/citysense",
            },
        },
    ],
    qAndA: [
        {
            question: "Who are you?",
            answer: "I am a Data Analyst and Machine Learning–focused professional with hands-on experience in data analytics, software development, and research-driven AI/ML model development at Arizona State University."
        },
        {
            question: "What is your educational background?",
            answer: "I am currently pursuing my graduate studies in the United States and working in multiple technical roles at Arizona State University, including Data Analyst, Software Developer, and Research Assistant."
        },
        {
            question: "What roles are you targeting?",
            answer: "I am primarily targeting Data Scientist, Data Analyst, Data Engineer, and Machine Learning Engineer roles."
        },
        {
            question: "Are you a student or a full-time professional?",
            answer: "I am a graduate student with professional experience working in technical roles at a large public university."
        },
        {
            question: "Are you authorized to work in the U.S.?",
            answer: "I am currently authorized to work in the U.S. under F-1 student work authorization and will require visa sponsorship in the future."
        },
        {
            question: "What are your core technical skills?",
            answer: "My core skills include Python, SQL, data analysis, machine learning, data visualization, automation, and backend development."
        },
        {
            question: "What programming languages do you use?",
            answer: "Primarily Python and SQL. I also have experience with Java, REST APIs, and scripting for automation."
        },
        {
            question: "What data tools do you use?",
            answer: "I use Python (Pandas, NumPy, Scikit-learn), SQL, Tableau, Power BI, Alteryx, and Excel for analysis and reporting."
        },
        {
            question: "What machine learning techniques do you know?",
            answer: "I have worked with supervised learning, classification, regression, feature engineering, model evaluation, and experimental model design."
        },
        {
            question: "Do you have experience with statistics?",
            answer: "Yes. I apply descriptive and inferential statistics, hypothesis testing, correlation analysis, and performance evaluation in my projects."
        },
        {
            question: "What do you do as a Data Analyst at Arizona State University?",
            answer: "I analyze large institutional datasets, automate reporting workflows, build dashboards, and deliver insights that support operational and strategic decision-making."
        },
        {
            question: "What impact did your work have?",
            answer: "My analytics solutions improved decision-making speed, reduced manual effort by over 50%, and supported data-driven planning across departments."
        },
        {
            question: "What visualization tools do you use?",
            answer: "I primarily use Tableau and Power BI, along with Python-based visualizations when needed."
        },
        {
            question: "How do you handle messy data?",
            answer: "I follow a structured process: data profiling, cleaning, validation, transformation, and documentation to ensure accuracy and reliability."
        },
        {
            question: "What do you do as a Software Developer?",
            answer: "I design and develop backend components, APIs, and data-processing scripts that support internal applications and analytics systems."
        },
        {
            question: "What technologies do you use as a developer?",
            answer: "Python, SQL, REST APIs, Git, modular architecture, and CI-based workflows."
        },
        {
            question: "Do you follow software engineering best practices?",
            answer: "Yes. I focus on clean code, modular design, version control, documentation, and reliability."
        },
        {
            question: "What is your role as a Research Assistant?",
            answer: "I work on developing a novel machine learning model under faculty guidance, focusing on architecture design, experimentation, and evaluation."
        },
        {
            question: "Is your research applied or theoretical?",
            answer: "It is applied research with strong emphasis on experimentation, model performance, and real-world feasibility."
        },
        {
            question: "Have you built ML models from scratch?",
            answer: "Yes. I have designed and implemented models from the ground up, not just applied pre-trained solutions."
        },
        {
            question: "How do you evaluate ML models?",
            answer: "I use appropriate metrics, cross-validation, error analysis, and iterative improvement based on results."
        },
        {
            question: "What are your most important projects?",
            answer: "Key projects include a Book Recommendation System, HR Analytics Dashboard, Vendor Performance Analysis, CitySense, and an AI-powered job matching system."
        },
        {
            question: "What is the Book Recommendation System?",
            answer: "It is a machine learning-based system that recommends books using user behavior and similarity techniques."
        },
        {
            question: "What is the HR Analytics Dashboard?",
            answer: "A data visualization project that analyzes attrition, diversity, and workforce trends to support HR decision-making."
        },
        {
            question: "What is CitySense?",
            answer: "A smart-city analytics project focused on extracting insights from urban data for planning and optimization."
        },
        {
            question: "Do you have end-to-end project experience?",
            answer: "Yes. I handle data collection, cleaning, analysis, modeling, visualization, and presentation."
        },
        {
            question: "Why did you build this AI chatbot?",
            answer: "I built it to demonstrate applied AI, system thinking, and my ability to create intelligent, user-facing solutions."
        },
        {
            question: "How does this chatbot work?",
            answer: "It uses curated personal data, structured FAQs, and an AI model to answer questions about my profile accurately."
        },
        {
            question: "Have you worked with LLMs?",
            answer: "Yes. I have designed workflows using large language models for resume matching, job search automation, and analytics agents."
        },
        {
            question: "Do you build production-ready AI systems?",
            answer: "I focus on reliability, explainability, structured inputs, and practical deployment rather than demos alone."
        },
        {
            question: "How do you approach problem-solving?",
            answer: "I start by understanding the business goal, then break the problem into data, logic, and execution layers."
        },
        {
            question: "How do you prioritize accuracy vs speed?",
            answer: "I aim for a balance—quick iterations initially, followed by validation and refinement for production use."
        },
        {
            question: "Do you work well with non-technical stakeholders?",
            answer: "Yes. I translate technical insights into clear, actionable business language."
        },
        {
            question: "How do you handle ambiguity?",
            answer: "I ask clarifying questions, make assumptions explicit, and iterate based on feedback."
        },
        {
            question: "What kind of company do you want to work for?",
            answer: "I am interested in data-driven companies that value analytics, AI, and real-world impact."
        },
        {
            question: "What motivates you professionally?",
            answer: "Solving meaningful problems, building scalable systems, and turning data into actionable intelligence."
        },
        {
            question: "Are you open to internships?",
            answer: "Yes. I am actively seeking Spring 2026 internship opportunities."
        },
        {
            question: "Are you open to full-time roles?",
            answer: "Yes. I am open to full-time opportunities aligned with data and machine learning roles."
        },
        {
            question: "Where are you currently based?",
            answer: "I am currently based in the United States."
        },
        {
            question: "Are you open to relocation?",
            answer: "Yes, I am open to relocation for the right opportunity."
        },
        {
            question: "Are you open to remote roles?",
            answer: "Yes, I am open to remote, hybrid, and on-site roles."
        },
        {
            question: "How can someone contact you?",
            answer: "You can reach me through LinkedIn, email, or the contact form on my portfolio website."
        },
        {
            question: "Do you collaborate on projects?",
            answer: "Yes. I enjoy collaborating on data, ML, and automation projects."
        },
        {
            question: "Are you open to mentorship?",
            answer: "Yes. I value mentorship and continuous learning."
        },
        {
            question: "Where can I find your resume?",
            answer: "My resume is available for download directly from my portfolio website."
        },
        {
            question: "Why should someone hire you?",
            answer: "I combine strong data fundamentals, real-world experience, AI/ML depth, and a proactive, ownership-driven mindset."
        },
        {
            question: "What makes you different from other candidates?",
            answer: "I don’t just analyze data—I build systems, automate workflows, and think like a product owner."
        },
        {
            question: "Do you have production experience?",
            answer: "Yes. My work supports real users, stakeholders, and institutional operations."
        },
        {
            question: "What are you currently working on?",
            answer: "I am currently improving AI-powered automation projects, refining my portfolio, and preparing for Spring 2026 opportunities."
        },
        {
            question: "What’s next for you?",
            answer: "My next goal is to join a team where I can contribute to impactful data and AI solutions at scale."
        }
    ]
} as const;
