"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Section =
  | "profile"
  | "skills"
  | "internships"
  | "projects"
  | "education"
  | "certifications";

const sections: { id: Section; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "skills", label: "Technical Skills" },
  { id: "internships", label: "Internships" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
];

const initialSkills = [
  ["Cloud Technologies — Primary Focus", [
    "Amazon Web Services (AWS)",
    "Microsoft Azure",
    "Cloud Infrastructure Management",
    "Cloud Computing",
    "Infrastructure as Code (IaC)",
    "Cloud Deployment",
    "Cloud Migration",
    "AWS EC2",
    "Amazon S3",
    "AWS IAM",
    "Amazon VPC",
    "Amazon RDS",
    "AWS Lambda",
    "Amazon SQS",
    "Amazon CloudWatch",
    "AWS CloudTrail",
    "Azure Virtual Machines",
    "Load Balancing",
    "Auto Scaling",
    "Cloud Monitoring and Logging",
    "IAM and Access Management",
    "Troubleshooting",
  ]],
  ["DevOps and Infrastructure Automation", [
    "Terraform",
    "Docker and Containerization",
    "CI/CD Pipelines",
    "Git and GitHub",
    "GitHub Actions",
    "Nginx",
    "AWS CLI",
    "Deployment Automation",
  ]],
  ["Operating Systems", [
    "Linux Administration",
    "Ubuntu Linux",
    "Windows",
  ]],
  ["Programming and Databases", [
    "Python",
    "SQL",
    "R Programming",
    "C Language",
    "C++",
    "HTML",
  ]],
  ["Machine Learning and AI", [
    "Machine Learning Fundamentals",
    "Supervised Learning",
    "Unsupervised Learning",
    "Reinforcement Learning",
    "Deep Learning",
  ]],
  ["Tools and Applications", [
    "Jupyter Notebook",
    "Microsoft Excel",
    "Oracle VirtualBox",
    "Microsoft Word",
    "Microsoft PowerPoint",
  ]],
  ["Professional Skills", [
    "Communication and Interpersonal Skills",
    "Analytical Problem-Solving",
    "Team Collaboration",
    "Adaptability",
    "Quick Learning",
  ]],
];

const initialInternships = [
  {
    organization: "Skill High Technologies",
    role: "Data Analytics Intern",
    description: `Duration: June 2025

Worked with Python-based data analysis techniques to explore datasets, prepare information for analysis and understand data patterns.

Responsibilities and Exposure:
- Used Python libraries, including Pandas and NumPy, for data analysis and preprocessing.
- Worked with datasets to explore data patterns and identify useful information.
- Created data visualizations using Matplotlib to support data interpretation.
- Developed foundational knowledge of analytical problem-solving and structured data workflows.
- Gained practical exposure to handling datasets and applying analytical techniques.

Technologies: Python, Pandas, NumPy, Matplotlib.`,
    start_date: null,
    end_date: null,
    display_order: 1,
    is_published: true,
  },
  {
    organization: "Upskill Campus / UniConverge Technologies",
    role: "Data Science and Machine Learning Intern",
    description: `Duration: August 2026

Participated in an industry-oriented Data Science and Machine Learning internship involving foundational machine learning concepts and practical project work.

Responsibilities and Exposure:
- Explored the fundamentals of data science and machine learning.
- Worked with Python-based data preprocessing and exploratory data analysis concepts.
- Developed an understanding of dataset preparation and model development.
- Explored machine learning workflows and model evaluation concepts.
- Worked on a computer vision-based crop and weed detection project.

Technologies: Python, Machine Learning, Computer Vision, YOLO, Google Colab.`,
    start_date: null,
    end_date: null,
    display_order: 2,
    is_published: true,
  },
  {
    organization: "YuvaIntern",
    role: "Cloud Engineering Trainee Intern",
    description: `Duration: August 2026

Gained project-based exposure to cloud computing, cloud infrastructure and automation concepts, with an emphasis on understanding how cloud-based solutions are designed and managed.

Responsibilities and Exposure:
- Explored cloud computing concepts and cloud infrastructure components.
- Gained practical exposure to cloud infrastructure configuration and automation tools.
- Developed foundational knowledge of designing, implementing and managing cloud-based solutions.
- Explored infrastructure setup and deployment concepts.
- Strengthened technical problem-solving skills through project-oriented learning.

Technologies: Cloud Computing, Cloud Infrastructure, Automation Concepts.`,
    start_date: null,
    end_date: null,
    display_order: 3,
    is_published: true,
  },
  {
    organization: "CodeSoft",
    role: "DevOps Intern",
    description: `Duration: To be confirmed.

Explored DevOps concepts and the role of automation in application development and deployment workflows.

Proposed description — verify against internship work:
- Developed an understanding of DevOps practices and application deployment workflows.
- Explored tools and concepts related to version control and development automation.
- Gained exposure to infrastructure and deployment-related processes.
- Strengthened understanding of collaboration between development and operations activities.

Technologies: To be confirmed from internship certificate or project work.`,
    start_date: null,
    end_date: null,
    display_order: 4,
    is_published: true,
  },
  {
    organization: "Davine Technologies",
    role: "Cloud Engineer Intern",
    description: `Duration: October 2026

Gained hands-on exposure to AWS Cloud and cloud engineering activities, including infrastructure deployment, monitoring and resource management.

Responsibilities and Exposure:
- Worked with AWS Cloud concepts involving infrastructure deployment and resource management.
- Explored cloud infrastructure configuration, monitoring and operational workflows.
- Gained practical exposure to Terraform, Docker, Linux and AWS CLI.
- Worked with cloud engineering project activities involving infrastructure and deployment processes.
- Developed an understanding of cloud networking, security, automation and troubleshooting.
- Strengthened practical knowledge of AWS-based cloud solutions and infrastructure operations.

Technologies: AWS, Terraform, Docker, Linux, AWS CLI.`,
    start_date: null,
    end_date: null,
    display_order: 5,
    is_published: true,
  },
];

