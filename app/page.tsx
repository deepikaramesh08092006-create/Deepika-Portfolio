"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Image from "next/image";

const skillGroups = [
  {
    title: "Cloud Technologies",
    description:
      "Cloud platforms, infrastructure management, deployment, monitoring and cloud operations.",
    skills: [
      "Amazon Web Services (AWS)",
      "Microsoft Azure",
      "AWS EC2",
      "Amazon S3",
      "AWS IAM",
      "Amazon VPC",
      "Amazon RDS",
      "AWS Lambda",
      "Amazon SQS",
      "CloudWatch",
      "CloudTrail",
      "Azure Virtual Machines",
      "Cloud Deployment",
      "Cloud Migration",
      "Cloud Infrastructure Management",
    ],
  },
  {
    title: "DevOps & Automation",
    description:
      "Tools and practices for application deployment, containerization and automated workflows.",
    skills: [
      "Docker",
      "Terraform",
      "Infrastructure as Code (IaC)",
      "CI/CD Pipelines",
      "GitHub Actions",
      "Git",
      "GitHub",
      "Nginx",
      "AWS CLI",
    ],
  },
  {
    title: "Machine Learning & AI",
    description:
      "Foundational understanding of machine learning concepts and model development.",
    skills: [
      "Machine Learning Fundamentals",
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Model Development",
      "Data Preprocessing",
      "Exploratory Data Analysis",
    ],
  },
  {
    title: "Programming & Data Analytics",
    description:
      "Programming languages and analytical tools used for data processing and problem-solving.",
    skills: [
      "Python",
      "SQL",
      "R Programming",
      "C Language",
      "Advanced Microsoft Excel",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
  },
  {
    title: "Operating Systems & Tools",
    description:
      "Working knowledge of operating systems and development environments.",
    skills: [
      "Linux Administration",
      "Ubuntu Linux",
      "Windows",
      "Jupyter Notebook",
      "Google Colab",
      "Microsoft Excel",
    ],
  },
];

const internships = [
  {
    role: "Cloud Engineer Intern",
    company: "Davine Technologies",
    period: "July 2026 – October 2026",
    description:
      "Gained practical experience in AWS cloud environments, with exposure to cloud infrastructure management, deployment activities, monitoring and resource administration. Worked with technologies including Terraform, Docker, Linux and AWS CLI while exploring cloud engineering workflows and real-world infrastructure requirements.",
    contributions: [
      "Explored AWS cloud infrastructure and cloud deployment processes.",
      "Gained exposure to infrastructure monitoring and cloud resource management.",
      "Worked with Terraform and Infrastructure as Code concepts.",
      "Developed practical familiarity with Docker, Linux and AWS CLI.",
      "Strengthened troubleshooting, documentation and cloud operations knowledge.",
    ],
  },
  {
    role: "Data Science & Machine Learning Intern",
    company: "Upskill Campus",
    period: "June 2026 – July 2026",
    description:
      "Participated in an industry-oriented internship focused on Data Science and Machine Learning. Applied Python-based techniques to data preparation, preprocessing and exploratory analysis, while developing machine learning models to study datasets and derive meaningful insights.",
    contributions: [
      "Performed data cleaning, preprocessing and exploratory data analysis using Python.",
      "Worked with datasets to understand patterns and analytical relationships.",
      "Explored machine learning approaches for practical problem-solving.",
      "Participated in hands-on project work and technical learning activities.",
    ],
  },
  {
    role: "Data Analytics Intern",
    company: "Skill High Technologies",
    period: "June 2025 – August 2025",
    description:
      "Worked with Python-based data analytics techniques to process datasets, explore data patterns and develop foundational analytical skills. Used commonly adopted Python libraries to prepare data and create visual representations that support data interpretation.",
    contributions: [
      "Used Pandas and NumPy for data analysis and preprocessing.",
      "Explored datasets to identify patterns and understand data characteristics.",
      "Created visualizations using Matplotlib.",
      "Developed foundational knowledge of analytical workflows and problem-solving.",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "CLOUD ENGINEERING",
    title: "TalentFlow AI – AWS Cloud-Based Recruitment Management System",
    description:
      "Designed and deployed cloud infrastructure for TalentFlow AI, an AI-powered recruitment management platform. Worked with AWS services to support application hosting, storage, database connectivity and backend processing. The project brought together cloud infrastructure, deployment, automation and application availability considerations.",
    details: [
      "Worked with Amazon EC2 for application hosting and compute resources.",
      "Used Amazon S3 for cloud storage.",
      "Explored Amazon RDS for database services.",
      "Worked with AWS Lambda, SQS and API Gateway.",
      "Configured load balancing and explored auto-scaling concepts.",
      "Used Terraform and Docker in the infrastructure and deployment workflow.",
      "Worked on cloud security, monitoring and infrastructure troubleshooting.",
    ],
    tags: ["AWS", "EC2", "S3", "RDS", "Lambda", "Terraform", "Docker"],
  },
  {
    number: "02",
    category: "CLOUD MIGRATION",
    title: "Cloud Migration and Optimization Using Microsoft Azure",
    description:
      "Worked on migrating a web application to Azure-based Ubuntu virtual machines. The project involved configuring the application environment, setting up web-server services and exploring cloud networking and application connectivity. Monitoring was implemented to observe infrastructure performance and support operational visibility.",
    details: [
      "Migrated a web application to Azure Ubuntu virtual machines.",
      "Configured Nginx for web-server hosting.",
      "Worked with Azure networking and connectivity configurations.",
      "Explored Load Balancer and NAT Gateway configurations.",
      "Used Azure Monitor to observe infrastructure performance.",
      "Configured CPU alerts for performance monitoring.",
    ],
    tags: ["Microsoft Azure", "Ubuntu", "Nginx", "Load Balancer", "Azure Monitor"],
  },
  {
    number: "03",
    category: "DEVOPS & AUTOMATION",
    title: "DevOps & Cloud Infrastructure Automation",
    description:
      "Developed a containerized web application and explored an automated delivery workflow using modern DevOps tools. The project combined Docker-based containerization, GitHub Actions, Nginx and HTTPS configuration with AWS infrastructure automation using Terraform.",
    details: [
      "Built a containerized web application using Docker.",
      "Worked with GitHub Actions to implement CI/CD workflows.",
      "Configured Nginx for web application delivery.",
      "Implemented HTTPS in the application workflow.",
      "Used Terraform to define AWS infrastructure resources.",
      "Worked with AWS VPC, EC2, Security Groups and S3.",
    ],
    tags: ["Docker", "GitHub Actions", "Nginx", "Terraform", "AWS", "CI/CD"],
  },
  {
    number: "04",
    category: "MACHINE LEARNING",
    title: "Crop and Weed Detection Using Machine Learning",
    description:
      "Developed a deep learning-based detection model using YOLO to identify and distinguish crops from weeds for precision agriculture. The project involved preparing image datasets, performing preprocessing and training the model to recognize target objects. Model performance was evaluated using detection metrics to understand prediction quality and reliability.",
    details: [
      "Prepared and organized image data for model development.",
      "Performed image preprocessing and dataset preparation.",
      "Used the YOLO framework for object detection and classification.",
      "Trained and evaluated the model using training and validation data.",
      "Reviewed precision, recall and mean Average Precision (mAP) metrics.",
      "Explored how machine learning can support agricultural applications.",
    ],
    tags: ["Python", "YOLO", "Deep Learning", "Machine Learning"],
  },
  {
    number: "05",
    category: "PREDICTIVE MAINTENANCE",
    title: "Intelligent Gearbox Fault Detection & Predictive Maintenance",
    description:
      "Developed a machine learning-based approach for identifying gearbox faults and supporting predictive maintenance. The project focused on preparing and understanding equipment-related data before applying classification techniques to recognize potential fault conditions and evaluate model performance.",
    details: [
      "Performed data preprocessing to prepare the dataset for analysis.",
      "Conducted exploratory data analysis to understand data patterns.",
      "Applied feature engineering during model preparation.",
      "Explored classification techniques for gearbox fault identification.",
      "Evaluated model performance as part of the predictive maintenance workflow.",
    ],
    tags: ["Python", "Machine Learning", "Classification", "Predictive Maintenance"],
  },
];

const education = [
  {
    qualification: "Bachelor of Science – Statistics",
    institution: "Dwaraka Doss Goverdhan Doss Vaishnav College, Chennai",
    period: "2024 – 2027",
    result: "CGPA: 7.64",
  },
  {
    qualification: "Higher Secondary – XII",
    institution: "Vijayantha Model Higher Secondary School, Avadi",
    period: "2023 – 2024",
    result: "Percentage: 94.17%",
  },
  {
    qualification: "S.S.L.C – CBSE",
    institution: "Vijayanta Senior Secondary School, Avadi (CBSE)",
    period: "2021 – 2022",
    result: "Percentage: 79.2%",
  },
];

const certifications = [
  "AWS Cloud Practitioner Essentials – Amazon Web Services",
  "AWS Technical Essentials – Amazon Web Services",
  "Python for Statistics – Futuro Focus",
  "Advanced Excel for Statistics – Futuro Focus",
  "Build Your First Chatbot – IBM SkillsBuild",
  "Machine Learning Using Python – Simplilearn",
  "Networking Basics – Cisco Networking Academy",
];

const languages = ["English", "Tamil", "Telugu"];

export default function Home() {
  const [displaySkills, setDisplaySkills] = useState<any[]>(skillGroups);
  const [displayInternships, setDisplayInternships] = useState<any[]>(internships);
  const [displayProjects, setDisplayProjects] = useState<any[]>(projects);
  const [displayEducation, setDisplayEducation] = useState<any[]>(education);
  const [displayCertifications, setDisplayCertifications] =
    useState<string[]>(certifications);

  useEffect(() => {
    async function loadPortfolio() {
      const [skills, internshipsData, projectsData, educationData, certificationsData] =
        await Promise.all([
          supabase.from("skills").select("*").eq("is_published", true).order("display_order"),
          supabase.from("internships").select("*").eq("is_published", true).order("display_order"),
          supabase.from("projects").select("*").eq("is_published", true).order("display_order"),
          supabase.from("education").select("*").eq("is_published", true).order("display_order"),
          supabase.from("certifications").select("*").eq("is_published", true).order("display_order"),
        ]);

      if (skills.data?.length) {
        const grouped = skills.data.reduce((groups: any, item: any) => {
          if (!groups[item.category]) {
            groups[item.category] = {
              title: item.category,
              description: "",
              skills: [],
            };
          }
          groups[item.category].skills.push(item.skill_name);
          return groups;
        }, {});
        setDisplaySkills(Object.values(grouped));
      }

      if (internshipsData.data?.length) {
        setDisplayInternships(
          internshipsData.data.map((item: any) => ({
            role: item.role,
            company: item.organization,
            period: item.start_date || item.end_date
              ? `${item.start_date ?? ""} – ${item.end_date ?? ""}`
              : "",
            description: item.description ?? "",
            contributions: [],
          }))
        );
      }

      if (projectsData.data?.length) {
        setDisplayProjects(
          projectsData.data.map((item: any, index: number) => ({
            number: String(index + 1).padStart(2, "0"),
            category: item.description?.split("\\n")[0] ?? "PROJECT",
            title: item.title,
            description: item.description ?? "",
            details: [],
            tags: item.technologies ?? [],
          }))
        );
      }

      if (educationData.data?.length) {
        setDisplayEducation(
          educationData.data.map((item: any) => ({
            qualification: item.qualification,
            institution: item.institution,
            period: `${item.start_year ?? ""} – ${item.end_year ?? ""}`,
            result: item.result ?? "",
          }))
        );
      }

      if (certificationsData.data?.length) {
        setDisplayCertifications(
          certificationsData.data.map((item: any) => item.certificate_name)
        );
      }
    }

    loadPortfolio();
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#130F22] text-white">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-[#493765] bg-[#130F22]/95 backdrop-blur-lg">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#home" className="text-2xl font-bold tracking-tight">
            DR<span className="text-[#A78BFA]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <a href="#about" className="transition hover:text-[#C4B5FD]">About</a>
            <a href="#skills" className="transition hover:text-[#C4B5FD]">Skills</a>
            <a href="#experience" className="transition hover:text-[#C4B5FD]">Internships</a>
            <a href="#projects" className="transition hover:text-[#C4B5FD]">Projects</a>
            <a href="#education" className="transition hover:text-[#C4B5FD]">Education</a>
            <a href="#contact" className="transition hover:text-[#C4B5FD]">Contact</a>
          </div>

          <a
            href="#contact"
            className="rounded-full border border-[#A78BFA] px-5 py-2 text-sm text-[#C4B5FD] transition hover:bg-[#A78BFA] hover:text-[#130F22]"
          >
            Let&apos;s Connect
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="relative flex min-h-[650px] flex-col items-center justify-center px-6 py-24 text-center"
      >
        <div className="absolute inset-0 -z-0 bg-[radial-gradient(ellipse_at_center,_rgba(167,139,250,0.13),_transparent_60%)]" />

        <div className="relative z-10">
          <div className="mx-auto mb-8 h-36 w-36 overflow-hidden rounded-full border-2 border-[#A78BFA] shadow-[0_0_35px_rgba(167,139,250,0.25)]">
            <Image
              src="/profile.png"
              alt="Deepika Ramesh"
              width={144}
              height={144}
              priority
              className="h-full w-full object-cover object-top"
            />
          </div>

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#A78BFA]">
            Statistics · Cloud Technologies · Data Science · DevOps
          </p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Deepika <span className="text-[#A78BFA]">Ramesh</span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-300 sm:text-lg">
            Bringing together statistical thinking, cloud technologies and
            analytical problem-solving to explore practical solutions through
            technology. My experience spans AWS cloud environments, DevOps
            practices, data science and machine learning projects.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#A78BFA] px-8 py-3 font-semibold text-[#130F22] transition hover:bg-[#C4B5FD]"
            >
              Explore My Work
            </a>
            <a
              href="#contact"
              className="rounded-full border border-[#493765] px-8 py-3 font-semibold text-white transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
            >
              Get in Touch
            </a><a
  href="/Deepika-Ramesh-Resume.pdf"
  download="Deepika-Ramesh-Resume.pdf"
  className="inline-flex items-center justify-center rounded-full border border-[#A78BFA] px-6 py-3 text-sm font-semibold text-[#C4B5FD] transition hover:bg-[#A78BFA] hover:text-white"
>
  Download Resume ↓
</a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#1B1530] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            A Little Introduction
          </p>
          <h2 className="text-4xl font-bold">
            About <span className="text-[#A78BFA]">Me</span>
          </h2>

          <div className="mt-10 grid gap-10 md:grid-cols-[1.5fr_1fr]">
            <div className="space-y-5 text-base leading-8 text-gray-300">
              <p>
                I am a B.Sc. Statistics undergraduate at Dwaraka Doss Goverdhan
                Doss Vaishnav College, Chennai, with a growing technical
                background across cloud computing, data analytics, DevOps and
                machine learning. My academic foundation in statistics has
                strengthened the way I approach data, analytical reasoning and
                problem-solving.
              </p>

              <p>
                My practical learning journey has included working with AWS
                cloud services, exploring Microsoft Azure environments and
                understanding how cloud infrastructure supports application
                deployment and availability. Through hands-on projects, I have
                worked with services and tools such as EC2, S3, RDS, Lambda,
                Terraform, Docker, Linux and AWS CLI.
              </p>

              <p>
                Alongside cloud engineering, I have developed experience in
                Python-based data analysis and machine learning workflows.
                These projects have involved data preparation, exploratory
                analysis, model development and performance evaluation. I enjoy
                understanding how different technologies connect and how
                analytical methods can be applied to practical challenges.
              </p>

              <p>
                I continue to strengthen my technical capabilities through
                internships, project work and structured learning. I value
                curiosity, consistency, adaptability and the opportunity to
                turn technical knowledge into useful solutions.
              </p>
            </div>

            <div className="rounded-2xl border border-[#493765] bg-[#241C3A] p-7">
              <h3 className="mb-6 text-xl font-semibold text-[#C4B5FD]">
                Areas of Focus
              </h3>

              {[
                "AWS Cloud & Infrastructure",
                "Cloud Deployment & Migration",
                "DevOps & Automation",
                "Data Science & Analytics",
                "Machine Learning",
                "Statistical Problem-Solving",
              ].map((item) => (
                <div
                  key={item}
                  className="mb-4 border-b border-[#493765] pb-4 text-gray-300 last:border-0"
                >
                  <span className="mr-3 text-[#A78BFA]">✦</span>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            My Technical Toolkit
          </p>
          <h2 className="text-4xl font-bold">
            Skills & <span className="text-[#A78BFA]">Technologies</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            My technical toolkit brings together cloud platforms, infrastructure
            technologies, DevOps tools, programming languages and analytical
            methods developed through coursework, internships and hands-on
            projects.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {displaySkills.map((group, index) => (
              <div
                key={group.title}
                className={`rounded-2xl border border-[#493765] bg-[#241C3A] p-7 transition hover:-translate-y-1 hover:border-[#A78BFA] ${
                  index === 0 ? "md:col-span-2" : ""
                }`}
              >
                <h3 className="text-xl font-semibold text-[#C4B5FD]">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {group.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {group.skills.map((skill: string) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#493765] bg-[#1B1530] px-4 py-2 text-sm text-gray-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Internships */}
      <section id="experience" className="bg-[#1B1530] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            Professional Experience
          </p>
          <h2 className="text-4xl font-bold">
            Internships & <span className="text-[#A78BFA]">Experience</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            Internship experiences that have helped me build practical
            familiarity with cloud engineering, data analytics and machine
            learning through guided learning and project-oriented work.
          </p>

          <div className="mt-12 space-y-7">
            {displayInternships.map((internship) => (
              <article
                key={internship.company}
                className="rounded-2xl border border-[#493765] bg-[#241C3A] p-7 md:p-9"
              >
                <div className="flex flex-col justify-between gap-3 md:flex-row">
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      {internship.role}
                    </h3>
                    <p className="mt-2 text-lg text-[#C4B5FD]">
                      {internship.company}
                    </p>
                  </div>
                  <span className="h-fit rounded-full border border-[#493765] px-4 py-2 text-sm text-gray-300">
                    {internship.period}
                  </span>
                </div>

                <p className="mt-6 leading-8 text-gray-300">
                  {internship.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {internship.contributions.map((item: string) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 text-gray-400">
                      <span className="text-[#A78BFA]">✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            Selected Work
          </p>
          <h2 className="text-4xl font-bold">
            Featured <span className="text-[#A78BFA]">Projects</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            A collection of projects demonstrating my exposure to AWS cloud
            infrastructure, cloud migration, DevOps automation, machine
            learning and predictive maintenance.
          </p>

          <div className="mt-12 grid gap-7">
            {projects.map((project) => (
              <article
                key={project.number}
                className="rounded-2xl border border-[#493765] bg-[#241C3A] p-7 transition hover:border-[#A78BFA] md:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <span className="text-3xl font-bold text-[#A78BFA]">
                    {project.number}
                  </span>
                  <span className="rounded-full bg-[#1B1530] px-4 py-2 text-xs font-semibold tracking-wider text-[#C4B5FD]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold leading-snug text-white">
                  {project.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-300">
                  {project.description}
                </p>

                <h4 className="mt-7 font-semibold text-[#C4B5FD]">
                  Project Highlights
                </h4>

                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex gap-3 text-sm leading-7 text-gray-400">
                      <span className="text-[#A78BFA]">✦</span>
                      {detail}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#493765] px-3 py-1.5 text-xs text-[#C4B5FD]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="bg-[#1B1530] px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            Academic Background
          </p>
          <h2 className="text-4xl font-bold">
            My <span className="text-[#A78BFA]">Education</span>
          </h2>

          <div className="mt-12 space-y-6">
            {displayEducation.map((item) => (
              <article
                key={item.qualification}
                className="rounded-2xl border border-[#493765] bg-[#241C3A] p-7 md:p-9"
              >
                <p className="text-sm font-medium text-[#A78BFA]">
                  {item.period}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {item.qualification}
                </h3>
                <p className="mt-3 text-gray-300">{item.institution}</p>
                <p className="mt-3 font-medium text-[#C4B5FD]">{item.result}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A78BFA]">
            Continuous Learning
          </p>
          <h2 className="text-4xl font-bold">
            Certifications & <span className="text-[#A78BFA]">Training</span>
          </h2>

          <p className="mt-5 max-w-3xl leading-8 text-gray-400">
            Learning programs and certifications that complement my academic
            background and practical project experience.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {	displayCertifications.map((certification) => (
              <div
                key={certification}
                className="flex items-start gap-4 rounded-xl border border-[#493765] bg-[#241C3A] p-5"
              >
                <span className="text-xl text-[#A78BFA]">✦</span>
                <p className="leading-7 text-gray-200">{certification}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="bg-[#1B1530] px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-semibold">
            Languages <span className="text-[#A78BFA]">Known</span>
          </h2>
          <div className="mt-6 flex flex-wrap gap-4">
            {languages.map((language) => (
              <span
                key={language}
                className="rounded-full border border-[#493765] bg-[#241C3A] px-6 py-3 text-gray-200"
              >
                {language}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
<section
  id="contact"
  className="bg-[#1B1530] px-6 py-24 text-center"
>
  <div className="mx-auto max-w-4xl">

    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#A78BFA]">
      Let's Build Connections
    </p>

    <h2 className="text-4xl font-bold text-white sm:text-5xl">
      Let's <span className="text-[#A78BFA]">Connect.</span>
    </h2>

    <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-gray-300">
      I welcome opportunities to connect with professionals, recruiters,
      technology enthusiasts and individuals working across cloud computing,
      DevOps, data science and analytics.

      With an academic foundation in Statistics and practical exposure
      through internships, technical training and project development,
      I am continuously expanding my understanding of technology and
      exploring opportunities to apply my knowledge to meaningful projects.

      Whether it is discussing technology, exchanging ideas, exploring
      professional opportunities or collaborating on innovative projects,
      I would be glad to connect and learn from the experience of others.
    </p>

    <div className="mt-10 flex flex-wrap justify-center gap-4">

      <a
        href="mailto:deepikaramesh08092006@gmail.com"
        className="rounded-full bg-[#A78BFA] px-8 py-3 font-semibold text-[#130F22] transition hover:bg-[#C4B5FD]"
      >
        Email Me →
      </a>

      <a
        href="https://www.linkedin.com/in/deepika-ramesh-profile/"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[#493765] px-8 py-3 font-semibold text-white transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
      >
        LinkedIn ↗
      </a>

      <a
        href="https://github.com/deepikaramesh08092006-create"
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-[#493765] px-8 py-3 font-semibold text-white transition hover:border-[#A78BFA] hover:text-[#C4B5FD]"
      >
        GitHub ↗
      </a>

    </div>

    <div className="mt-14 border-t border-[#493765] pt-8">
      <p className="text-sm leading-7 text-gray-400">
        Open to professional networking, knowledge sharing and
        opportunities across Cloud Technologies, DevOps,
        Data Science and Machine Learning.
      </p>
    </div>

  </div>
</section>

      {/* Footer */}
      <footer className="border-t border-[#493765] bg-[#1B1530] px-6 py-8 text-center">
        <p className="text-lg font-semibold">
          Deepika <span className="text-[#A78BFA]">Ramesh</span>
        </p>

        <p className="mt-3 text-xs tracking-[0.2em] text-gray-400">
          STATISTICS · CLOUD TECHNOLOGIES · DATA SCIENCE · DEVOPS
        </p>

        <p className="mt-5 text-sm text-gray-500">
          © 2026 Deepika Ramesh. All rights reserved.
        </p>
      </footer>
    </main>
  );
}