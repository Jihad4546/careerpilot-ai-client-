"use client";

import { useEffect, useState } from "react";

const navigationItems = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#features" },
  { label: "Blog", href: "#blog" },
  { label: "Help", href: "#faq" },
  { label: "Explore", href: "#ai-features" },
  { label: "Contact", href: "#newsletter" },
];

const features = [
  {
    title: "Fast onboarding",
    description: "Guide users through your platform with contextual AI prompts and instant support.",
  },
  {
    title: "Workflow automation",
    description: "Let smart agents handle repetitive tasks so your team can focus on the important work.",
  },
  {
    title: "Actionable insights",
    description: "Turn interactions into helpful summaries, recommendations, and polished reports.",
  },
];

const stats = [
  { value: "4.9/5", label: "Average satisfaction" },
  { value: "24/7", label: "Agent assistance" },
  { value: "200%", label: "Faster delivery" },
];

const aiFeatures = [
  "Personalized recommendations",
  "Instant support copilots",
  "Smart content generation",
  "Context-aware automation",
];

const testimonials = [
  {
    quote: "The experience feels effortless and radically more intuitive for our users.",
    name: "Mina Chen",
    role: "Product Lead, Northstar",
  },
  {
    quote: "We shipped in days instead of weeks thanks to their AI-assisted workflows.",
    name: "Jamal Rivera",
    role: "CTO, Brightloop",
  },
];

const blogs = [
  {
    title: "How agentic systems boost clarity",
    description: "A quick look at designing experiences that feel helpful rather than overwhelming.",
  },
  {
    title: "Designing thoughtful AI handoffs",
    description: "Tips for building trust and reducing friction in customer-facing automation.",
  },
];

const faqs = [
  {
    question: "What makes this experience agentic?",
    answer: "It blends automation, context, and guidance so users can move from idea to action with less friction.",
  },
  {
    question: "Can it fit into an existing product?",
    answer: "Yes. The experience is designed to slot into current workflows with flexible UI and integration-friendly patterns.",
  },
  {
    question: "Is it suitable for startups and teams?",
    answer: "Absolutely. The layout scales well for prototypes, launch teams, and growing products.",
  },
];

const profile = {
  name: "Alex Morgan",
  title: "Product Designer & AI Experience Engineer",
  experience: "6+ years building intuitive digital products",
  skills: ["UI/UX Design", "Frontend Development", "AI Product Strategy", "Design Systems"],
  education: "B.Sc. in Computer Science, State University",
  github: "github.com/alexmorgan",
  portfolio: "alexmorgan.dev",
  resumePdf: "/resume.pdf",
  summary:
    "I create thoughtful digital experiences that blend human-centered design with modern AI capabilities.",
};