const initialProjects = [
  {
    title: "TalentFlow AI – Cloud Infrastructure Deployment and Automation on AWS",
    description: `Category: Cloud Engineering | AWS | Infrastructure as Code

TalentFlow AI is an AI-powered recruitment management platform for which cloud infrastructure was configured and explored using Amazon Web Services. The project focused on establishing the infrastructure components required to host an application, manage resources and support application availability.

Implementation:
- Worked on deploying the TalentFlow AI web application using AWS infrastructure.
- Used Terraform to explore and implement Infrastructure as Code concepts.
- Configured and explored Amazon EC2 for application hosting.
- Worked with Amazon VPC and security groups for network configuration and access control.
- Configured an Application Load Balancer to support application traffic distribution.
- Used Amazon S3 for cloud-based object storage.
- Explored web server configuration and application connectivity.
- Worked on infrastructure troubleshooting to support application availability.`,
    technologies: [
      "AWS EC2",
      "VPC",
      "Security Groups",
      "Application Load Balancer",
      "Amazon S3",
      "Terraform",
    ],
    github_url: null,
    demo_url: null,
    display_order: 1,
    is_published: true,
  },
  {
    title: "Cloud Migration and Optimization Using Microsoft Azure",
    description: `Category: Cloud Engineering | Microsoft Azure | Cloud Migration

This project focused on migrating a web application to a Microsoft Azure environment and exploring the infrastructure components required to support application hosting, networking and performance monitoring.

Implementation:
- Migrated a web application to Azure Ubuntu Virtual Machines.
- Used Nginx for web server configuration.
- Configured Azure Virtual Network (VNet) components.
- Worked with Network Security Groups (NSG) to manage network access.
- Explored Azure Load Balancer configuration.
- Configured NAT Gateway concepts for network connectivity.
- Used Azure Monitor to observe infrastructure performance.
- Implemented CPU alerts to support performance monitoring and operational awareness.`,
    technologies: [
      "Microsoft Azure",
      "Azure Virtual Machines",
      "Ubuntu",
      "Nginx",
      "VNet",
      "NSG",
      "Load Balancer",
      "NAT Gateway",
      "Azure Monitor",
    ],
    github_url: null,
    demo_url: null,
    display_order: 2,
    is_published: true,
  },
  {
    title: "DevOps and Cloud Infrastructure Automation",
    description: `Category: DevOps | CI/CD | Cloud Automation

This project combined application containerization, deployment automation and cloud infrastructure provisioning. It explored how DevOps tools can support consistent application deployment and infrastructure management.

Implementation:
- Built a containerized web application using Docker.
- Used GitHub Actions to explore and implement CI/CD workflows.
- Configured Nginx for web application delivery.
- Worked on HTTPS implementation for secure application access.
- Used Terraform to automate AWS infrastructure provisioning.
- Configured AWS VPC and EC2 infrastructure components.
- Worked with security groups to manage access.
- Used Amazon S3 as part of the cloud infrastructure.`,
    technologies: [
      "Docker",
      "GitHub Actions",
      "Nginx",
      "HTTPS",
      "Terraform",
      "AWS VPC",
      "EC2",
      "Security Groups",
      "S3",
    ],
    github_url: null,
    demo_url: null,
    display_order: 3,
    is_published: true,
  },
  {
    title: "Crop and Weed Detection Using Machine Learning",
    description: `Category: Machine Learning | Deep Learning | Computer Vision

Developed a computer vision-based deep learning model using YOLO to identify and distinguish crops and weeds. The project focused on applying object detection techniques to precision agriculture, where automated identification can support agricultural monitoring and decision-making.

Implementation:
- Prepared an image dataset for crop and weed detection.
- Performed image preprocessing and dataset organization.
- Worked with training and validation datasets.
- Used the YOLO object detection framework for model development.
- Trained and evaluated the model using object detection evaluation metrics.
- Examined model performance through precision, recall and mean Average Precision (mAP).
- Tested the trained model on sample images to examine its detection output.

Results:
- Training images: 1,040
- Validation images: 260
- Precision: 0.815
- Recall: 0.783
- mAP@50: 0.850
- mAP@50–95: 0.567`,
    technologies: [
      "Python",
      "YOLO",
      "Deep Learning",
      "Computer Vision",
      "Google Colab",
    ],
    github_url: null,
    demo_url: null,
    display_order: 4,
    is_published: true,
  },
  {
    title: "Intelligent Gearbox Fault Detection and Predictive Maintenance",
    description: `Category: Machine Learning | Predictive Analytics

Developed a machine learning-based approach for gearbox fault detection and predictive maintenance. The project focused on preparing equipment-related data and applying classification techniques to identify potential gearbox faults.

Implementation:
- Performed data preprocessing to prepare the dataset for analysis.
- Conducted exploratory data analysis (EDA) to understand the data.
- Applied feature engineering to support model development.
- Explored classification techniques for identifying potential gearbox faults.
- Evaluated model performance to understand its ability to distinguish fault conditions.
- Examined the application of machine learning in predictive maintenance workflows.`,
    technologies: [
      "Python",
      "Machine Learning",
      "Data Preprocessing",
      "EDA",
      "Feature Engineering",
      "Classification",
    ],
    github_url: null,
    demo_url: null,
    display_order: 5,
    is_published: true,
  },
  {
    title: "Automated Multi-Tier Infrastructure Deployment Using Debian Virtual Machines",
    description: `Category: Cloud and Infrastructure | Linux | Virtualization

Configured a virtualized Linux environment using Debian and Oracle VirtualBox to explore multi-tier infrastructure deployment. The project focused on understanding server configuration, networking fundamentals, virtualization and Infrastructure as Code concepts.

Implementation:
- Configured a Debian-based virtualized environment using Oracle VirtualBox.
- Explored Linux system configuration and server setup.
- Worked with networking fundamentals in a virtual machine environment.
- Studied multi-tier infrastructure deployment concepts.
- Explored Infrastructure as Code (IaC) fundamentals.
- Developed an understanding of virtualization and infrastructure configuration.
- Practiced systematic troubleshooting of environment and configuration issues.`,
    technologies: [
      "Debian Linux",
      "Oracle VirtualBox",
      "Linux",
      "Networking Fundamentals",
      "Infrastructure as Code",
    ],
    github_url: null,
    demo_url: null,
    display_order: 6,
    is_published: true,
  },
];

