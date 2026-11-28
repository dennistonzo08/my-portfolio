import { useEffect, useState, type ReactNode } from "react";
import {
  BookOpen,
  BookMarked,
  MapPin,
  Clock,
  Link as LinkIcon,
  Linkedin,
  Mail,
  Users,
  Star,
  GitFork,
} from "lucide-react";
import {
  profile,
  aboutMe,
  contactBadges,
  techStack,
  experience,
  repos,
  allRepos,
  badgeUrl,
  type Repo,
} from "./profileData";

type Tab = "overview" | "repositories";

const FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji"';

/** Renders **bold** segments in a string. */
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-[#e6edf3]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

function useManilaTime() {
  const format = () =>
    new Date().toLocaleTimeString("en-US", {
      timeZone: "Asia/Manila",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  const [time, setTime] = useState(format);
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function H2({ children }: { children: ReactNode }) {
  return (
    <h2 className="mt-6 mb-4 pb-2 text-2xl font-semibold border-b border-[#30363d]">
      {children}
    </h2>
  );
}

function RepoCard({ repo, wide = false }: { repo: Repo; wide?: boolean }) {
  return (
    <div
      className={`flex flex-col justify-between min-w-0 ${
        wide
          ? "py-6 border-b border-[#30363d]"
          : "p-4 rounded-md border border-[#30363d]"
      }`}
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <BookMarked size={16} className="shrink-0 text-[#9198a1]" />
          {repo.private ? (
            // Private repos 404 for visitors, so show the name without a link.
            <span
              className={`font-semibold text-[#4493f8] truncate ${wide ? "text-xl" : "text-sm"}`}
            >
              {repo.name}
            </span>
          ) : (
            <a
              href={`${profile.github}/${repo.name}`}
              target="_blank"
              rel="noreferrer"
              className={`font-semibold text-[#4493f8] hover:underline truncate ${
                wide ? "text-xl" : "text-sm"
              }`}
            >
              {repo.name}
            </a>
          )}
          <span className="shrink-0 px-2 text-xs rounded-full border border-[#30363d] text-[#9198a1]">
            {repo.private ? "Private" : "Public"}
          </span>
        </div>
        {repo.forkedFrom && (
          <p className="mt-1 text-xs text-[#9198a1]">
            Forked from{" "}
            <a
              href={`https://github.com/${repo.forkedFrom}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#4493f8] hover:underline"
            >
              {repo.forkedFrom}
            </a>
          </p>
        )}
        {repo.description && (
          <p className="mt-2 text-sm text-[#9198a1] break-words">{repo.description}</p>
        )}
      </div>
      <div className="mt-3 flex items-center gap-4 text-xs text-[#9198a1]">
        {repo.language && (
          <span className="flex items-center gap-1">
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: repo.languageColor }}
            />
            {repo.language}
          </span>
        )}
        {repo.forkedFrom && (
          <span className="flex items-center gap-1">
            <GitFork size={14} /> fork
          </span>
        )}
      </div>
    </div>
  );
}

function Sidebar() {
  const time = useManilaTime();
  const avatar = `${import.meta.env.BASE_URL}img/denz.jpg`;

  return (
    <aside className="w-full md:w-[296px] md:shrink-0 md:-mt-8">
      <div className="flex md:block items-center gap-4">
        <img
          src={avatar}
          alt={profile.name}
          className="w-20 h-20 md:w-[296px] md:h-[296px] rounded-full object-cover border border-[#30363d] shrink-0"
        />
        <div className="md:mt-4 min-w-0">
          <h1 className="text-2xl font-semibold leading-tight">{profile.name}</h1>
          <p className="text-xl font-light text-[#9198a1]">{profile.username}</p>
        </div>
      </div>

      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="mt-4 block w-full text-center text-sm font-medium py-1.5 rounded-md bg-[#212830] border border-[#3d444d] hover:bg-[#262c36]"
      >
        Follow
      </a>

      <p className="mt-4 flex items-center gap-1 text-sm text-[#9198a1]">
        <Users size={16} />
        <span className="font-semibold text-[#e6edf3]">{profile.followers}</span> followers ·{" "}
        <span className="font-semibold text-[#e6edf3]">{profile.following}</span> following
      </p>

      <ul className="mt-4 space-y-1.5 text-sm">
        <li className="flex items-center gap-2">
          <MapPin size={16} className="shrink-0 text-[#9198a1]" />
          {profile.location}
        </li>
        <li className="flex items-center gap-2">
          <Clock size={16} className="shrink-0 text-[#9198a1]" />
          {time} <span className="text-[#9198a1]">(UTC +08:00)</span>
        </li>
        <li className="flex items-center gap-2 min-w-0">
          <Mail size={16} className="shrink-0 text-[#9198a1]" />
          <a href={`mailto:${profile.email}`} className="truncate hover:text-[#4493f8] hover:underline">
            {profile.email}
          </a>
        </li>
        <li className="flex items-center gap-2">
          <Linkedin size={16} className="shrink-0 text-[#9198a1]" />
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#4493f8] hover:underline">
            {profile.linkedinHandle}
          </a>
        </li>
        {profile.websites.map((url) => (
          <li key={url} className="flex items-center gap-2 min-w-0">
            <LinkIcon size={16} className="shrink-0 text-[#9198a1]" />
            <a href={url} target="_blank" rel="noreferrer" className="truncate hover:text-[#4493f8] hover:underline">
              {url.replace(/^https:\/\//, "").replace(/\/$/, "")}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-4 pt-4 border-t border-[#30363d]">
        <h2 className="text-base font-semibold mb-2">Achievements</h2>
        <span
          title="Pull Shark"
          className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#c38b5f] to-[#7a4b2a] text-3xl"
        >
          🦈
          <span className="absolute -bottom-1 -right-1 px-1.5 text-xs font-semibold rounded-full bg-[#1f6feb]">
            x2
          </span>
        </span>
      </div>
    </aside>
  );
}

function Readme() {
  const statsBase = "https://github-readme-stats.vercel.app/api";
  return (
    <div className="rounded-md border border-[#30363d] min-w-0">
      <div className="px-4 py-3 text-xs text-[#9198a1] border-b border-[#30363d]">
        {profile.username} / README<span className="text-[#9198a1]">.md</span>
      </div>
      <article className="p-4 md:p-6 text-[#e6edf3] leading-relaxed break-words">
        <h1 className="pb-2 text-3xl font-semibold border-b border-[#30363d]">
          👋 Hi, I'm {profile.name}
        </h1>
        <p className="mt-4">
          <strong>{profile.tagline}</strong>
        </p>
        <p className="mt-2">📍 {profile.location}</p>

        <div className="mt-4 flex flex-wrap gap-1">
          {contactBadges.map(({ badge, href }) => (
            <a key={badge.label} href={href} target="_blank" rel="noreferrer">
              <img src={badgeUrl(badge)} alt={badge.label} className="h-7 rounded-md" />
            </a>
          ))}
        </div>

        <H2>🚀 About Me</H2>
        <ul className="list-disc pl-8 space-y-1">
          {aboutMe.map((line) => (
            <li key={line}>{rich(line)}</li>
          ))}
        </ul>

        <H2>🛠️ Tech Stack</H2>
        {techStack.map((group) => (
          <div key={group.title} className="mb-4">
            <h3 className="mb-2 text-lg font-semibold">{group.title}</h3>
            <div className="flex flex-wrap gap-1">
              {group.badges.map((b) => (
                <img key={b.label} src={badgeUrl(b)} alt={b.label} className="h-7 rounded-md" loading="lazy" />
              ))}
            </div>
          </div>
        ))}

        <H2>💼 Work Experience</H2>
        <ul className="list-disc pl-8 space-y-1">
          {experience.map((e) => (
            <li key={`${e.company}-${e.role}`}>
              <strong>{e.role}</strong>
              {e.company !== "Self-employed" && <> — {e.company}</>}{" "}
              <em className="text-[#9198a1]">({e.period})</em>
            </li>
          ))}
        </ul>

        <H2>📊 GitHub Stats</H2>
        <div className="flex flex-wrap gap-2">
          <img
            src={`${statsBase}?username=${profile.username}&show_icons=true&theme=tokyonight`}
            alt="GitHub Stats"
            className="max-w-full h-auto"
            loading="lazy"
          />
          <img
            src={`${statsBase}/top-langs/?username=${profile.username}&layout=compact&theme=tokyonight`}
            alt="Top Languages"
            className="max-w-full h-auto"
            loading="lazy"
          />
        </div>

        <H2>🤝 Let's Connect</H2>
        <ul className="list-disc pl-8 space-y-1">
          <li>
            📧{" "}
            <a href={`mailto:${profile.email}`} className="text-[#4493f8] hover:underline">
              Email Me
            </a>
          </li>
          <li>
            🌐{" "}
            <a href={profile.websites[0]} target="_blank" rel="noreferrer" className="text-[#4493f8] hover:underline">
              Portfolio Website
            </a>
          </li>
        </ul>
      </article>
    </div>
  );
}

function Contributions() {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <section className="mt-8">
      <h2 className="mb-2 text-base">Contribution activity</h2>
      <div className="p-4 rounded-md border border-[#30363d] overflow-x-auto">
        <img
          src={`https://ghchart.rshah.org/39d353/${profile.username}`}
          alt="Contribution graph"
          className="min-w-[640px] w-full"
          loading="lazy"
          onError={() => setOk(false)}
        />
      </div>
    </section>
  );
}

export default function GitHubProfile() {
  const [tab, setTab] = useState<Tab>("overview");

  // The legacy global CSS snaps every <section> while scrolling; disable it for this layout.
  useEffect(() => {
    const html = document.documentElement;
    const prev = { snap: html.style.scrollSnapType, bg: document.body.style.backgroundColor };
    html.style.scrollSnapType = "none";
    document.body.style.backgroundColor = "#0d1117";
    return () => {
      html.style.scrollSnapType = prev.snap;
      document.body.style.backgroundColor = prev.bg;
    };
  }, []);

  const tabs: { id: Tab; label: string; icon: ReactNode; count?: number }[] = [
    { id: "overview", label: "Overview", icon: <BookOpen size={16} /> },
    { id: "repositories", label: "Repositories", icon: <BookMarked size={16} />, count: allRepos.length },
  ];

  return (
    <div className="min-h-screen text-left bg-[#0d1117] text-[#e6edf3] text-sm md:text-base" style={{ fontFamily: FONT }}>
      {/* Header */}
      <header className="bg-[#010409] border-b border-[#30363d]">
        <div className="px-4 md:px-8 pt-4 flex items-center gap-3">
          <img
            src={`${import.meta.env.BASE_URL}img/denz.jpg`}
            alt=""
            className="w-8 h-8 rounded-full object-cover border border-[#30363d]"
          />
          <span className="font-semibold">{profile.username}</span>
        </div>
        <nav className="px-4 md:px-8 mt-3 flex gap-2 overflow-x-auto md:pl-[calc(296px+3rem)]">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-2 py-2 text-sm whitespace-nowrap border-b-2 transition ${
                tab === t.id
                  ? "border-[#f78166] font-semibold"
                  : "border-transparent text-[#9198a1] hover:text-[#e6edf3]"
              }`}
            >
              {t.icon}
              {t.label}
              {t.count !== undefined && (
                <span className="px-1.5 text-xs rounded-full bg-[#2f3742] text-[#e6edf3]">{t.count}</span>
              )}
            </button>
          ))}
        </nav>
      </header>

      {/* Body */}
      <main className="max-w-[1280px] mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col md:flex-row gap-6 md:gap-8">
        <Sidebar />

        <div className="flex-1 min-w-0">
          {tab === "overview" ? (
            <>
              <Readme />
              <section className="mt-6">
                <h2 className="mb-2 text-base">Popular repositories</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {repos.map((r) => (
                    <RepoCard key={r.name} repo={r} />
                  ))}
                </div>
              </section>
              <Contributions />
            </>
          ) : (
            <section>
              <div className="pb-4 border-b border-[#30363d] flex items-center gap-2 text-[#9198a1]">
                <Star size={16} /> {profile.stars} stars · {allRepos.length} repositories
              </div>
              {allRepos.map((r) => (
                <RepoCard key={r.name} repo={r} wide />
              ))}
            </section>
          )}
        </div>
      </main>

      <footer className="py-8 text-center text-xs text-[#9198a1] border-t border-[#30363d]">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
