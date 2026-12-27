
import {
  GraduationCap,
  BookOpen,
  Award,
  Globe,
  Laptop,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface ProgramFaculty {
  name: string;
  slug: string;
  path: string;
  departments: string[];
}

export interface ProgramCategory {
  slug: string;
  type: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  basePath: string;
  faculties: ProgramFaculty[];
}

export const programs: ProgramCategory[] = [
  {
    slug: "undergraduate",
    type: "Undergraduate Programmes",
    tagline: "Start Strong",
    description:
      "Build a solid academic foundation with industry-focused bachelor's degrees designed for real-world impact.",
    icon: GraduationCap,
    basePath: "/programs/undergraduate",
    faculties: [
      {
        name: "Faculty of Engineering & Technology",
        slug: "engineering",
        path: "/programs/undergraduate/engineering",
        departments: [
          "Civil Engineering",
          "Mechanical Engineering",
          "Electrical Engineering",
          "Electronic Engineering",
          "Chemical Engineering",
          "Industrial Engineering",
          "Mechatronics Engineering",
          "Petroleum Engineering",
          "Biomedical Engineering",
          "Materials & Metallurgical Engineering",
          "Computer Engineering",
        ],
      },
      {
        name: "Faculty of Computing & AI",
        slug: "computing",
        path: "/programs/undergraduate/computing",
        departments: [
          "Computer Science",
          "Software Engineering",
          "Artificial Intelligence",
          "Cybersecurity",
        ],
      },
      {
        name: "Faculty of Business & Management",
        slug: "business",
        path: "/programs/undergraduate/business",
        departments: [
          "Accounting",
          "Marketing",
          "Business Administration",
          "Economics",
        ],
      },
      {
        name: "Faculty of Health Sciences",
        slug: "health-sciences",
        path: "/programs/undergraduate/health-sciences",
        departments: [
          "Nursing",
          "Public Health",
          "Biomedical Sciences",
        ],
      },
      {
        name: "Faculty of Law",
        slug: "law",
        path: "/programs/undergraduate/law",
        departments: [
          "Common Law",
          "International Law",
        ],
      },
    ],
  },

  {
    slug: "postgraduate",
    type: "Postgraduate Programmes",
    tagline: "Go Deeper",
    description:
      "Advance your expertise with degrees built for leadership, research, and professional excellence.",
    icon: BookOpen,
    basePath: "/programs/postgraduate",
    faculties: [
      {
        name: "Faculty of Engineering & Technology",
        slug: "engineering",
        path: "/programs/postgraduate/engineering",
        departments: [
          "M.Eng Civil Engineering",
          "M.Eng Mechanical Engineering",
          "M.Eng. Electrical & Electronic Engineering",
          "M.Eng. Mechatronics Engineering",
          "M.Eng. Industrial Engineering",
          "M.Eng. Renewable Energy Engineering",
          "M.Eng. Materials & Metallurgical Engineering",
          "M.Eng. Robotics & Automation Engineering",
          "Ph.D. Mechanical Engineering",
          "Ph.D. Civil Engineering",
          "Ph.D. Electrical & Electronic Engineering",
          "Ph.D. Computer Engineering",
          "Ph.D. Chemical Engineering",
          "Ph.D. Mechatronics Engineering",
          "Ph.D. Industrial Engineering",
          "Ph.D. Renewable Energy Engineering",
        ],
      },
      {
        name: "Faculty of Computing & AI",
        slug: "computing",
        path: "/programs/postgraduate/computing",
        departments: [
          "M.Sc. Computer Science",
          "M.Sc. Software Engineering",
          "M.Sc. Artificial Intelligence",
          "M.Sc. Cybersecurity",
          "M.Sc. Data Science",
          "M.Sc. Information Technology",
          "M.Sc. Human–Computer Interaction",
          "M.Sc. Cloud Computing",
          "Ph.D. Computer Science",
          "Ph.D. Artificial Intelligence",
          "Ph.D. Cybersecurity",
          "Ph.D. Data Science",
          "Ph.D. Software Engineering",
        ],
      },
      {
        name: "Faculty of Business & Management",
        slug: "business",
        path: "/programs/postgraduate/business",
        departments: [
          "Master of Business Administration (MBA)",
          "M.Sc. Accounting",
          "M.Sc. Finance",
          "M.Sc. Marketing",
          "M.Sc. Human Resource Management",
          "M.Sc. Business Analytics",
          "M.Sc. International Business",
          "M.Sc. Supply Chain Management",
          "Ph.D. Business Administration",
          "Ph.D. Accounting",
          "Ph.D. Finance",
          "Ph.D. Marketing",
          "Ph.D. Economics",
        ],
      },
      {
        name: "Faculty of Health Sciences",
        slug: "health",
        path: "/programs/postgraduate/health",
        departments: [
          "Master of Public Health (MPH)",
          "M.Sc. Nursing",
          "M.Sc. Public Health",
          "M.Sc. Medical Laboratory Science",
          "M.Sc. Health Information Management",
          "M.Sc. Nutrition & Dietetics",
          "Ph.D. Public Health",
          "Ph.D. Nursing",
          "Ph.D. Medical Laboratory Science",
          "Ph.D. Nutrition & Dietetics",
        ],
      },
      {
        name: "Faculty of Law",
        slug: "law",
        path: "/programs/postgraduate/law",
        departments: [
          "LL.M. (Master of Laws)",
          "LL.M. Commercial Law",
          "LL.M. International Law",
          "LL.M. Human Rights Law",
          "LL.M. Corporate & Financial Law",
          "Ph.D. Law",
          "Ph.D. International Law",
          "Ph.D. Commercial Law",
          "Ph.D. Constitutional Law",
        ],
      },
    ],
  },

  {
    slug: "certificates",
    type: "Professional Certificates",
    tagline: "Move Faster",
    description:
      "Gain practical, industry-recognized skills through flexible programmes designed for career advancement.",
    icon: Award,
    basePath: "/programs/certificates",
    faculties: [
      {
        name: "School of Computing & Digital Technologies",
        slug: "computing",
        path: "/programs/certificates/computing",
        departments: [
          "Data Analytics",
          "UI/UX Design",
          "Cloud Computing",
          "Mobile App Development",
          "Web Development",
        ],
      },
      {
        name: "School of Engineering & Technology",
        slug: "engineering",
        path: "/programs/certificates/engineering",
        departments: [
          "AutoCAD & CAD Design",
          "HVAC Systems",
          "Industrial Automation",
          "3D Printing Technology",
        ],
      },
      {
        name: "School of Business & Entrepreneurship",
        slug: "business",
        path: "/programs/certificates/business",
        departments: [
          "Digital Marketing",
          "Project Management",
          "Business Analytics",
          "Supply Chain Management",
        ],
      },
      {
        name: "School of Health Sciences",
        slug: "health",
        path: "/programs/certificates/health",
        departments: [
          "Public Health",
          "First Aid & CPR",
          "Nutrition & Wellness",
          "Medical Laboratory Techniques",
        ],
      },
    ],
  },

  {
    slug: "international",
    type: "International Programmes",
    tagline: "Think Global",
    description:
      "Expand your horizons through global partnerships, exchange programmes, and international learning opportunities.",
    icon: Globe,
    basePath: "/programs/international",
    faculties: [
      {
        name: "Student Exchange Programmes",
        slug: "exchange",
        path: "/programs/international/exchange",
        departments: [
          "Semester Abroad",
          "Summer Exchange",
          "Global Classroom Initiative",
        ],
      },
      {
        name: "Global Partnerships",
        slug: "partnerships",
        path: "/programs/international/partnerships",
        departments: [
          "Dual Degree Programmes",
          "Joint Research",
          "Academic Collaboration",
        ],
      },
      {
        name: "Global Learning",
        slug: "learning",
        path: "/programs/international/learning",
        departments: [
          "International Summer School",
          "International Winter School",
          "Global Leadership Programme",
        ],
      },
      {
        name: "Language & Cultural Studies",
        slug: "language",
        path: "/programs/international/language",
        departments: [
          "English Language Centre",
          "French Language Centre",
          "Chinese Language Centre",
          "Spanish Language Centre",
        ],
      },
    ],
  },

  {
    slug: "distance-learning",
    type: "Open & Distance Learning",
    tagline: "Learn Without Limits",
    description:
      "Access flexible learning opportunities designed to make quality education available wherever you are.",
    icon: Laptop,
    basePath: "/programs/distance-learning",
    faculties: [
      {
        name: "School of Business & Management",
        slug: "business",
        path: "/programs/distance-learning/business",
        departments: [
          "Online MBA",
          "PGD in Business Administration",
          "B.Sc. Business Administration",
        ],
      },
      {
        name: "School of Computing & Digital Technology",
        slug: "computing",
        path: "/programs/distance-learning/computing",
        departments: [
          "Online B.Sc Computer Science",
          "Diploma in Software Development",
          "Certificate in Data Analytics",
        ],
      },
      {
        name: "School of Education",
        slug: "education",
        path: "/programs/distance-learning/education",
        departments: [
          "B.Ed. Educational Management",
          "B.Ed. Adult Education",
          "PGDE (Postgraduate Diploma in Education)",
        ],
      },
      {
        name: "School of Social Sciences",
        slug: "social-science",
        path: "/programs/distance-learning/social-science",
        departments: [
          "B.Sc. Economics",
          "B.Sc. Psychology",
          "B.Sc. Public Administration",
          "Diploma in Criminology",
        ],
      },
    ],
  },
];