const initialEducation = [
  {
    qualification: "Bachelor of Science – Statistics",
    institution: "Dwaraka Doss Goverdhan Doss Vaishnav College",
    location: "Chennai",
    start_year: 2024,
    end_year: 2027,
    result: "CGPA: 7.6",
    display_order: 1,
    is_published: true,
  },
  {
    qualification: "Higher Secondary – XII",
    institution: "Vijayantha Model Higher Secondary School",
    location: "Avadi",
    start_year: 2023,
    end_year: 2024,
    result: "Percentage: 94.17%",
    display_order: 2,
    is_published: true,
  },
  {
    qualification: "S.S.L.C.",
    institution: "Vijayanta Senior Secondary School",
    location: "Avadi (CBSE)",
    start_year: 2022,
    end_year: 2023,
    result: "Percentage: 79.2%",
    display_order: 3,
    is_published: true,
  },
];

const initialCertifications = [
  "Google Gemini AI & Notebook Fundamentals – Google for Education",
  "Python for Statistics – Futuro Focus",
  "Advanced Excel for Statistics – Futuro Focus",
  "Build Your First Chatbot – IBM SkillsBuild",
  "Machine Learning Using Python – Simplilearn",
  "Networking Basics – Cisco Networking Academy",
].map((name, index) => ({
  certificate_name: name,
  issuing_organization: null,
  issue_date: null,
  certificate_url: null,
  display_order: index + 1,
  is_published: true,
}));

