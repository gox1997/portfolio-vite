import {
  SiCss3,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVisualstudiocode,
} from "react-icons/si";
import { FiActivity, FiCloud, FiCode, FiLayers, FiRadio, FiShield } from "react-icons/fi";

const technologyIcons = {
  "JavaScript": SiJavascript,
  "React": SiReact,
  "HTML5": SiHtml5,
  "CSS3": SiCss3,
  "Tailwind CSS": SiTailwindcss,
  "Vite": SiVite,
  "Next.js": SiNextdotjs,
  "TypeScript": SiTypescript,
  "Supabase": SiSupabase,
  "Supabase Auth": SiSupabase,
  "PostgreSQL": SiPostgresql,
  "Git": SiGit,
  "GitHub": SiGithub,
  "VS Code": SiVisualstudiocode,
  "Vercel": SiVercel,
  "Scaledrone": FiRadio,
  "OpenWeather API": FiCloud,
  "CSS Modules": FiLayers,
  "Zod": FiShield,
  "Vitest": FiActivity,
};

export function TechnologyIcon({ name, className = "" }) {
  const Icon = technologyIcons[name] || FiCode;
  return <Icon className={className} aria-hidden="true" focusable="false" />;
}

export default technologyIcons;