const workflowSteps = [
  "Upload Resume",
  "Extract Text",
  "Prompt Builder",
  "Gemini API",
  "JSON Response",
  "Store Analysis",
  "Dashboard",
];

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    setIsDark(storedTheme ? storedTheme === "dark" : prefersDark);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const shell = isDark ? "bg-zinc-950 text-zinc-50" : "bg-zinc-50 text-zinc-900";
  const surface = isDark ? "bg-zinc-900/80 border-zinc-800" : "bg-white/80 border-zinc-200";
  const muted = isDark ? "text-zinc-400" : "text-zinc-600";
  const subtle = isDark ? "bg-zinc-800 text-zinc-300" : "bg-zinc-100 text-zinc-700";
  const button = isDark
    ? "bg-white text-zinc-950 hover:bg-zinc-200"
    : "bg-zinc-950 text-white hover:bg-zinc-800";

  return (
    <div className={`min-h-screen transition-colors ${shell}`}>
      <header className={`sticky top-0 z-30 border-b backdrop-blur-sm ${isDark ? "border-zinc-800 bg-zinc-950/80" : "border-zinc-200 bg-white/80"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <a href="#top" className="text-lg font-semibold tracking-tight">
            Agentic AI
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-medium md:flex">
            {navigationItems.map((item) => (
              <a key={item.label} href={item.href} className={`transition ${isDark ? "text-zinc-300 hover:text-white" : "text-zinc-600 hover:text-zinc-950"}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDark((value) => !value)}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${subtle}`}
              aria-label="Toggle theme"
            >
              {isDark ? "☀️" : "🌙"}
            </button>
            <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-cyan-500 text-sm font-semibold text-white sm:flex">
              SA
            </div>
            <a href="#newsletter" className={`hidden rounded-full px-4 py-2 text-sm font-medium transition sm:inline-flex ${button}`}>
              Join now
            </a>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto border-t border-zinc-200/70 px-6 py-3 text-sm font-medium md:hidden">
          {navigationItems.map((item) => (
            <a key={item.label} href={item.href} className={`whitespace-nowrap rounded-full px-3 py-2 ${isDark ? "bg-zinc-800 text-zinc-200" : "bg-zinc-100 text-zinc-700"}`}>
              {item.label}
            </a>
          ))}
        </div>
      </header>

      <main id="top">
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-medium ${isDark ? "border-zinc-800 bg-zinc-900 text-zinc-300" : "border-zinc-200 bg-white text-zinc-600"}`}>
              Intelligent experiences for modern teams
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Build smarter products with agentic workflows.
            </h1>
            <p className={`mt-6 text-lg leading-8 ${muted}`}>
              Launch faster, automate thoughtfully, and give your users a clear path from curiosity to action.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#newsletter" className={`rounded-full px-6 py-3 text-sm font-medium transition ${button}`}>
                Explore now
              </a>
              <a href="#features" className={`rounded-full border px-6 py-3 text-sm font-medium transition ${isDark ? "border-zinc-700 text-zinc-200 hover:bg-zinc-800" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}>
                Learn more
              </a>
            </div>
          </div>

          <div className={`rounded-3xl border p-6 shadow-xl ${surface}`}>
            <div className="hero-illustration rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-fuchsia-500/10 to-transparent p-5">
              <svg viewBox="0 0 420 320" className="w-full" role="img" aria-label="AI illustration">
                <rect x="40" y="40" width="340" height="240" rx="28" fill={isDark ? "#111827" : "#ffffff"} stroke={isDark ? "#334155" : "#e2e8f0"} />
                <rect x="70" y="80" width="140" height="110" rx="20" fill="#22d3ee" opacity="0.9" />
                <rect x="230" y="80" width="120" height="70" rx="20" fill="#a855f7" opacity="0.9" />
                <rect x="230" y="170" width="120" height="80" rx="20" fill="#f59e0b" opacity="0.85" />
                <path d="M100 240c20-40 80-55 140-35" stroke={isDark ? "#f8fafc" : "#111827"} strokeWidth="8" strokeLinecap="round" />
                <circle cx="285" cy="205" r="18" fill={isDark ? "#f8fafc" : "#111827"} />
              </svg>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>Features</p>
              <h2 className="mt-2 text-3xl font-semibold">Everything you need to launch with confidence</h2>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className={`rounded-2xl border p-6 ${surface}`}>
                <h3 className="text-lg font-semibold">{feature.title}</h3>
                <p className={`mt-3 leading-7 ${muted}`}>{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className={`grid gap-4 rounded-3xl border p-6 md:grid-cols-3 ${surface}`}>
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-semibold">{stat.value}</p>
                <p className={`mt-2 text-sm ${muted}`}>{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="ai-features" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-fuchsia-400" : "text-fuchsia-600"}`}>AI features</p>
              <h2 className="mt-2 text-3xl font-semibold">Designed to feel helpful, not overwhelming</h2>
              <p className={`mt-4 leading-8 ${muted}`}>
                Every touchpoint is tuned to keep people moving with clarity, confidence, and a clear next step.
              </p>
            </div>
            <div className={`rounded-3xl border p-6 ${surface}`}>
              <ul className="space-y-4">
                {aiFeatures.map((item) => (
                  <li key={item} className={`flex items-center gap-3 rounded-2xl px-4 py-3 ${subtle}`}>
                    <span className={`inline-flex h-8 w-8 items-center justify-center rounded-full ${isDark ? "bg-cyan-500/20 text-cyan-300" : "bg-cyan-100 text-cyan-700"}`}>✦</span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8">
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-amber-400" : "text-amber-600"}`}>Testimonials</p>
            <h2 className="mt-2 text-3xl font-semibold">Loved by teams building boldly</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.name} className={`rounded-3xl border p-6 ${surface}`}>
                <p className={`text-lg leading-8 ${muted}`}>“{testimonial.quote}”</p>
                <footer className="mt-5">
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className={`text-sm ${muted}`}>{testimonial.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="blog" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8">
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>Blog</p>
            <h2 className="mt-2 text-3xl font-semibold">Insights for building with intention</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {blogs.map((blog) => (
              <article key={blog.title} className={`rounded-3xl border p-6 ${surface}`}>
                <h3 className="text-xl font-semibold">{blog.title}</h3>
                <p className={`mt-3 leading-7 ${muted}`}>{blog.description}</p>
                <a href="#top" className={`mt-5 inline-flex text-sm font-semibold ${isDark ? "text-cyan-400" : "text-cyan-600"}`}>
                  Read article →
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="profile" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className={`rounded-3xl border p-8 ${surface}`}>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-violet-400" : "text-violet-600"}`}>Profile</p>
                <h2 className="mt-2 text-3xl font-semibold">{profile.name}</h2>
                <p className={`mt-3 text-lg ${muted}`}>{profile.title}</p>
                <p className={`mt-6 leading-8 ${muted}`}>{profile.summary}</p>
              </div>

              <div className="space-y-4 rounded-2xl border border-dashed border-zinc-300/70 p-6 dark:border-zinc-700">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Experience</p>
                  <p className="mt-1 font-medium">{profile.experience}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Skills</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {profile.skills.map((skill) => (
                      <span key={skill} className={`rounded-full px-3 py-1 text-sm ${subtle}`}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">Education</p>
                  <p className="mt-1 font-medium">{profile.education}</p>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href={`https://${profile.github}`} className={`rounded-full px-4 py-2 text-sm font-medium transition ${button}`}>
                    GitHub
                  </a>
                  <a href={`https://${profile.portfolio}`} className={`rounded-full border px-4 py-2 text-sm font-medium transition ${isDark ? "border-zinc-700 text-zinc-200 hover:bg-zinc-800" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}>
                    Portfolio
                  </a>
                  <a href={profile.resumePdf} className={`rounded-full border px-4 py-2 text-sm font-medium transition ${isDark ? "border-zinc-700 text-zinc-200 hover:bg-zinc-800" : "border-zinc-300 text-zinc-700 hover:bg-zinc-100"}`}>
                    Resume PDF
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="workflow" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8">
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-sky-400" : "text-sky-600"}`}>Workflow</p>
            <h2 className="mt-2 text-3xl font-semibold">From resume upload to insight-ready dashboard</h2>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {workflowSteps.map((step, index) => (
              <div key={step} className="flex flex-col items-center lg:flex-row">
                <div className={`rounded-2xl border px-4 py-3 text-center font-medium shadow-sm ${surface}`}>
                  {step}
                </div>
                {index < workflowSteps.length - 1 && (
                  <div className={`mt-2 text-2xl lg:mt-0 lg:ml-4 ${isDark ? "text-zinc-400" : "text-zinc-500"}`}>
                    ↓
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        <section id="faq" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="mb-8">
            <p className={`text-sm font-semibold uppercase tracking-[0.3em] ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>FAQ</p>
            <h2 className="mt-2 text-3xl font-semibold">Common questions, answered clearly</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className={`rounded-2xl border p-5 ${surface}`}>
                <summary className="cursor-pointer font-medium">{faq.question}</summary>
                <p className={`mt-3 leading-7 ${muted}`}>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="newsletter" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className={`rounded-3xl border p-8 text-center ${surface}`}>
            <h2 className="text-3xl font-semibold">Stay in the loop with product updates</h2>
            <p className={`mx-auto mt-4 max-w-2xl leading-8 ${muted}`}>
              Join the newsletter for thoughtful AI product ideas, launch tips, and practical inspiration.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className={`w-full rounded-full border px-4 py-3 sm:max-w-sm ${isDark ? "border-zinc-700 bg-zinc-950 text-zinc-100" : "border-zinc-300 bg-white text-zinc-900"}`}
              />
              <button type="button" className={`rounded-full px-6 py-3 text-sm font-medium transition ${button}`}>
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className={`border-t px-6 py-8 text-center text-sm ${isDark ? "border-zinc-800 text-zinc-400" : "border-zinc-200 text-zinc-600"}`}>
        <p>© 2026 Agentic AI. Designed for modern digital experiences.</p>
      </footer>
    </div>
  );
}