const initialProfile = {
  full_name: "DEEPIKA R.",
  professional_title:
    "Statistics | Cloud Technologies | DevOps | Data Science",
  tagline:
    "Turning analytical thinking into practical technology solutions through cloud infrastructure, automation, data science and continuous learning.",
  introduction: `I am a B.Sc. Statistics undergraduate with an interest in cloud computing, infrastructure engineering, DevOps practices, data analytics and machine learning. My academic foundation in statistics, combined with practical exposure through internships and technical projects, has helped me develop an understanding of how technology can be applied to solve real-world problems.

My technical experience includes working with AWS and Microsoft Azure environments, exploring cloud infrastructure deployment, implementing Infrastructure as Code concepts using Terraform, working with Linux-based systems, and developing projects involving automation and application deployment.

Alongside cloud technologies, I have worked with Python, SQL, Microsoft Excel and machine learning concepts for data processing, analysis and model development.

I value continuous learning, structured problem-solving and hands-on experimentation. My objective is to contribute to technology-driven teams while strengthening my capabilities across cloud engineering, DevOps and data-oriented solutions.`,
  about: `My academic journey in Statistics has developed my interest in understanding data, identifying patterns and approaching problems analytically. As I explored technology beyond my academic curriculum, I became particularly interested in cloud computing and the infrastructure that supports modern applications.

Through internships and independent technical projects, I have explored cloud platforms, infrastructure configuration, deployment processes, automation, monitoring and troubleshooting. Working with AWS, Microsoft Azure, Terraform, Docker, Linux and related technologies has given me practical exposure to different areas of cloud and DevOps engineering.

I have also explored data science and machine learning through projects involving predictive maintenance and computer vision. These experiences have allowed me to work across different technical areas while developing a broader understanding of software systems and analytical solutions.

I continue to expand my technical knowledge through practical implementation, experimentation and structured learning.`,
  email: "",
  linkedin_url: "",
  github_url: "",
  resume_url: "",
  profile_image_url: "",
  is_published: true,
};

const tableForSection: Record<Section, string> = {
  profile: "profile",
  skills: "skills",
  internships: "internships",
  projects: "projects",
  education: "education",
  certifications: "certifications",
};

