// File: app/page.tsx
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";
import { profile, projects, skills, journey } from "@/lib/data";
import { ExternalLink, FolderGit2, Link2, Mail, MapPin } from "lucide-react";

const initials = profile.name
  .split(" ")
  .map((w) => w[0])
  .slice(0, 2)
  .join("");

const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#proyek", label: "Proyek" },
  { href: "#perjalanan", label: "Perjalanan" },
  { href: "#kontak", label: "Kontak" },
];

function SectionTitle({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-50">{title}</h2>
      {desc && <p className="text-zinc-400 max-w-xl">{desc}</p>}
    </div>
  );
}

const cardBase =
  "bg-white/[0.03] border-white/10 text-zinc-100 backdrop-blur-sm transition-colors hover:border-violet-400/40";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#0b0d12] text-zinc-100 selection:bg-violet-500/30">
      {/* Spotlight dibungkus kontainer yang dipotong agar tidak mengganggu scroll halaman */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px] overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="#a78bfa" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b0d12]/70 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-bold text-lg tracking-tight">
            {profile.name}
            <span className="text-violet-400">.dev</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm text-zinc-400">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-zinc-100 transition-colors">
                {l.label}
              </a>
            ))}
          </nav>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white"
            )}
          >
            <FolderGit2 className="w-4 h-4 mr-2" />
            GitHub
          </a>
        </div>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-16 md:py-24 space-y-28">
        {/* Hero */}
        <section className="grid gap-12 md:grid-cols-[1.4fr_1fr] items-center">
          <div className="space-y-6">
            <Badge variant="outline" className="border-violet-400/40 text-violet-300 gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-60 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-violet-400" />
              </span>
              {profile.status}
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
              {profile.name}
            </h1>
            <p className="text-violet-300 font-medium text-lg">{profile.role}</p>
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-xl">{profile.tagline}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#proyek"
                className={cn(buttonVariants({ size: "lg" }), "bg-violet-600 hover:bg-violet-500 text-white font-semibold")}
              >
                Lihat proyek
              </a>
              <a
                href="#kontak"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white"
                )}
              >
                Hubungi saya
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="w-full max-w-xs rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm text-center space-y-4">
              <div className="mx-auto h-28 w-28 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 p-[2px]">
                <Image
                      src={profile.photo}
                      alt={profile.name}
                      width={112}
                      height={112}
                      className="h-full w-full rounded-full object-cover"
                    />
              </div>
              <div>
                <p className="font-semibold text-zinc-50">{profile.name}</p>
                <p className="text-sm text-zinc-400">{profile.role}</p>
              </div>
              <p className="flex items-center justify-center gap-1.5 text-sm text-zinc-400">
                <MapPin className="w-4 h-4 text-violet-400" />
                {profile.location}
              </p>
            </div>
          </div>
        </section>

        {/* Tentang */}
        <section id="tentang" className="scroll-mt-24 space-y-6">
          <SectionTitle title="Tentang saya" />
          <p className="text-zinc-300 leading-relaxed max-w-3xl text-base md:text-lg">{profile.about}</p>
        </section>

        {/* Keahlian */}
        <section id="keahlian" className="scroll-mt-24 space-y-8">
          <SectionTitle title="Keahlian" desc="Teknologi yang saya gunakan untuk membangun dan merilis aplikasi." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skills.map((group, idx) => {
              const Icon = group.icon;
              return (
                <AnimatedCard key={group.label} delay={idx * 0.08}>
                  <Card className={cn(cardBase, "h-full")}>
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mb-2">
                        <Icon className="w-5 h-5 text-violet-300" />
                      </div>
                      <CardTitle className="text-lg">{group.label}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-1.5">
                      {group.items.map((s) => (
                        <Badge key={s} variant="outline" className="border-white/15 text-zinc-300 text-xs">
                          {s}
                        </Badge>
                      ))}
                    </CardContent>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Proyek */}
        <section id="proyek" className="scroll-mt-24 space-y-8">
          <SectionTitle title="Proyek unggulan" desc="Beberapa karya yang pernah saya kerjakan." />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((item, idx) => {
              const Icon = item.icon;
              return (
                <AnimatedCard key={item.title} delay={idx * 0.08}>
                  <Card className={cn(cardBase, "h-full flex flex-col justify-between")}>
                    <CardHeader>
                      <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5 text-violet-300" />
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="text-zinc-400 text-sm">{item.desc}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <Badge key={t} variant="outline" className="border-white/15 text-zinc-300 text-xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter>
                      <a
                        href={item.link}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "sm" }),
                          "w-full justify-between text-violet-300 hover:text-violet-200 hover:bg-white/5"
                        )}
                      >
                        Detail proyek
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </CardFooter>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </section>

        {/* Perjalanan (timeline) */}
        <section id="perjalanan" className="scroll-mt-24 space-y-8">
          <SectionTitle title="Perjalanan" desc="Pendidikan dan pengalaman saya sejauh ini." />
          <ol className="relative border-l border-white/10 ml-4 space-y-10">
            {journey.map((j) => {
              const Icon = j.icon;
              return (
                <li key={j.title} className="ml-8 relative">
                  <span className="absolute -left-[3.15rem] flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/30 bg-[#0b0d12]">
                    <Icon className="w-4 h-4 text-violet-300" />
                  </span>
                  <p className="text-sm text-violet-300">{j.period}</p>
                  <h3 className="text-lg font-semibold text-zinc-50">{j.title}</h3>
                  <p className="text-sm text-zinc-400">{j.place}</p>
                  <p className="mt-2 text-zinc-400 max-w-xl">{j.desc}</p>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Kontak */}
        <section id="kontak" className="scroll-mt-24">
          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 via-white/[0.02] to-transparent p-8 md:p-12 grid gap-8 md:grid-cols-2 items-center">
            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-50">Mari berkolaborasi</h2>
              <p className="text-zinc-400">
                Punya proyek, peluang magang, atau sekadar ingin berdiskusi? Kirim pesan, saya usahakan membalas dalam
                satu-dua hari.
              </p>
            </div>
            <div className="space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "w-full justify-start bg-violet-600 hover:bg-violet-500 text-white font-semibold"
                )}
              >
                <Mail className="w-4 h-4 mr-3" />
                {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-start border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white"
                )}
              >
                <Link2 className="w-4 h-4 mr-3" />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full justify-start border-white/15 bg-white/5 text-zinc-200 hover:bg-white/10 hover:text-white"
                )}
              >
                <FolderGit2 className="w-4 h-4 mr-3" />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 py-8 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name}. 
      </footer>
    </div>
  );
}
