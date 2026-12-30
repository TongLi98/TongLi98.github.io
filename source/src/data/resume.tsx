import { Icons } from "@/components/icons";
import { Atom, Award, HomeIcon, Network, Sun, Zap } from "lucide-react";

export const DATA = {
  name: "Tong Li",
  initials: "TL",
  url: "https://tongli98.github.io",
  description:
    "PhD researcher at INRS, Canada. Catalysis for a cleaner future.",
  summary:
    "My research combines theoretical simulation with experimental validation to guide the design of catalytic materials and reaction pathways. I am especially interested in how light, plasma, and data-driven models can work together to improve CO₂ conversion.",
  avatarUrl: "/me.jpg",
  navbar: [
    { href: "#hero", icon: HomeIcon, label: "Home" },
    { href: "#research", icon: Atom, label: "Research" },
    { href: "#honors", icon: Award, label: "Honors" },
  ],
  contact: {
    email: "tong.li@inrs.ca",
    social: {
      GitHub: {
        url: "https://github.com/TongLi98",
        icon: Icons.github,
        navbar: true,
      },
      Email: {
        url: "mailto:tong.li@inrs.ca",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  research: [
    {
      title: "Photocatalysis",
      icon: Sun,
      description:
        "Exploring light-driven catalytic materials and charge-transfer pathways for sustainable chemical conversion.",
    },
    {
      title: "Plasma catalysis",
      icon: Zap,
      description:
        "Studying plasma-assisted catalytic reactions where energetic species activate stable molecules under milder conditions.",
    },
    {
      title: "CO₂ utilization",
      icon: Atom,
      description:
        "Designing catalytic materials and reaction pathways to convert carbon dioxide into useful chemicals and fuels.",
    },
    {
      title: "Machine learning",
      icon: Network,
      description:
        "Using data-driven methods to connect material descriptors, reaction performance, and catalyst design for CO₂ conversion.",
    },
  ],
  honors: [
    { title: "NSERC CGRS-D Scholarship", year: "2026" },
    { title: "FRQNT Scholarship", year: "2025" },
    { title: "Shanghai Outstanding Graduate Student", year: "2023" },
    { title: "Outstanding Graduate Student, University Level", year: "2023" },
    { title: "Academic Scholarship", year: "2023" },
    { title: "China National Scholarship", year: "2022" },
    {
      title:
        "Second Prize, National College Student Energy Conservation and Emission Reduction Competition",
      year: "2022",
    },
    { title: "Outstanding Graduate Student, University Level", year: "2022" },
    { title: "Academic Scholarship", year: "2021" },
    {
      title:
        "Jilin University Student Innovation and Entrepreneurship Training Program, National",
      year: "2019",
    },
  ],
} as const;
