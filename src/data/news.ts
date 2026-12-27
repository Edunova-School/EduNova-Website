
import Ai from "../assets/ai.webp";

export interface NewsSection {
  heading: string;
  body: string;
}

export interface NewsArticle {
  slug: string;
  category: string;
  title: string;
  summary: string;
  date: string;
  image?: string;
  featured?: boolean;
  content: NewsSection[];
}

export const news: NewsArticle[] = [
  {
    slug: "ai-robotics-innovation-center",
    category: "Campus",
    title: "EduNova Launches New AI & Robotics Innovation Center",
    summary:
      "EduNova opens its state-of-the-art AI & Robotics Innovation Center to foster research and technological innovation.",
    date: "December 18, 2026",
    image: Ai,
    featured: true,
    content: [
      {
        heading: "A New Chapter in Technological Innovation",
        body:
          "EduNova continues to strengthen its commitment to technological advancement with the launch of its AI and Robotics Innovation Center. The facility is designed to encourage practical learning, research and innovation.",
      },
      {
        heading: "Supporting Research and Practical Learning",
        body:
          "The centre will provide opportunities for students and researchers to explore artificial intelligence, robotics, automation and emerging technologies.",
      },
    ],
  },
  {
    slug: "2026-admissions-now-open",
    category: "Admissions",
    title: "2026 Admissions Now Open",
    summary:
      "Applications are now being accepted for undergraduate and postgraduate programmes. Prospective students are encouraged to apply before the September deadline.",
    date: "December 12, 2026",
    content: [
  {
    heading: "Applications Are Now Open",
    body: "EduNova is welcoming applications from prospective students interested in pursuing undergraduate and postgraduate studies. Applicants can explore the available programmes and select the academic path that best aligns with their interests and career ambitions.",
  },
  {
    heading: "Explore Our Programmes",
    body: "Prospective students are encouraged to review the admission requirements for their chosen programmes before beginning the application process. The university is committed to providing an accessible and supportive admissions experience.",
  },
  {
    heading: "How to Apply",
    body: "Interested applicants can begin their application through the EduNova online admission portal. Applicants should provide the required information and supporting documents and follow the instructions provided throughout the application process.",
  },
],
  },
  {
    slug: "top-emerging-universities",
    category: "Campus",
    title: "EduNova Ranks Among the Top Emerging Universities",
    summary:
      "EduNova has been recognized as one of the fastest-growing universities for excellence in teaching, research, and graduate employability.",
    date: "November 30, 2026",
    content: [
  {
    heading: "A Milestone in Institutional Development",
    body: "EduNova continues to pursue its ambition of becoming a leading institution for academic excellence, innovation and student development. Its growth reflects an ongoing commitment to strengthening the quality of education and the wider university experience.",
  },
  {
    heading: "Strengthening Teaching and Research",
    body: "The university places emphasis on effective teaching, research opportunities and practical learning. Through its academic programmes and institutional initiatives, EduNova seeks to equip students with the knowledge and skills required to contribute meaningfully to society.",
  },
  {
    heading: "Looking Towards the Future",
    body: "EduNova remains focused on expanding its academic capacity, encouraging innovation and building an environment where students and researchers can achieve their potential.",
  },
],
  },
  {
    slug: "national-engineering-challenge",
    category: "National",
    title: "Students Win National Engineering Challenge",
    summary:
      "A team of Mechanical and Computer Engineering students secured first place in the National Engineering Innovation Challenge with their autonomous agricultural drone.",
    date: "November 24, 2026",
    content: [
  {
    heading: "Students Demonstrate Engineering Excellence",
    body: "A team of students from the Mechanical and Computer Engineering disciplines represented EduNova at the National Engineering Innovation Challenge. Their project demonstrated the potential of engineering knowledge, creativity and collaboration in addressing practical challenges.",
  },
  {
    heading: "Innovation Through Practical Learning",
    body: "The team's autonomous agricultural drone project explored how engineering and technology can support modern agricultural practices. The project highlights the importance of combining theoretical knowledge with hands-on experimentation and problem-solving.",
  },
  {
    heading: "Encouraging the Next Generation of Innovators",
    body: "The achievement reflects the value of student participation in innovation-focused activities and competitions. EduNova continues to encourage students to develop ideas that can make meaningful contributions to their communities and industries.",
  },
],
  },
  {
    slug: "international-orientation-week",
    category: "International",
    title: "International Students Orientation Week Begins",
    summary:
      "EduNova welcomed students from over 25 countries during its International Orientation Week, promoting cultural exchange and academic integration.",
    date: "October 28, 2026",
    content: [
  {
    heading: "Welcoming Our International Community",
    body: "EduNova welcomed its international students during its International Orientation Week. The programme was designed to introduce new students to the university environment and help them become familiar with the academic and social opportunities available on campus.",
  },
  {
    heading: "Building Connections Across Cultures",
    body: "The orientation programme provided an opportunity for students from different backgrounds to interact, exchange experiences and begin building meaningful relationships within the university community.",
  },
  {
    heading: "Supporting a Smooth Transition",
    body: "Through orientation activities and student support initiatives, EduNova aims to help international students settle into university life, understand important academic expectations and make the most of their educational experience.",
  },
],
  },
];
