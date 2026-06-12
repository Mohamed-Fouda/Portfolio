import { Linkedin, Github, FileText } from "lucide-react";
export interface NavItem {
  name: string;
  href: string;
  external: boolean;
  icon: any;
}

export const navItems: NavItem[] = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/mohamed-fouda-491b3b387/",
    external: true,
    icon: Linkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/Mohamed-Fouda",
    external: true,
    icon: Github,
  },
  {
    name: "CV",
    href: "https://drive.google.com/file/d/1cqcZGNOg0KHfi-5LO8IACgLygGU8hyed/view?usp=drive_link", // Replace with your actual Google Drive link
    external: true,
    icon: FileText,
  },
];
