import {
  FiMonitor,
  FiServer,
  FiDatabase,
  FiCloud,
  FiLayers,
} from "react-icons/fi";

import { HiOutlineSparkles } from "react-icons/hi2";

export const technicalSkills = [
  {
    id: "frontend",
    icon: FiMonitor,
    value: 92,
  },
  {
    id: "backend",
    icon: FiServer,
    value: 91,
  },
  {
    id: "database",
    icon: FiDatabase,
    value: 90,
  },
  {
    id: "devops",
    icon: FiCloud,
    value: 88,
  },
  {
    id: "architecture",
    icon: FiLayers,
    value: 87,
  },
  {
    id: "ai",
    icon: HiOutlineSparkles,
    value: 93,
  },
] as const;