export default function AdminDashboard() {
  const router = useRouter();

  const [active, setActive] = useState<Section>("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [records, setRecords] = useState<Record<string, any[]>>({
    skills: [],
    internships: [],
    projects: [],
    education: [],
    certifications: [],
  });

  const [profile, setProfile] = useState(initialProfile);
  const [editor, setEditor] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    async function checkAdmin() {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        router.replace("/admin/login");
        return;
      }

      const { data: admin, error: adminError } = await supabase
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      await loadAllData();
      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  async function loadAllData() {
    const tables = [
      "skills",
      "internships",
      "projects",
      "education",
      "certifications",
    ];

    for (const table of tables) {
      const { data, error } = await supabase
        .from(table)
        .select("*")
        .order("display_order", { ascending: true });

      if (!error) {
        setRecords((previous) => ({
          ...previous,
          [table]: data ?? [],
        }));
      }
    }

    const { data: profileData } = await supabase
      .from("profile")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (profileData) {
      setProfile({
        ...initialProfile,
        ...profileData,
        full_name: profileData.full_name ?? "",
        professional_title: profileData.professional_title ?? "",
        email: profileData.email ?? "",
        linkedin_url: profileData.linkedin_url ?? "",
        github_url: profileData.github_url ?? "",
      });
    }
  }

  function getInitialRecords(section: Section): any[] {
    switch (section) {
      case "skills":
        return initialSkills.flatMap(([category, names]: any) =>
          names.map((skill_name: string, index: number) => ({
            category,
            skill_name,
            display_order: index + 1,
            is_published: true,
          }))
        );

      case "internships":
        return initialInternships;

      case "projects":
        return initialProjects;

      case "education":
        return initialEducation;

      case "certifications":
        return initialCertifications;

      default:
        return [];
    }
  }

  async function seedContent() {
    setSaving(true);
    setMessage("");

    try {
      for (const section of [
        "skills",
        "internships",
        "projects",
        "education",
        "certifications",
      ] as Section[]) {
        const table = tableForSection[section];

        const { count, error: countError } = await supabase
          .from(table)
          .select("*", { count: "exact", head: true });

        if (countError) throw countError;

        if ((count ?? 0) === 0) {
          const { error } = await supabase
            .from(table)
            .insert(getInitialRecords(section));

          if (error) throw error;
        }
      }

      const { data: existingProfile, error: profileError } = await supabase
        .from("profile")
        .select("id")
        .limit(1)
        .maybeSingle();

      if (profileError) throw profileError;

      if (existingProfile) {
        const { error } = await supabase
          .from("profile")
          .update({
            full_name: profile.full_name,
            professional_title: profile.professional_title,
            tagline: profile.tagline,
            introduction: profile.introduction,
            about: profile.about,
            email: profile.email,
            linkedin_url: profile.linkedin_url,
            github_url: profile.github_url,
            is_published: true,
          })
          .eq("id", existingProfile.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from("profile").insert({
          full_name: profile.full_name,
          professional_title: profile.professional_title,
          tagline: profile.tagline,
          introduction: profile.introduction,
          about: profile.about,
          email: profile.email,
          linkedin_url: profile.linkedin_url,
          github_url: profile.github_url,
          is_published: true,
        });

        if (error) throw error;
      }

      await loadAllData();
      setMessage(
        "Portfolio content loaded. Existing non-profile records were preserved."
      );
    } catch (error: any) {
      setMessage(error.message ?? "Unable to load portfolio content.");
    }

    setSaving(false);
  }

  async function saveProfile() {
    setSaving(true);
    setMessage("");

    const { data: existing, error: findError } = await supabase
      .from("profile")
      .select("id")
      .limit(1)
      .maybeSingle();

    if (findError) {
      setMessage(findError.message);
      setSaving(false);
      return;
    }

    const profileData = {
      full_name: profile.full_name,
      professional_title: profile.professional_title,
      tagline: profile.tagline,
      introduction: profile.introduction,
      about: profile.about,
      email: profile.email,
      linkedin_url: profile.linkedin_url,
      github_url: profile.github_url,
      resume_url: profile.resume_url,
      profile_image_url: profile.profile_image_url,
      is_published: profile.is_published,
    };

    const result = existing
      ? await supabase
          .from("profile")
          .update(profileData)
          .eq("id", existing.id)
      : await supabase.from("profile").insert(profileData);

    setMessage(
      result.error
        ? result.error.message
        : "Profile saved successfully!"
    );

    setSaving(false);
    await loadAllData();
  }

  async function saveRecord() {
    setSaving(true);
    setMessage("");

    try {
      const data = JSON.parse(editor);
      const table = tableForSection[active];

      if (active === "profile") return;

      const result = editingId
        ? await supabase
            .from(table)
            .update(data)
            .eq("id", editingId)
        : await supabase.from(table).insert(data);

      if (result.error) throw result.error;

      setEditor("");
      setEditingId(null);
      await loadAllData();
      setMessage("Record saved successfully!");
    } catch (error: any) {
      setMessage(
        error instanceof SyntaxError
          ? "Invalid JSON. Please check the record format."
          : error.message
      );
    }

    setSaving(false);
  }

  async function deleteRecord(id: number) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from(tableForSection[active])
      .delete()
      .eq("id", id);

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Record deleted successfully!");
      await loadAllData();
    }
  }

  async function togglePublish(record: any) {
    const { error } = await supabase
      .from(tableForSection[active])
      .update({ is_published: !record.is_published })
      .eq("id", record.id);

    if (error) {
      setMessage(error.message);
    } else {
      await loadAllData();
      setMessage("Publication status updated.");
    }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  function editRecord(record: any) {
    setEditingId(record.id);
    setEditor(JSON.stringify(record, null, 2));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#130F22] text-white">
        Loading Admin Dashboard...
      </main>
    );
  }

  const currentRecords = records[active] ?? [];

  return (
    <main className="min-h-screen bg-[#130F22] text-white">
      <header className="border-b border-[#493765] bg-[#1B1530] px-6 py-5">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#C4B5FD]">
              DEEPIKA R. — Admin Dashboard
            </h1>
            <p className="mt-1 text-sm text-gray-400">
              Manage your complete portfolio
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-lg border border-[#A78BFA] px-5 py-2 text-[#C4B5FD] hover:bg-[#493765]"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-8 rounded-xl border border-[#493765] bg-[#241C3A] p-6">
          <h2 className="text-xl font-semibold text-[#C4B5FD]">
            Portfolio Content Setup
          </h2>

          <p className="mt-2 text-sm text-gray-300">
            Load your approved portfolio content into your existing
            Supabase tables. Existing records in the five content
            tables will not be overwritten.
          </p>

          <button
            onClick={seedContent}
            disabled={saving}
            className="mt-5 rounded-lg bg-[#A78BFA] px-6 py-3 font-semibold text-[#130F22] hover:bg-[#C4B5FD] disabled:opacity-50"
          >
            {saving ? "Loading Content..." : "Load My Portfolio Content"}
          </button>
        </div>

        <div className="mb-8 flex flex-wrap gap-3">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => {
                setActive(section.id);
                setEditor("");
                setEditingId(null);
                setMessage("");
              }}
              className={`rounded-lg px-5 py-3 text-sm font-medium transition ${
                active === section.id
                  ? "bg-[#A78BFA] text-[#130F22]"
                  : "border border-[#493765] bg-[#241C3A] text-[#D1D5DB] hover:border-[#A78BFA]"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        {message && (
          <div className="mb-6 rounded-lg border border-[#A78BFA] bg-[#241C3A] p-4 text-sm text-[#C4B5FD]">
            {message}
          </div>
        )}

        {active === "profile" && (
          <section className="rounded-xl border border-[#493765] bg-[#241C3A] p-6">
            <h2 className="mb-6 text-2xl font-bold text-[#C4B5FD]">
              Profile Management
            </h2>

            <div className="grid gap-5">
              {(
                [
                  ["full_name", "Full Name"],
                  ["professional_title", "Professional Title"],
                  ["tagline", "Hero Tagline"],
                  ["email", "Email"],
                  ["linkedin_url", "LinkedIn URL"],
                  ["github_url", "GitHub URL"],
                  ["resume_url", "Resume URL"],
                  ["profile_image_url", "Profile Image URL"],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="mb-2 block text-sm text-[#C4B5FD]">
                    {label}
                  </label>

                  <input
                    value={profile[key] ?? ""}
                    onChange={(event) =>
                      setProfile({
                        ...profile,
                        [key]: event.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#493765] bg-[#130F22] p-3 text-white outline-none focus:border-[#A78BFA]"
                  />
                </div>
              ))}

              {(
                [
                  ["introduction", "Introduction"],
                  ["about", "About Me"],
                ] as const
              ).map(([key, label]) => (
                <div key={key}>
                  <label className="mb-2 block text-sm text-[#C4B5FD]">
                    {label}
                  </label>

                  <textarea
                    rows={9}
                    value={profile[key] ?? ""}
                    onChange={(event) =>
                      setProfile({
                        ...profile,
                        [key]: event.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#493765] bg-[#130F22] p-3 text-white outline-none focus:border-[#A78BFA]"
                  />
                </div>
              ))}
            </div>

            <button
              onClick={saveProfile}
              disabled={saving}
              className="mt-6 rounded-lg bg-[#A78BFA] px-6 py-3 font-semibold text-[#130F22] hover:bg-[#C4B5FD]"
            >
              {saving ? "Saving..." : "Save Profile"}
            </button>
          </section>
        )}

        {active !== "profile" && (
          <section className="rounded-xl border border-[#493765] bg-[#241C3A] p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#C4B5FD]">
                  {sections.find((item) => item.id === active)?.label}
                </h2>
                <p className="mt-1 text-sm text-gray-400">
                  {currentRecords.length} records in your database
                </p>
              </div>

              <button
                onClick={() => {
                  setEditingId(null);
                  setEditor(
                    JSON.stringify(
                      active === "skills"
                        ? {
                            category: "",
                            skill_name: "",
                            display_order: 1,
                            is_published: true,
                          }
                        : active === "internships"
                        ? {
                            organization: "",
                            role: "",
                            description: "",
                            start_date: null,
                            end_date: null,
                            display_order: 1,
                            is_published: true,
                          }
                        : active === "projects"
                        ? {
                            title: "",
                            description: "",
                            technologies: [],
                            github_url: null,
                            demo_url: null,
                            display_order: 1,
                            is_published: true,
                          }
                        : active === "education"
                        ? {
                            qualification: "",
                            institution: "",
                            location: "",
                            start_year: null,
                            end_year: null,
                            result: "",
                            display_order: 1,
                            is_published: true,
                          }
                        : {
                            certificate_name: "",
                            issuing_organization: "",
                            issue_date: null,
                            certificate_url: null,
                            display_order: 1,
                            is_published: true,
                          },
                      null,
                      2
                    )
                  );
                }}
                className="rounded-lg bg-[#A78BFA] px-5 py-3 font-semibold text-[#130F22]"
              >
                + Add New
              </button>
            </div>

            {editor && (
              <div className="mb-8 rounded-lg border border-[#493765] bg-[#130F22] p-5">
                <h3 className="mb-3 font-semibold text-[#C4B5FD]">
                  {editingId ? "Edit Record" : "New Record"}
                </h3>

                <p className="mb-3 text-xs text-gray-400">
                  Edit the record fields in JSON format. Keep the
                  database column names unchanged.
                </p>

                <textarea
                  rows={15}
                  value={editor}
                  onChange={(event) => setEditor(event.target.value)}
                  className="w-full rounded-lg border border-[#493765] bg-[#1B1530] p-4 font-mono text-sm text-white outline-none focus:border-[#A78BFA]"
                />

                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    onClick={saveRecord}
                    disabled={saving}
                    className="rounded-lg bg-[#A78BFA] px-5 py-2 font-semibold text-[#130F22]"
                  >
                    {saving ? "Saving..." : "Save Record"}
                  </button>

                  <button
                    onClick={() => {
                      setEditor("");
                      setEditingId(null);
                    }}
                    className="rounded-lg border border-[#493765] px-5 py-2 text-white"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {currentRecords.map((record) => (
                <div
                  key={record.id}
                  className="rounded-lg border border-[#493765] bg-[#1B1530] p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="break-words font-semibold text-white">
                        {record.skill_name ??
                          record.title ??
                          record.organization ??
                          record.qualification ??
                          record.certificate_name}
                      </h3>

                      <p className="mt-2 text-sm text-gray-400">
                        {record.category ??
                          record.role ??
                          record.institution ??
                          record.issuing_organization ??
                          ""}
                      </p>

                      {record.description && (
                        <p className="mt-3 whitespace-pre-line text-sm text-gray-300">
                          {record.description}
                        </p>
                      )}

                      {record.technologies && (
                        <p className="mt-3 text-xs text-[#C4B5FD]">
                          {record.technologies.join(" • ")}
                        </p>
                      )}

                      <p className="mt-3 text-xs text-gray-500">
                        {record.is_published
                          ? "Published"
                          : "Unpublished"}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => editRecord(record)}
                        className="rounded-md border border-[#A78BFA] px-3 py-2 text-xs text-[#C4B5FD]"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => togglePublish(record)}
                        className="rounded-md border border-[#493765] px-3 py-2 text-xs text-white"
                      >
                        {record.is_published ? "Unpublish" : "Publish"}
                      </button>

                      <button
                        onClick={() => deleteRecord(record.id)}
                        className="rounded-md border border-red-500/50 px-3 py-2 text-xs text-red-300"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {currentRecords.length === 0 && (
                <p className="rounded-lg border border-dashed border-[#493765] p-8 text-center text-gray-400">
                  No records found. Use Load My Portfolio Content
                  above to populate this section.
                </p>
              )}
            </div>
          </section>
        )}
      </div>

      <footer className="mt-12 border-t border-[#493765] py-6 text-center text-sm text-gray-500">
        DEEPIKA R. | Portfolio Administration
      </footer>
    </main>
  );
}