export type SkillGroupId = "backend" | "frontend" | "mobile" | "desktop" | "computerVision" | "data";

export interface SkillGroup {
  id: SkillGroupId;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { id: "backend", items: ["Java", "Spring Boot", "ASP.NET Core", "Node.js", "FastAPI", "REST API"] },
  { id: "desktop", items: ["C#", ".NET", "WPF", "WinForms"] },
  { id: "frontend", items: ["React", "Next.js", "TypeScript"] },
  { id: "mobile", items: ["Flutter", "React Native", "Expo"] },
  { id: "computerVision", items: ["Python", "PyTorch", "OpenCV", "YOLO Pose"] },
  { id: "data", items: ["PostgreSQL", "SQL Server", "Linux", "Nginx", "Git"] },
];
