// File: lib/data.ts  (ganti seluruh isinya, lalu edit sesuai data Anda)
import {
  Layers,
  Cpu,
  Code2,
  Palette,
  Database,
  Globe,
  GraduationCap,
  Briefcase,
} from "lucide-react";


export const profile = {
  name: "Rahmat Apandi",
  role: "Mahasiswa Informatika & Web Developer",
  tagline:
    "Saya membangun antarmuka web yang rapi, cepat, dan nyaman dipakai menggunakan Next.js, Tailwind CSS, dan shadcn/ui.",
  about:
    "Saya Rahmat Apandi, mahasiswa Informatika di Institut Teknologi Garut. Saya tertarik pada pengembangan web modern dan suka membangun aplikasi yang rapi, cepat, dan mudah dipakai. Saat ini saya mendalami Next.js, TypeScript, dan desain antarmuka, serta aktif mengerjakan proyek untuk memperkuat portofolio.",
  location: "Garut, Jawa Barat",
  email: "Rahmatapandi@gmail.com",
  github: "https://github.com/RahmatAP",
  linkedin: "https://www.linkedin.com/in/rahmat-apandi-730752453/",
  status: "Terbuka untuk magang & proyek freelance",
  photo: "/profil.jpeg",
};

export const skills = [
  { label: "Frontend", icon: Palette, items: ["Next.js", "React", "Tailwind CSS", "shadcn/ui"] },
  { label: "Backend", icon: Database, items: ["Node.js", "Prisma", "MySQL"] },
  { label: "Lainnya", icon: Globe, items: ["TypeScript", "Git & GitHub", "Motion"] },
];

export const projects = [
  {
    title: "Sistem Informasi Akademik",
    desc: "Aplikasi pengelolaan data mahasiswa dan jadwal kuliah berbasis Next.js dan MySQL.",
    tech: ["Next.js", "Prisma", "MySQL"],
    icon: Layers,
    link: "#",
  },
  {
    title: "AI Code Review Assistant",
    desc: "Meninjau pull request GitHub secara otomatis menggunakan model bahasa.",
    tech: ["TypeScript", "Tailwind", "API"],
    icon: Cpu,
    link: "#",
  },
  {
    title: "Portal UMKM & Katalog Digital",
    desc: "Etalase produk lokal yang responsif dengan antarmuka modern.",
    tech: ["shadcn/ui", "Motion", "Lucide"],
    icon: Code2,
    link: "#",
  },
];


export const journey = [
  {
    period: "2024 – Sekarang",
    title: "S1 Informatika",
    place: "Institut Teknologi Garut",
    desc: "Fokus pada pemrograman web, basis data, dan rekayasa perangkat lunak.",
    icon: GraduationCap,
  },
  {
    period: "2026",
    title: "Praktikum Pemrograman Web",
    place: "Asisten / Peserta Praktikum",
    desc: "Membangun aplikasi Next.js 16 dengan Tailwind CSS, shadcn/ui, dan Motion.",
    icon: Briefcase,
  },
];

photo: "/profil.jpeg"
