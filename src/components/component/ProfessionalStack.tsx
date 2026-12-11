
import {
  SiReact,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
} from "react-icons/si";

import { StackList } from "./StackList";

export function ProfessionalStack() {
  return (
    <StackList
      title="Stacks / Ferramentas"
      items={[
        {
          name: "React",
          icon: <SiReact className="text-[#61DAFB]" />,
        },
        {
          name: "Node.js",
          icon: <SiNodedotjs className="text-[#A3FA4B]" />,
        },
        {
          name: "PostgreSQL",
          icon: <SiPostgresql className="text-[#336791]" />,
        },
        {
          name: "Docker",
          icon: <SiDocker className="text-[#2496ED]" />,
        },
      ]}
    />
  );
}
