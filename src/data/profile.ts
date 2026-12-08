export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  href: string;
  handle: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  scoreLabel: string;
  status: 'In Progress' | 'Completed';
}

export interface TrainingEntry {
  title: string;
  provider: string;
  status: 'Completed' | 'In Progress';
  note: string;
}

export interface ResumeConfig {
  /** Set to true once public/resume/Thamu_G_Resume.pdf is placed in the repo. */
  available: boolean;
  /** Relative path under public/ resolved with import.meta.env.BASE_URL. */
  relativePath: string;
  filename: string;
}

export interface ProfileData {
  name: string;
  shortBrand: string;
  introGreeting: string;
  headline: string;
  heroHeadline: string;
  heroSubheadline: string;
  location: string;
  availabilityStatus: string;
  email: string;
  socialLinks: SocialLink[];
  resume: ResumeConfig;
  about: {
    summary: string;
    highlights: { title: string; detail: string }[];
  };
  education: EducationEntry[];
  training: TrainingEntry[];
}

export const profile: ProfileData = {
  name: 'Thamu G',
  shortBrand: 'THAMU.DEV',
  introGreeting: "Hello, I'm Thamu G",
  headline: 'Python Developer | Machine Learning | Computer Vision',
  heroHeadline: 'Building Intelligent Systems.',
  heroSubheadline:
    'I build intelligent software solutions that combine artificial intelligence, computer vision and backend engineering to solve real-world problems.',
  location: 'Coimbatore, Tamil Nadu, India',
  availabilityStatus: 'Open to entry-level opportunities',
  email: 'thamut475@gmail.com',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/ThamuThamu',
      handle: 'github.com/ThamuThamu',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/thamu-g-159035290/',
      handle: 'linkedin.com/in/thamu-g-159035290',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:thamut475@gmail.com',
      handle: 'thamut475@gmail.com',
    },
  ],
  resume: {
    available: true,
    relativePath: 'resume/Thamu_G_Resume.pdf',
    filename: 'Thamu_G_Resume.pdf',
  },
  about: {
    summary:
      'I am an MCA student graduating in 2027 with hands-on experience building AI, computer vision, and backend applications. My projects focus on combining deterministic Python/FastAPI architectures with real-time vision pipelines and local LLM tooling.',
    highlights: [
      {
        title: 'Practical Problem-Solving',
        detail:
          'Translating real-world constraints—such as GPU VRAM limits and noisy IoT sensors—into reliable software.',
      },
      {
        title: 'AI-Powered Application Development',
        detail:
          'Integrating local Ollama (Llama 3.2) models with structured tool calling and deterministic fallbacks.',
      },
      {
        title: 'Real-Time Computer Vision Systems',
        detail:
          'Building multi-camera YOLOv8n, ByteTrack, InsightFace, OpenCV, and RapidOCR pipelines.',
      },
      {
        title: 'Backend Architecture & Databases',
        detail:
          'Designing FastAPI REST/WebSocket services backed by PostgreSQL, SQLite, SQLAlchemy, and Alembic.',
      },
      {
        title: 'Continuous Technical Learning',
        detail:
          'Expanding applied knowledge across deep learning, LangChain, and Microsoft Semantic Kernel.',
      },
    ],
  },
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Bharathiar University',
      period: '2025–2027',
      scoreLabel: 'Current academic performance: 78%',
      status: 'In Progress',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Paavendhar College of Arts & Science',
      period: 'Completed in 2025',
      scoreLabel: 'Final percentage: 72%',
      status: 'Completed',
    },
  ],
  training: [
    {
      title: 'AWS AI Practitioner Learning Programme',
      provider: 'Udacity',
      status: 'Completed',
      note: 'Completed structured learning programme covering foundational AI/ML and cloud AI concepts.',
    },
    {
      title: 'AI Data Scientist with Deep Learning',
      provider: 'TNBOCW',
      status: 'In Progress',
      note: 'Ongoing training focused on applied data science and deep learning workflows.',
    },
  ],
};
