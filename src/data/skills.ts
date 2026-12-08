export type TechIconId =
  | 'python'
  | 'javascript'
  | 'sql'
  | 'html'
  | 'fastapi'
  | 'api'
  | 'websocket'
  | 'streamlit'
  | 'ml'
  | 'pandas'
  | 'matplotlib'
  | 'opencv'
  | 'yolo'
  | 'bytetrack'
  | 'insightface'
  | 'ollama'
  | 'llama'
  | 'langchain'
  | 'semantic-kernel'
  | 'postgresql'
  | 'sqlite'
  | 'alembic'
  | 'git'
  | 'github'
  | 'vscode'
  | 'postman'
  | 'jupyter'
  | 'pytest';

export interface SkillItem {
  name: string;
  icon: TechIconId;
  note?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'cyan' | 'violet';
  featured?: boolean;
  spanClass: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming & Web Technologies',
    subtitle: 'Core languages and markup for backend services, data scripts, and web UIs',
    accent: 'cyan',
    featured: true,
    spanClass: 'md:col-span-3 lg:col-span-5',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'SQL', icon: 'sql' },
      { name: 'HTML', icon: 'html' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & API Development',
    subtitle: 'Async APIs, real-time WebSocket telemetry, and interactive data apps',
    accent: 'violet',
    featured: true,
    spanClass: 'md:col-span-3 lg:col-span-7',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'WebSockets', icon: 'websocket' },
      { name: 'Streamlit', icon: 'streamlit' },
    ],
  },
  {
    id: 'cv',
    title: 'Computer Vision',
    subtitle: 'Real-time detection, multi-object tracking, biometrics, and OCR pipelines',
    accent: 'cyan',
    featured: true,
    spanClass: 'md:col-span-3 lg:col-span-7',
    items: [
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'YOLO', icon: 'yolo' },
      { name: 'ByteTrack', icon: 'bytetrack' },
      { name: 'InsightFace', icon: 'insightface' },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI & LLM Integration',
    subtitle: 'Local inference, structured tool calling, and orchestration frameworks',
    accent: 'violet',
    featured: true,
    spanClass: 'md:col-span-3 lg:col-span-5',
    items: [
      { name: 'Ollama', icon: 'ollama', note: 'Practical project experience' },
      { name: 'Llama 3.2', icon: 'llama', note: 'Practical project experience' },
      { name: 'LangChain', icon: 'langchain', note: 'Hands-on Exposure' },
      {
        name: 'Microsoft Semantic Kernel',
        icon: 'semantic-kernel',
        note: 'Hands-on Exposure',
      },
    ],
  },
  {
    id: 'aiml',
    title: 'Artificial Intelligence & Machine Learning',
    subtitle: 'Data preprocessing, exploratory analysis, and classical ML workflows',
    accent: 'cyan',
    spanClass: 'md:col-span-2 lg:col-span-4',
    items: [
      { name: 'Machine Learning Fundamentals', icon: 'ml' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Matplotlib', icon: 'matplotlib' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Relational persistence and schema version management',
    accent: 'violet',
    spanClass: 'md:col-span-2 lg:col-span-4',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLite', icon: 'sqlite' },
      { name: 'Alembic', icon: 'alembic', note: 'Database migration tool' },
    ],
  },
  {
    id: 'tools',
    title: 'Development & Testing Tools',
    subtitle: 'Version control, API verification, notebooks, and automated testing',
    accent: 'cyan',
    spanClass: 'md:col-span-2 lg:col-span-4',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Jupyter Notebook', icon: 'jupyter' },
      { name: 'pytest', icon: 'pytest' },
    ],
  },
];
