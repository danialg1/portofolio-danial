import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Users,
  BookOpen,
  ExternalLink,
  Copy,
  Check,
  Terminal as TerminalIcon,
  Star,
  GitFork,
  Sparkles,
} from 'lucide-react';

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const FALLBACK_PROFILE = {
  login: 'danialg1',
  name: 'Danial G.',
  avatar_url: 'https://github.com/danialg1.png',
  bio: 'Technology and Cybersecurity Enthusiast | Fullstack Mobile App Developer | Currently learning Flutter & Python',
  location: 'Pontianak, Indonesia',
  public_repos: 11,
  followers: 6,
  following: 4,
  html_url: 'https://github.com/danialg1',
};

const TECH_BADGES = [
  { name: 'Flutter', color: 'bg-sky-500/15 text-sky-400 border-sky-500/30' },
  { name: 'Dart', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30' },
  { name: 'Python', color: 'bg-blue-500/15 text-blue-400 border-blue-500/30' },
  { name: 'Laravel', color: 'bg-red-500/15 text-red-400 border-red-500/30' },
  { name: 'Tailwind CSS', color: 'bg-teal-500/15 text-teal-400 border-teal-500/30' },
  { name: 'Linux', color: 'bg-amber-500/15 text-amber-400 border-amber-500/30' },
  { name: 'Kali Linux', color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30' },
];

const ASCII_DANIAL = [
  ' ____    _    _   _ ___    _    _     ',
  '|  _ \\  / \\  | \\ | |_ _|  / \\  | |    ',
  '| | | |/ _ \\ |  \\| || |  / _ \\ | |    ',
  '| |_| / ___ \\| |\\  || | / ___ \\| |___ ',
  '|____/_/   \\_\\_| \\_|___/_/   \\_\\_____|',
].join('\n');

const GithubTerminal = ({ lang = 'id' }) => {
  const [profile, setProfile] = useState(FALLBACK_PROFILE);
  const [repos, setRepos] = useState([]);
  const [contributions, setContributions] = useState([]);
  const [totalContributions, setTotalContributions] = useState(94);
  const [longestStreak, setLongestStreak] = useState(3);
  const [activePercent, setActivePercent] = useState(14);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [copied, setCopied] = useState(false);
  const [inputCmd, setInputCmd] = useState('');
  const [history, setHistory] = useState([
    { type: 'initial' },
  ]);

  const terminalBodyRef = useRef(null);
  const inputRef = useRef(null);

  const isId = lang === 'id' || lang === 'ms';

  useEffect(() => {
    let active = true;
    const fetchGithub = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch('https://api.github.com/users/danialg1'),
          fetch('https://api.github.com/users/danialg1/repos?sort=updated&per_page=4'),
        ]);
        if (userRes.ok && active) {
          const userData = await userRes.json();
          setProfile((prev) => ({ ...prev, ...userData }));
        }
        if (reposRes.ok && active) {
          const reposData = await reposRes.json();
          if (Array.isArray(reposData)) {
            setRepos(reposData.slice(0, 4));
          }
        }
      } catch {
        // Use fallback profile silently when offline or rate-limited
      }
    };
    fetchGithub();

    const fetchContributions = async () => {
      try {
        const res = await fetch('https://github-contributions-api.jogruber.de/v4/danialg1?y=last');
        if (!res.ok) return;
        const data = await res.json();
        const list = data?.contributions;
        if (!Array.isArray(list) || !list.length || !active) return;

        setContributions(list);
        const total = list.reduce((sum, d) => sum + (d.count || 0), 0);
        setTotalContributions(total);

        let maxStreak = 0;
        let currStreak = 0;
        let activeDaysCount = 0;
        list.forEach((d) => {
          if (d.count > 0) {
            activeDaysCount++;
            currStreak++;
            if (currStreak > maxStreak) maxStreak = currStreak;
          } else {
            currStreak = 0;
          }
        });
        setLongestStreak(maxStreak);
        setActivePercent(Math.max(1, Math.round((activeDaysCount / list.length) * 100)));
      } catch {
        // Keep fallback values silently if offline
      }
    };
    fetchContributions();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const handleCopyClone = () => {
    navigator.clipboard?.writeText('git clone https://github.com/danialg1/portofolio-danial.git');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear' || cmd === 'cls') {
      setHistory([]);
      setInputCmd('');
      return;
    }

    let output;
    switch (cmd) {
      case 'help':
        output = {
          kind: 'text',
          lines: [
            { label: 'whoami', desc: isId ? 'Info singkat tentang Danial' : 'Short intro about Danial' },
            { label: 'neofetch', desc: isId ? 'Ringkasan profil & tech stack' : 'Profile & tech stack summary' },
            { label: 'repos', desc: isId ? 'Lihat repository GitHub terbaru' : 'Show latest GitHub repositories' },
            { label: 'skills', desc: isId ? 'Daftar bahasa & tools andalan' : 'List core languages & tools' },
            { label: 'contact', desc: isId ? 'Menuju form WhatsApp / kontak' : 'Jump to WhatsApp / contact section' },
            { label: 'github', desc: isId ? 'Buka profil GitHub di tab baru' : 'Open GitHub profile in a new tab' },
            { label: 'clear', desc: isId ? 'Bersihkan layar terminal' : 'Clear terminal screen' },
          ],
        };
        break;
      case 'whoami':
        output = { kind: 'whoami' };
        break;
      case 'neofetch':
        output = { kind: 'neofetch' };
        break;
      case 'repos':
      case 'projects':
        output = {
          kind: 'repos',
          items: repos.length
            ? repos
            : [
                { name: 'portofolio-danial', language: 'JavaScript', stargazers_count: 1, html_url: 'https://github.com/danialg1/portofolio-danial' },
                { name: 'danialg1', language: 'Markdown', stargazers_count: 1, html_url: 'https://github.com/danialg1/danialg1' },
              ],
        };
        break;
      case 'skills':
        output = {
          kind: 'skills',
          items: ['React & Vite', 'Flutter & Dart', 'Python', 'Laravel & PHP', 'Tailwind CSS', 'Cyber Security / Pentesting', 'Linux (Kali / Ubuntu / Fedora)'],
        };
        break;
      case 'contact':
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        output = {
          kind: 'message',
          text: isId ? 'Mengarahkan ke bagian Hubungi Saya di WhatsApp...' : 'Scrolling to Contact Me on WhatsApp section...',
        };
        break;
      case 'github':
        window.open(profile.html_url || 'https://github.com/danialg1', '_blank', 'noreferrer');
        output = {
          kind: 'message',
          text: 'Opening https://github.com/danialg1 ...',
        };
        break;
      default:
        output = {
          kind: 'error',
          text: isId
            ? `Perintah '${cmd}' tidak ditemukan. Ketik 'help' untuk daftar perintah.`
            : `Command '${cmd}' not found. Type 'help' for available commands.`,
        };
    }

    setHistory((prev) => [...prev, { type: 'cmd', cmd: rawCmd, output }]);
    setInputCmd('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runCommand(inputCmd);
    }
  };

  return (
    <section id="github" className="py-24 px-6 relative overflow-hidden bg-zinc-50/70 dark:bg-[#09090b]/70 backdrop-blur-[2px]">
      {/* Ambient Animated Background Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.28, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 left-1/4 w-96 h-96 bg-orange-500/20 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.12, 0.22, 0.12] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 right-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-500 text-xs font-bold tracking-widest uppercase mb-4">
            <Sparkles size={14} />
            GitHub & Interactive Terminal
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            {isId ? 'Eksplorasi Profil ' : 'Explore My '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">
              GitHub
            </span>
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-3 max-w-2xl mx-auto text-sm md:text-base">
            {isId
              ? 'Lihat aktivitas kode, repository terbaru, atau coba ketik perintah langsung di terminal interaktif di bawah ini.'
              : 'Check out my coding profile, latest repositories, or try running commands in the interactive terminal below.'}
          </p>
        </motion.div>

        {/* Main Grid: GitHub Profile Card + Interactive Terminal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* GitHub Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-white dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200 dark:border-zinc-800 rounded-3xl p-7 shadow-xl hover:border-orange-500/40 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Avatar & Identity */}
              <div className="flex items-center gap-5 mb-6">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-orange-500 via-amber-400 to-cyan-400 opacity-75 blur-sm animate-pulse" />
                  <img
                    src={profile.avatar_url}
                    alt={profile.name || 'Danial G.'}
                    className="relative w-20 h-20 rounded-full object-cover border-2 border-zinc-900 dark:border-zinc-800"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-2xl font-black text-zinc-900 dark:text-white truncate">
                    {profile.name || 'Danial G.'}
                  </h3>
                  <p className="text-sm font-mono text-orange-500">@{profile.login}</p>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    <MapPin size={13} className="text-orange-500 shrink-0" />
                    <span className="truncate">{profile.location || 'Pontianak, Indonesia'}</span>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                {profile.bio}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-zinc-100 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-orange-500 mb-1">
                    <BookOpen size={15} />
                  </div>
                  <p className="text-xl font-black text-zinc-900 dark:text-white">{profile.public_repos}</p>
                  <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Repos</p>
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-cyan-400 mb-1">
                    <Users size={15} />
                  </div>
                  <p className="text-xl font-black text-zinc-900 dark:text-white">{profile.followers}</p>
                  <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Followers</p>
                </div>
                <div className="bg-zinc-100 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-emerald-400 mb-1">
                    <GitFork size={15} />
                  </div>
                  <p className="text-xl font-black text-zinc-900 dark:text-white">{profile.following}</p>
                  <p className="text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">Following</p>
                </div>
              </div>

              {/* Tech Stack Badges */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2.5">
                  Tech Stack & Tools
                </p>
                <div className="flex flex-wrap gap-2">
                  {TECH_BADGES.map((badge) => (
                    <span
                      key={badge.name}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${badge.color}`}
                    >
                      {badge.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Latest Repositories Preview */}
              {repos.length > 0 && (
                <div className="mb-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2.5">
                    {isId ? 'Repository Terbaru' : 'Recent Repositories'}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {repos.slice(0, 2).map((repo) => (
                      <a
                        key={repo.id || repo.name}
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="group p-3 rounded-xl bg-zinc-100 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 hover:border-orange-500/50 transition-all"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate group-hover:text-orange-500 transition-colors">
                            {repo.name}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 shrink-0">
                            <Star size={11} className="text-amber-400" />
                            {repo.stargazers_count ?? 0}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 mt-1 truncate">
                          {repo.language || 'Code'}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* GitHub CTA */}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href={profile.html_url || 'https://github.com/danialg1'}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-950 font-bold text-sm flex items-center justify-center gap-2 hover:bg-orange-500 dark:hover:bg-orange-500 dark:hover:text-white transition-all shadow-lg"
            >
              <GithubIcon size={18} />
              <span>{isId ? 'Kunjungi GitHub @danialg1' : 'Visit GitHub @danialg1'}</span>
              <ExternalLink size={15} />
            </motion.a>
          </motion.div>

          {/* Interactive macOS Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onClick={() => inputRef.current?.focus()}
            className="lg:col-span-7 flex flex-col rounded-3xl overflow-hidden border border-zinc-800 bg-[#05080f] shadow-2xl cursor-text"
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0d1322] border-b border-zinc-800/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="ml-3 text-xs font-mono text-zinc-400">
                  danial@portfolio: ~/github
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopyClone();
                }}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-cyan-400 transition-colors px-2.5 py-1 rounded-md hover:bg-zinc-800/60"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                <span>{copied ? 'copied!' : 'copy clone'}</span>
              </button>
            </div>

            {/* Terminal Body */}
            <div
              ref={terminalBodyRef}
              className="flex-1 p-5 md:p-6 font-mono text-xs sm:text-sm text-zinc-300 space-y-4 overflow-y-auto max-h-[430px] min-h-[360px]"
            >
              {history.map((entry, idx) => {
                if (entry.type === 'initial') {
                  return (
                    <div key={idx} className="space-y-4">
                      <div>
                        <p>
                          <span className="text-emerald-400">danial@dev:~$</span>{' '}
                          <span className="text-zinc-100">whoami</span>
                        </p>
                        <pre className="text-cyan-400 text-[10px] sm:text-xs leading-tight mt-2 overflow-x-auto">
                          {ASCII_DANIAL}
                        </pre>
                        <p className="text-zinc-400 mt-2">
                          » <span className="text-zinc-200">danialg1</span> • Fullstack &amp; Cyber Security
                        </p>
                      </div>

                      <div>
                        <p>
                          <span className="text-emerald-400">danial@dev:~$</span>{' '}
                          <span className="text-zinc-100">neofetch</span>
                        </p>
                        <div className="mt-2 space-y-1">
                          <p><span className="text-cyan-400 inline-block w-24">user</span>: danialg1</p>
                          <p><span className="text-cyan-400 inline-block w-24">role</span>: Fullstack Developer &amp; Cyber Security</p>
                          <p><span className="text-cyan-400 inline-block w-24">location</span>: Pontianak, Indonesia</p>
                          <p><span className="text-cyan-400 inline-block w-24">stack</span>: React • Flutter • Python • Laravel • Tailwind</p>
                          <p className="flex items-center">
                            <span className="text-cyan-400 inline-block w-24">status</span>
                            <span className="text-emerald-400 inline-flex items-center gap-2">
                              : Available for hire
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                            </span>
                          </p>
                        </div>
                      </div>

                      <p className="text-zinc-400 pt-1">
                        {isId
                          ? "Ketik 'help' lalu Enter untuk melihat perintah yang tersedia."
                          : "Type 'help' and press Enter to see available commands."}
                      </p>
                    </div>
                  );
                }

                return (
                  <div key={idx} className="space-y-2">
                    <p>
                      <span className="text-emerald-400">danial@dev:~$</span>{' '}
                      <span className="text-zinc-100">{entry.cmd}</span>
                    </p>

                    {entry.output?.kind === 'text' && (
                      <div className="space-y-1 pl-2 border-l-2 border-zinc-800">
                        {entry.output.lines.map((line) => (
                          <p key={line.label}>
                            <span className="text-cyan-400 inline-block w-24">{line.label}</span>
                            <span className="text-zinc-400">- {line.desc}</span>
                          </p>
                        ))}
                      </div>
                    )}

                    {entry.output?.kind === 'whoami' && (
                      <div className="pl-2">
                        <pre className="text-cyan-400 text-[10px] sm:text-xs leading-tight overflow-x-auto">
                          {ASCII_DANIAL}
                        </pre>
                        <p className="text-zinc-400 mt-1">» danialg1 • Fullstack &amp; Cyber Security</p>
                      </div>
                    )}

                    {entry.output?.kind === 'neofetch' && (
                      <div className="space-y-1 pl-2">
                        <p><span className="text-cyan-400 inline-block w-24">user</span>: danialg1</p>
                        <p><span className="text-cyan-400 inline-block w-24">role</span>: Fullstack Developer &amp; Cyber Security</p>
                        <p><span className="text-cyan-400 inline-block w-24">location</span>: Pontianak, Indonesia</p>
                        <p><span className="text-cyan-400 inline-block w-24">stack</span>: React • Flutter • Python • Laravel • Tailwind</p>
                      </div>
                    )}

                    {entry.output?.kind === 'repos' && (
                      <div className="space-y-1.5 pl-2 border-l-2 border-orange-500/40">
                        {entry.output.items.map((r) => (
                          <p key={r.name} className="flex items-center justify-between gap-4">
                            <a
                              href={r.html_url}
                              target="_blank"
                              rel="noreferrer"
                              className="text-orange-400 hover:underline"
                            >
                              📁 {r.name}
                            </a>
                            <span className="text-zinc-500 text-xs">{r.language || 'Code'}</span>
                          </p>
                        ))}
                      </div>
                    )}

                    {entry.output?.kind === 'skills' && (
                      <div className="flex flex-wrap gap-2 pl-2">
                        {entry.output.items.map((s) => (
                          <span key={s} className="px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 text-xs">
                            {s}
                          </span>
                        ))}
                      </div>
                    )}

                    {entry.output?.kind === 'message' && (
                      <p className="text-emerald-400 pl-2">{entry.output.text}</p>
                    )}

                    {entry.output?.kind === 'error' && (
                      <p className="text-rose-400 pl-2">{entry.output.text}</p>
                    )}
                  </div>
                );
              })}

              {/* Prompt Input Line */}
              <div className="flex items-center gap-2 pt-1">
                <span className="text-emerald-400 shrink-0">danial@dev:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputCmd}
                  onChange={(e) => setInputCmd(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-label="Interactive terminal command input"
                  placeholder="help"
                  className="w-full bg-transparent text-zinc-100 placeholder-zinc-600 focus:outline-none caret-cyan-400"
                />
              </div>
            </div>

            {/* Quick Command Bar */}
            <div className="px-5 py-3 bg-[#090e1a] border-t border-zinc-800/80 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
              <div className="flex items-center gap-2">
                <TerminalIcon size={14} className="text-amber-400" />
                <span>{isId ? 'Terminal interaktif — coba klik atau ketik:' : 'Interactive terminal — try:'}</span>
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono">
                {['help', 'repos', 'skills', 'contact', 'clear'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      runCommand(cmd);
                    }}
                    className="px-2.5 py-1 rounded-md bg-zinc-800/80 hover:bg-orange-500/20 hover:text-orange-400 text-zinc-300 transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* GitHub Contributions Heatmap Bento (iqmal.dev style, Light & Dark Adaptive) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mt-16 relative"
        >
          {/* Subtle Oversized Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute -top-8 left-0 right-0 text-center text-5xl sm:text-7xl md:text-8xl font-black tracking-widest text-zinc-900/[0.04] dark:text-white/[0.03] uppercase overflow-hidden"
          >
            CONTRIBUTIONS
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800/80 mb-8">
            <div>
              <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-zinc-500 dark:text-zinc-400 mb-1">
                CODING ACTIVITY
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-zinc-900 dark:text-white tracking-tight">
                GITHUB CONTRIBUTIONS
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-xs sm:text-right">
              {isId
                ? 'Pelacak aktivitas open-source menampilkan commit, pull request, dan kontribusi kode.'
                : 'Open-source activity tracker showing commits, pull requests, and code reviews.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Stats Column */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className="flex-1 rounded-3xl border border-zinc-200 dark:border-zinc-800/90 bg-white/90 dark:bg-zinc-900/80 backdrop-blur-xl p-6 shadow-lg flex flex-col justify-center">
                <p className="text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-500 dark:text-zinc-400 mb-2">
                  LAST 365 DAYS
                </p>
                <p className="text-5xl font-semibold text-zinc-900 dark:text-white tracking-tight">
                  {totalContributions}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                  {isId ? 'kontribusi dalam setahun terakhir' : 'contributions in the last year'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800/90 bg-white/90 dark:bg-zinc-900/80 backdrop-blur-xl p-5 shadow-lg">
                  <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-zinc-500 dark:text-zinc-400 mb-1.5">
                    LONGEST STREAK
                  </p>
                  <p className="text-2xl font-semibold text-zinc-900 dark:text-white">
                    {longestStreak} {isId ? 'hari' : 'days'}
                  </p>
                </div>
                <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800/90 bg-white/90 dark:bg-zinc-900/80 backdrop-blur-xl p-5 shadow-lg">
                  <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-zinc-500 dark:text-zinc-400 mb-1.5">
                    ACTIVE DAYS
                  </p>
                  <p className="text-2xl font-semibold text-zinc-900 dark:text-white">
                    {activePercent}%
                  </p>
                </div>
              </div>
            </div>

            {/* Right Heatmap Column */}
            <div className="lg:col-span-8 rounded-3xl border border-zinc-200 dark:border-zinc-800/90 bg-white/90 dark:bg-zinc-900/80 backdrop-blur-xl p-6 shadow-lg flex flex-col justify-between">
              <div className="overflow-x-auto pb-2">
                {(() => {
                  // Build 52 weeks x 7 days grid (from live API or deterministic fallback)
                  const days =
                    contributions.length >= 350
                      ? contributions.slice(-364)
                      : Array.from({ length: 364 }, (_, i) => {
                          const d = new Date();
                          d.setDate(d.getDate() - (363 - i));
                          const seed = (i * 17 + 13) % 19;
                          const count = seed < 13 ? 0 : seed === 13 || seed === 14 ? 1 : seed < 17 ? 2 : 4;
                          return {
                            date: d.toISOString().slice(0, 10),
                            count,
                            level: count === 0 ? 0 : count === 1 ? 1 : count === 2 ? 2 : 4,
                          };
                        });

                  const weeks = [];
                  for (let i = 0; i < days.length; i += 7) {
                    weeks.push(days.slice(i, i + 7));
                  }

                  const levelClass = (lvl) => {
                    switch (lvl) {
                      case 1:
                        return 'bg-emerald-200 dark:bg-emerald-900/70';
                      case 2:
                        return 'bg-emerald-400 dark:bg-emerald-700';
                      case 3:
                        return 'bg-emerald-500 dark:bg-emerald-500';
                      case 4:
                        return 'bg-emerald-600 dark:bg-emerald-400';
                      default:
                        return 'bg-zinc-200/80 dark:bg-zinc-800/80';
                    }
                  };

                  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

                  return (
                    <div className="min-w-[640px]">
                      {/* Month Labels */}
                      <div className="flex justify-between text-[10px] font-mono text-zinc-400 pl-8 mb-2">
                        {weeks.map((wk, wIdx) => {
                          const firstDay = wk[0];
                          if (!firstDay) return <span key={wIdx} />;
                          const dt = new Date(firstDay.date);
                          const showMonth = dt.getDate() <= 7;
                          return (
                            <span key={wIdx} className="w-3 text-left">
                              {showMonth ? months[dt.getMonth()] : ''}
                            </span>
                          );
                        })}
                      </div>

                      <div className="flex gap-2">
                        {/* Weekday Labels */}
                        <div className="flex flex-col justify-between text-[10px] font-mono text-zinc-400 py-1 pr-1">
                          <span>Mon</span>
                          <span>Wed</span>
                          <span>Fri</span>
                        </div>

                        {/* 52 Weeks Columns */}
                        <div className="flex-1 grid grid-cols-[repeat(52,minmax(0,1fr))] gap-1">
                          {weeks.map((wk, wIdx) => (
                            <div key={wIdx} className="grid grid-rows-7 gap-1">
                              {wk.map((day, dIdx) => (
                                <div
                                  key={day.date || dIdx}
                                  onMouseEnter={() => setHoveredDay(day)}
                                  onMouseLeave={() => setHoveredDay(null)}
                                  title={`${day.count} contributions on ${day.date}`}
                                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[3px] transition-transform duration-150 hover:scale-125 ${levelClass(
                                    day.level
                                  )}`}
                                />
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>

              {/* Footer: Handle, Hover Tooltip & Legend */}
              <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/danialg1"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-orange-500 transition-colors font-semibold"
                  >
                    @danialg1
                  </a>
                  {hoveredDay && (
                    <span className="text-[11px] text-emerald-600 dark:text-emerald-400">
                      {hoveredDay.count} {isId ? 'kontribusi pada' : 'contributions on'} {hoveredDay.date}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-[11px]">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-zinc-200/80 dark:bg-zinc-800/80" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-200 dark:bg-emerald-900/70" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-400 dark:bg-emerald-700" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-500" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-emerald-600 dark:bg-emerald-400" />
                  <span>More</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GithubTerminal;
