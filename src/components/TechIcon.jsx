import {
  SiExpress,
  SiFastapi,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { Database, Layers, Server } from 'lucide-react';

const ICON_MAP = {
  react: { Icon: SiReact, color: '#38BDF8' },
  redux: { Icon: SiRedux, color: '#A855F7' },
  javascript: { Icon: SiJavascript, color: '#FACC15' },
  typescript: { Icon: SiTypescript, color: '#60A5FA' },
  tailwind: { Icon: SiTailwindcss, color: '#38BDF8' },
  nodejs: { Icon: SiNodedotjs, color: '#4ADE80' },
  express: { Icon: SiExpress, color: '#F8FAFC' },
  fastapi: { Icon: SiFastapi, color: '#2DD4BF' },
  python: { Icon: SiPython, color: '#60A5FA' },
  mongodb: { Icon: SiMongodb, color: '#4ADE80' },
  postgresql: { Icon: SiPostgresql, color: '#60A5FA' },
  mysql: { Icon: SiMysql, color: '#38BDF8' },
  sql: { Icon: Database, color: '#F25C54' },
  mern: { Icon: Layers, color: '#EB3B4E' },
  api: { Icon: Server, color: '#EB3B4E' },
  git: { Icon: SiGit, color: '#FB923C' },
};

export default function TechIcon({ iconKey, className = 'h-4 w-4' }) {
  const entry = ICON_MAP[iconKey];
  if (!entry) {
    return <Layers className={className} aria-hidden="true" />;
  }
  const { Icon, color } = entry;
  return <Icon className={className} style={{ color }} aria-hidden="true" />;
}
