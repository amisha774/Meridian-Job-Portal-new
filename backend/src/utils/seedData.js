import fs from "node:fs/promises";
import path from "node:path";
import { Application } from "../models/Application.js";
import { Company } from "../models/Company.js";
import { Job } from "../models/Job.js";
import { Notification } from "../models/Notification.js";
import { SavedJob } from "../models/SavedJob.js";
import { User } from "../models/User.js";
import { analyzeResumeBuffer } from "../services/resumeAnalyzer.js";
function buildMinimalSamplePdf(textLines) {
  const escapedLines = textLines.map((line) => line.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)")).map((line, i) => `BT /F1 11 Tf 54 ${740 - i * 18} Td (${line}) Tj ET`).join("\n");
  const streamContent = `${escapedLines}
`;
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >> endobj",
    `4 0 obj << /Length ${Buffer.byteLength(streamContent, "utf8")} >> stream
${streamContent}endstream endobj`,
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj"
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${obj}
`;
  }
  const xrefPos = Buffer.byteLength(pdf, "utf8");
  pdf += `xref
0 ${objects.length + 1}
0000000000 65535 f 
`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, "0")} 00000 n 
`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>
startxref
${xrefPos}
%%EOF
`;
  return Buffer.from(pdf, "utf8");
}
async function seedDatabaseIfEmpty() {
  const existingUsers = await User.countDocuments();
  if (existingUsers > 0) {
    return;
  }
  console.log("[Seed] Initializing Meridian sample dataset...");
  const resumeDir = path.resolve(process.cwd(), "uploads/resumes");
  await fs.mkdir(resumeDir, { recursive: true });
  const samplePdfBuffer = buildMinimalSamplePdf([
    "Marcus Chen - Senior Full-Stack Engineer",
    "Bengaluru, Karnataka | marcus.chen@meridian.io | github.com/mchen",
    "SUMMARY",
    "Full-stack software engineer with 6+ years building TypeScript, React, Node.js, and MongoDB platforms.",
    "Reduced API p95 latency by 42% and scaled real-time telemetry workflows to 120k daily users.",
    "EXPERIENCE",
    "Staff Software Engineer - Verve Systems (2023 - Present)",
    "Built distributed Express microservices, GraphQL federation, Docker, and Kubernetes pipelines on AWS.",
    "Senior Frontend Engineer - ArcLight Labs (2020 - 2023)",
    "Architected design systems using React, TypeScript, Redux, and Tailwind CSS with 99% accessibility coverage.",
    "EDUCATION",
    "B.Tech Computer Science - IIT Bombay",
    "SKILLS",
    "React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Docker, AWS, GraphQL, Socket.IO, Redux"
  ]);
  const sampleResumePath = path.join(resumeDir, "sample-resume-marcus-chen.pdf");
  await fs.writeFile(sampleResumePath, samplePdfBuffer);
  const sampleAnalysis = analyzeResumeBuffer(samplePdfBuffer, [
    "React",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "Express"
  ]);
  const seeker1 = await User.create({
    fullName: "Marcus Chen",
    email: "seeker@meridian.io",
    password: "Password123!",
    phone: "+91 98450 24120",
    role: "jobseeker",
    profileImage: "/src/assets/images/avatar_seeker_demo_1795108888973.jpg",
    headline: "Senior Full-Stack Engineer \xB7 React, TypeScript & Node.js",
    bio: "Product-minded full-stack engineer focused on resilient distributed APIs, accessible component architectures, and clean database design.",
    location: "Bengaluru, Karnataka",
    skills: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "Docker", "AWS", "Redux"],
    experience: [
      {
        title: "Senior Full-Stack Engineer",
        company: "Verve Systems",
        location: "Bengaluru, Karnataka",
        startDate: "2023-03",
        current: true,
        description: "Leading platform architecture for real-time analytics dashboards using React, TypeScript, Node.js, and MongoDB."
      },
      {
        title: "Frontend Engineer",
        company: "ArcLight Labs",
        location: "Hyderabad, Telangana",
        startDate: "2020-06",
        endDate: "2023-02",
        current: false,
        description: "Built high-density financial data tables and modular design tokens consumed by 14 product squads."
      }
    ],
    education: [
      {
        degree: "B.Tech in Computer Science",
        institution: "IIT Bombay",
        field: "Computer Science",
        year: "2020"
      }
    ],
    resume: {
      url: "/uploads/resumes/sample-resume-marcus-chen.pdf",
      originalName: "Marcus_Chen_Resume.pdf",
      size: samplePdfBuffer.length,
      uploadedAt: /* @__PURE__ */ new Date(),
      analysis: sampleAnalysis
    }
  });
  const seeker2 = await User.create({
    fullName: "Elena Rostova",
    email: "elena.rostova@meridian.io",
    password: "Password123!",
    phone: "+91 98201 99104",
    role: "jobseeker",
    headline: "Staff Product Designer \xB7 Design Systems & SaaS",
    bio: "Designing high-clarity enterprise tools, developer consoles, and editorial interfaces for scaling B2B teams.",
    location: "Mumbai, Maharashtra",
    skills: ["Figma", "UI/UX", "Design Systems", "React", "TypeScript", "Prototyping", "User Research"],
    experience: [
      {
        title: "Senior Product Designer",
        company: "LedgerFlow",
        location: "Mumbai, Maharashtra",
        startDate: "2021-08",
        current: true,
        description: "Owned core workflow ergonomics and unified 4 product surfaces under a shared token system."
      }
    ],
    education: [
      {
        degree: "M.Des. Interaction Design",
        institution: "NID Ahmedabad",
        field: "Interaction Design",
        year: "2019"
      }
    ],
    resume: {
      url: "/uploads/resumes/sample-resume-marcus-chen.pdf",
      originalName: "Elena_Rostova_Portfolio_CV.pdf",
      size: samplePdfBuffer.length,
      uploadedAt: /* @__PURE__ */ new Date(),
      analysis: sampleAnalysis
    }
  });
  const recruiter1 = await User.create({
    fullName: "Claire Vance",
    email: "recruiter@meridian.io",
    password: "Password123!",
    phone: "+91 98801 77412",
    role: "recruiter",
    profileImage: "/src/assets/images/avatar_recruiter_demo_1795108888993.jpg",
    headline: "VP of Talent Acquisition \xB7 Northstar Systems",
    location: "Bengaluru, Karnataka"
  });
  const recruiter2 = await User.create({
    fullName: "David Okafor",
    email: "david.okafor@meridian.io",
    password: "Password123!",
    phone: "+91 98490 33021",
    role: "recruiter",
    headline: "Engineering Recruiting Lead \xB7 Veridian Cloud",
    location: "Hyderabad, Telangana"
  });
  await User.create({
    fullName: "Amina Al-Mansoor",
    email: "admin@meridian.io",
    password: "Password123!",
    phone: "+91 98111 40100",
    role: "admin",
    headline: "Platform Operations Administrator",
    location: "Gurugram, Haryana"
  });
  const companies = await Company.insertMany([
    {
      name: "Northstar Systems",
      description: "Northstar Systems builds deterministic infrastructure telemetry and fleet orchestration software used by logistics and cloud engineering teams across India and globally.",
      banner: "/src/assets/images/company_campus_banner_1795108889735.jpg",
      website: "https://northstarsystems.example.com",
      location: "Bengaluru, Karnataka",
      industry: "Cloud Infrastructure",
      size: "200-500 employees",
      foundedYear: 2019,
      recruiter: recruiter1._id,
      isVerified: true
    },
    {
      name: "Atelier Grid",
      description: "Atelier Grid develops collaborative CAD and industrial workflow platforms for architectural studios and hardware engineering teams.",
      banner: "/src/assets/images/hero_modern_workspace_1795108889649.jpg",
      website: "https://ateliergrid.example.com",
      location: "Mumbai, Maharashtra",
      industry: "Design Software",
      size: "50-200 employees",
      foundedYear: 2021,
      recruiter: recruiter1._id,
      isVerified: true
    },
    {
      name: "Veridian Cloud",
      description: "Enterprise data warehousing and zero-trust observability platform engineered for regulated healthcare and fintech enterprises.",
      banner: "/src/assets/images/company_campus_banner_1795108889735.jpg",
      website: "https://veridiancloud.example.com",
      location: "Hyderabad, Telangana",
      industry: "Enterprise Data",
      size: "500-1,000 employees",
      foundedYear: 2018,
      recruiter: recruiter2._id,
      isVerified: true
    },
    {
      name: "Solis BioCompute",
      description: "Computational biology company applying high-throughput genomic modeling to accelerate therapeutic protein discovery.",
      website: "https://solisbio.example.com",
      location: "Pune, Maharashtra",
      industry: "Biotechnology",
      size: "100-250 employees",
      foundedYear: 2020,
      recruiter: recruiter2._id,
      isVerified: true
    },
    {
      name: "Quarry Logistics",
      description: "Autonomous freight routing, port scheduling, and carbon-ledger analytics across Indian rail, highway, and maritime corridors.",
      website: "https://quarrylogistics.example.com",
      location: "Gurugram, Haryana",
      industry: "Supply Chain",
      size: "250-500 employees",
      foundedYear: 2017,
      recruiter: recruiter1._id,
      isVerified: true
    },
    {
      name: "Kestrel Robotics",
      description: "Precision warehouse automation and vision-guided fulfillment robotics built for modern regional distribution hubs.",
      website: "https://kestrelrobotics.example.com",
      location: "Chennai, Tamil Nadu",
      industry: "Robotics & Hardware",
      size: "100-200 employees",
      foundedYear: 2020,
      recruiter: recruiter2._id,
      isVerified: true
    }
  ]);
  const inThirtyDays = new Date(Date.now() + 30 * 24 * 60 * 60 * 1e3);
  const inFortyFiveDays = new Date(Date.now() + 45 * 24 * 60 * 60 * 1e3);
  const jobs = await Job.insertMany([
    {
      title: "Senior Full-Stack Engineer (MERN / TypeScript)",
      description: "Join Northstar Systems to architect high-throughput telemetry portals, real-time alerting pipelines, and modular React + TypeScript workspaces. You will partner directly with infrastructure engineers and product designers to deliver sub-100ms query interactions.",
      requirements: [
        "5+ years production experience with TypeScript, React, and Node.js",
        "Deep understanding of MongoDB schema design, indexing, and aggregation pipelines",
        "Experience with WebSockets / Socket.IO and event-driven architectures",
        "Track record shipping accessible, well-tested web applications"
      ],
      benefits: [
        "Comprehensive family medical & dental insurance",
        "\u20B91,50,000 annual home-office & learning stipend",
        "EPF & Gratuity benefits with wellness allowance",
        "Flexible hybrid schedule in Indiranagar and 24 days PTO"
      ],
      company: companies[0]._id,
      recruiter: recruiter1._id,
      location: "Bengaluru, Karnataka",
      salary: { min: 24e5, max: 32e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Hybrid",
      experience: "Senior",
      skills: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.IO", "AWS"],
      vacancies: 2,
      deadline: inFortyFiveDays,
      category: "Software Engineering",
      status: "active",
      isFeatured: true,
      applicantCount: 2
    },
    {
      title: "Staff Product Designer, Design Systems",
      description: "Lead the evolution of Atelier Grid\u2019s multi-surface design system. You will define typography scales, spatial math, accessible component tokens, and high-density canvas controls used by thousands of architects.",
      requirements: [
        "6+ years designing complex B2B SaaS or creative software tools",
        "Mastery of Figma component architecture and design tokens",
        "Strong fluency in CSS layout systems and WCAG AA accessibility"
      ],
      benefits: [
        "ESOP equity grant with annual liquidity events",
        "Studio hardware allowance and ergonomic setup",
        "Paid sabbaticals every 4 years"
      ],
      company: companies[1]._id,
      recruiter: recruiter1._id,
      location: "Mumbai, Maharashtra",
      salary: { min: 26e5, max: 35e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Hybrid",
      experience: "Lead",
      skills: ["Figma", "UI/UX", "React", "TypeScript", "Design Systems"],
      vacancies: 1,
      deadline: inThirtyDays,
      category: "Product Design",
      status: "active",
      isFeatured: true,
      applicantCount: 1
    },
    {
      title: "Principal Cloud Infrastructure Engineer",
      description: "Own multi-region Kubernetes control planes, zero-trust service meshes, and automated disaster recovery workflows for Veridian Cloud\u2019s enterprise data clusters.",
      requirements: [
        "7+ years operating production Linux, Docker, and Kubernetes fleets",
        "Expertise in Terraform, AWS/GCP networking, and observability stacks",
        "Strong scripting and systems programming in Go or Python"
      ],
      benefits: [
        "Top-tier base compensation + performance bonus",
        "100% remote flexibility across India",
        "Annual technical conference sponsorship"
      ],
      company: companies[2]._id,
      recruiter: recruiter2._id,
      location: "Hyderabad, Telangana",
      salary: { min: 32e5, max: 44e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Remote",
      experience: "Lead",
      skills: ["Kubernetes", "Docker", "AWS", "Go", "CI/CD", "System Design"],
      vacancies: 1,
      deadline: inFortyFiveDays,
      category: "DevOps & Cloud",
      status: "active",
      isFeatured: true,
      applicantCount: 0
    },
    {
      title: "Machine Learning Engineer, Computational Genomics",
      description: "Build scalable PyTorch training pipelines and protein-folding inference services to accelerate therapeutic candidate screening at Solis BioCompute.",
      requirements: [
        "M.Tech or Ph.D. in Computer Science, Computational Biology, or equivalent experience",
        "Hands-on production experience with PyTorch, Python, and distributed GPU clusters",
        "Strong foundation in statistical modeling and data pipelines"
      ],
      benefits: [
        "Research publication support and patent bonuses",
        "Full health & parental care coverage",
        "Relocation assistance to Pune"
      ],
      company: companies[3]._id,
      recruiter: recruiter2._id,
      location: "Pune, Maharashtra",
      salary: { min: 22e5, max: 30e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "On-site",
      experience: "Senior",
      skills: ["Python", "PyTorch", "Machine Learning", "Docker", "PostgreSQL"],
      vacancies: 2,
      deadline: inThirtyDays,
      category: "Data & AI",
      status: "active",
      isFeatured: true,
      applicantCount: 0
    },
    {
      title: "Frontend Engineer, Logistics Control Tower",
      description: "Craft responsive real-time dispatch tables, route timelines, and exception-resolution workflows for Quarry Logistics operators managing 40,000+ weekly shipments.",
      requirements: [
        "3+ years building data-intensive React and TypeScript applications",
        "Experience with Redux Toolkit, REST APIs, and automated testing (Jest/Cypress)",
        "Eye for clean typographic hierarchy and high-density table performance"
      ],
      benefits: [
        "Flexible hybrid work in Cyber City, Gurugram",
        "Cab reimbursement + annual wellness stipend"
      ],
      company: companies[4]._id,
      recruiter: recruiter1._id,
      location: "Gurugram, Haryana",
      salary: { min: 14e5, max: 20e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Hybrid",
      experience: "Mid Level",
      skills: ["React", "TypeScript", "Redux", "Tailwind CSS", "REST API", "Jest"],
      vacancies: 3,
      deadline: inFortyFiveDays,
      category: "Software Engineering",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Technical Product Manager, Fleet Orchestration",
      description: "Drive roadmap execution for Kestrel\u2019s warehouse robotics scheduling engine, collaborating with embedded engineers, operations directors, and enterprise retail partners.",
      requirements: [
        "4+ years in technical product management for B2B SaaS or robotics systems",
        "Fluency in SQL, telemetry analytics, and agile delivery frameworks",
        "Clear written and executive stakeholder communication"
      ],
      benefits: [
        "Competitive CTC + ESOPs",
        "24 days paid leave",
        "Comprehensive family health coverage"
      ],
      company: companies[5]._id,
      recruiter: recruiter2._id,
      location: "Chennai, Tamil Nadu",
      salary: { min: 20e5, max: 28e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "On-site",
      experience: "Senior",
      skills: ["Product Strategy", "Agile", "SQL", "Data Analysis", "Leadership"],
      vacancies: 1,
      deadline: inThirtyDays,
      category: "Product Management",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Backend API Engineer (Node.js & MongoDB)",
      description: "Design multi-tenant REST and GraphQL APIs, webhook delivery engines, and fine-grained RBAC authorization layers for Northstar\u2019s developer platform.",
      requirements: [
        "3+ years building production Node.js / Express services",
        "Solid MongoDB indexing, schema validation, and Redis caching experience"
      ],
      benefits: ["Remote-first engineering culture across India", "Learning budget & health coverage"],
      company: companies[0]._id,
      recruiter: recruiter1._id,
      location: "Remote, India",
      salary: { min: 16e5, max: 24e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Remote",
      experience: "Mid Level",
      skills: ["Node.js", "Express", "MongoDB", "Redis", "TypeScript", "REST API"],
      vacancies: 2,
      deadline: inFortyFiveDays,
      category: "Software Engineering",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Data Analytics Lead, Supply Chain Intelligence",
      description: "Transform multimodal shipping telemetry into executive KPI models, lane profitability forecasts, and carrier SLA benchmarks.",
      requirements: [
        "4+ years in analytics engineering using SQL, Python, and BI modeling",
        "Experience partnering with operations and finance stakeholders"
      ],
      benefits: ["Hybrid Gurugram schedule", "EPF match + generous paid leave"],
      company: companies[4]._id,
      recruiter: recruiter1._id,
      location: "Gurugram, Haryana",
      salary: { min: 15e5, max: 22e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Hybrid",
      experience: "Mid Level",
      skills: ["SQL", "Python", "Data Analysis", "PostgreSQL"],
      vacancies: 1,
      deadline: inThirtyDays,
      category: "Data & AI",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Product Marketing Manager, Enterprise Cloud",
      description: "Shape positioning, technical launch narratives, customer case studies, and sales enablement playbooks for Veridian Cloud\u2019s observability suite.",
      requirements: [
        "4+ years B2B technical product marketing experience",
        "Proven track record launching developer or infrastructure SaaS products"
      ],
      benefits: ["Remote friendly across India", "Performance bonus + full medical benefits"],
      company: companies[2]._id,
      recruiter: recruiter2._id,
      location: "Remote, India",
      salary: { min: 14e5, max: 20e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "Remote",
      experience: "Mid Level",
      skills: ["Product Strategy", "Data Analysis", "Leadership"],
      vacancies: 1,
      deadline: inFortyFiveDays,
      category: "Marketing & Growth",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Software Engineering Intern (Full-Stack)",
      description: "12-week paid engineering internship working alongside senior mentors on real-time collaboration features at Atelier Grid.",
      requirements: [
        "Pursuing B.Tech/M.Tech in Computer Science or related field",
        "Familiarity with React, JavaScript/TypeScript, and Git workflows"
      ],
      benefits: ["Competitive monthly stipend", "Relocation & meal allowance", "PPO conversion opportunity"],
      company: companies[1]._id,
      recruiter: recruiter1._id,
      location: "Mumbai, Maharashtra",
      salary: { min: 45e3, max: 60e3, currency: "INR", period: "monthly" },
      jobType: "Internship",
      workMode: "Hybrid",
      experience: "Entry Level",
      skills: ["React", "TypeScript", "JavaScript", "Git"],
      vacancies: 4,
      deadline: inThirtyDays,
      category: "Software Engineering",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Solutions Architect (Contract)",
      description: "6-month contract advising enterprise manufacturing clients on integrating Kestrel Robotics APIs with existing ERP and WMS environments.",
      requirements: [
        "5+ years in enterprise solutions architecture or integration engineering",
        "Strong experience with REST APIs, Microservices, and cloud security"
      ],
      benefits: ["Flexible remote engagement", "Option to convert to full-time"],
      company: companies[5]._id,
      recruiter: recruiter2._id,
      location: "Chennai, Tamil Nadu",
      salary: { min: 2200, max: 3200, currency: "INR", period: "hourly" },
      jobType: "Contract",
      workMode: "Remote",
      experience: "Senior",
      skills: ["Microservices", "REST API", "AWS", "System Design"],
      vacancies: 1,
      deadline: inFortyFiveDays,
      category: "Operations",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    },
    {
      title: "Junior UX Researcher & UI Designer",
      description: "Conduct structured usability sessions with engineering teams and translate findings into clean prototypes and component specs.",
      requirements: [
        "1-2 years experience in UX research and Figma prototyping",
        "Portfolio showcasing structured problem-solving"
      ],
      benefits: ["Mentorship from Staff Designers", "Health & learning stipend"],
      company: companies[1]._id,
      recruiter: recruiter1._id,
      location: "Mumbai, Maharashtra",
      salary: { min: 8e5, max: 12e5, currency: "INR", period: "yearly" },
      jobType: "Full-time",
      workMode: "On-site",
      experience: "Entry Level",
      skills: ["Figma", "UI/UX", "User Research"],
      vacancies: 1,
      deadline: inThirtyDays,
      category: "Product Design",
      status: "active",
      isFeatured: false,
      applicantCount: 0
    }
  ]);
  const interviewDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1e3);
  await Application.insertMany([
    {
      job: jobs[0]._id,
      applicant: seeker1._id,
      recruiter: recruiter1._id,
      resume: {
        url: "/uploads/resumes/sample-resume-marcus-chen.pdf",
        originalName: "Marcus_Chen_Resume.pdf"
      },
      coverLetter: "I have architected high-throughput React + TypeScript dashboards backed by Node.js and MongoDB over the last 6 years and would love to bring that rigor to Northstar Systems.",
      status: "interview",
      interviewDate,
      interviewMode: "Video",
      interviewLink: "https://meet.meridian.io/northstar-architecture-round",
      recruiterNotes: "Strong distributed telemetry background; advance to technical systems round."
    },
    {
      job: jobs[0]._id,
      applicant: seeker2._id,
      recruiter: recruiter1._id,
      resume: {
        url: "/uploads/resumes/sample-resume-marcus-chen.pdf",
        originalName: "Elena_Rostova_CV.pdf"
      },
      coverLetter: "Excited to collaborate across engineering and product design systems at Northstar Systems.",
      status: "shortlisted",
      recruiterNotes: "Great frontend design-engineering overlap."
    },
    {
      job: jobs[1]._id,
      applicant: seeker2._id,
      recruiter: recruiter1._id,
      resume: {
        url: "/uploads/resumes/sample-resume-marcus-chen.pdf",
        originalName: "Elena_Rostova_Portfolio_CV.pdf"
      },
      coverLetter: "Having unified 4 B2B surfaces into a single token architecture at LedgerFlow, Atelier Grid\u2019s Staff Product Designer role is a direct match.",
      status: "pending"
    }
  ]);
  await SavedJob.insertMany([
    { user: seeker1._id, job: jobs[6]._id },
    { user: seeker1._id, job: jobs[4]._id }
  ]);
  await Notification.insertMany([
    {
      user: seeker1._id,
      title: "Interview Scheduled: Senior Full-Stack Engineer",
      message: "Claire Vance scheduled a Video interview for Senior Full-Stack Engineer at Northstar Systems.",
      type: "interview",
      link: "/seeker/applications",
      isRead: false
    },
    {
      user: seeker1._id,
      title: "Resume Analysis Completed",
      message: `Your uploaded resume scored ${sampleAnalysis.score}/100 with ${sampleAnalysis.detectedSkills.length} recognized technical skills.`,
      type: "system",
      link: "/seeker/profile",
      isRead: true
    },
    {
      user: recruiter1._id,
      title: "New Candidate Application",
      message: "Elena Rostova applied for Staff Product Designer, Design Systems.",
      type: "application",
      link: "/recruiter/applicants",
      isRead: false
    }
  ]);
  console.log("[Seed] Meridian database seeded successfully.");
}
export {
  seedDatabaseIfEmpty
};
