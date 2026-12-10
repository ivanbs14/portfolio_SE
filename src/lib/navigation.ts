export const sections = ["projects", "skills", "experience", "contact"] as const;

export type NavigationItem = "about" | (typeof sections)[number];
