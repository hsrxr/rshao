"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Mail,
  MapPin,
  Github,
  Twitter,
  Linkedin,
  Globe,
  Edit3,
  Save,
  X,
  Upload,
  Download,
  Plus,
  Trash2,
} from "lucide-react";

// Type Definitions
type SocialLinks = {
  github?: string;
  twitter?: string;
  linkedin?: string;
  website?: string;
};

type Experience = {
  company: string;
  role: string;
  period: string;
  description?: string;
};

type Project = {
  title: string;
  description?: string;
  link?: string;
  tags?: string[];
};

type Profile = {
  name: string;
  title?: string;
  location?: string;
  email?: string;
  about?: string;
  avatar?: string;
  social?: SocialLinks;
  researchInterests?: string[];
  experience?: Experience[];
  projects?: Project[];
};

const defaultProfile: Profile = {
  name: "Your Name",
  title: "Frontend Developer / Product Designer",
  location: "City, Country",
  email: "you@example.com",
  about:
    "Hello! This is my personal homepage. I love creating simple, elegant, and user-centered product experiences. Feel free to contact me for collaboration and communication.",
  avatar:
    "https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=400&h=400&fit=crop&auto=format",
  social: {
    github: "https://github.com/yourname",
    twitter: "https://x.com/yourname",
    linkedin: "https://www.linkedin.com/in/yourname/",
    website: "https://yourdomain.com",
  },
  researchInterests: [
    "Human-Computer Interaction",
    "Data Visualization",
    "Generative AI",
    "Design Systems",
    "Web Performance",
    "Developer Tools",
    "Product Design",
  ],
  experience: [
    {
      company: "Sample Company A",
      role: "Frontend Engineer",
      period: "2023 - Present",
      description:
        "Responsible for the frontend architecture and componentization of web applications, promoting the implementation of the design system and improving R&D efficiency.",
    },
    {
      company: "Sample Company B",
      role: "Full-Stack Developer",
      period: "2021 - 2023",
      description:
        "Participated in building products from scratch, developing backend services and frontend interfaces, and delivering several core business modules.",
    },
  ],
  projects: [
    {
      title: "Open Source Project X",
      description: "An open-source template for quickly building personal websites.",
      link: "https://github.com/yourname/project-x",
      tags: ["Template", "Next.js", "Tailwind"],
    },
    {
      title: "Product Demo Y",
      description: "A data visualization dashboard demonstration.",
      link: "https://yourdomain.com/demo-y",
      tags: ["Visualization", "Charts"],
    },
  ],
};

const STORAGE_KEY = "profileData";

export default function Home() {
  const [profile, setProfile] = useState<Profile>(defaultProfile);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Profile>(defaultProfile);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Load from local storage on init
  useEffect(() => {
    try {
      const saved = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
      if (saved) {
        const parsed = JSON.parse(saved) as Profile;
        setProfile(mergeProfile(defaultProfile, parsed));
      }
    } catch (e) {
      console.error("Failed to load saved profile", e);
    }
  }, []);

  // Clone profile to draft for editing
  const enterEdit = () => {
    setDraft(JSON.parse(JSON.stringify(profile)) as Profile);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
  };

  const saveEdit = () => {
    setProfile(draft);
    persist(draft);
    setEditing(false);
  };

  const persist = (data: Profile) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error("Failed to save profile", e);
    }
  };

  const resetToDefault = () => {
    if (window.confirm("Are you sure you want to reset all data to default? This cannot be undone.")) {
      setProfile(defaultProfile);
      setDraft(defaultProfile);
      persist(defaultProfile);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "profile.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleImport: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text) as Profile;
      const merged = mergeProfile(defaultProfile, data);
      setProfile(merged);
      setDraft(merged);
      persist(merged);
      setEditing(false);
    } catch (err) {
      alert("Import failed: Invalid JSON format");
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <main className="min-h-dvh">
      {/* Top Bar */}
      <div className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <div className="text-sm text-muted-foreground">My Personal Homepage</div>
          <div className="flex items-center gap-2">
            {!editing ? (
              <button
                className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
                onClick={enterEdit}
              >
                <Edit3 className="mr-2 h-4 w-4" /> Edit
              </button>
            ) : (
              <>
                <button
                  className="inline-flex items-center rounded-md border border-primary bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:opacity-90"
                  onClick={saveEdit}
                >
                  <Save className="mr-2 h-4 w-4" /> Save
                </button>
                <button
                  className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
                  onClick={cancelEdit}
                >
                  <X className="mr-2 h-4 w-4" /> Cancel
                </button>
              </>
            )}
            <button
              className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
              onClick={handleExport}
            >
              <Download className="mr-2 h-4 w-4" /> Export JSON
            </button>
            <button
              className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
              onClick={handleImportClick}
            >
              <Upload className="mr-2 h-4 w-4" /> Import JSON
            </button>
            <input
              ref={fileInputRef}
              onChange={handleImport}
              type="file"
              accept="application/json"
              className="hidden"
            />
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b bg-gradient-to-b from-muted/30 to-transparent">
        <div className="container py-8 sm:py-12">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end">
            <img
              src={profile.avatar || defaultProfile.avatar}
              alt={profile.name}
              className="h-24 w-24 rounded-full border object-cover shadow-sm sm:h-28 sm:w-28"
            />
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-2xl font-semibold sm:text-3xl">{profile.name}</h1>
              {profile.title ? (
                <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                  {profile.title}
                </p>
              ) : null}
              <div className="mt-3 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                {profile.location ? (
                  <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" /> {profile.location}
                  </span>
                ) : null}
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:underline"
                  >
                    <Mail className="h-4 w-4" /> {profile.email}
                  </a>
                ) : null}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                {profile.social?.github ? (
                  <a
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-secondary/60"
                    href={safeUrl(profile.social.github)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                ) : null}
                {profile.social?.twitter ? (
                  <a
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-secondary/60"
                    href={safeUrl(profile.social.twitter)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Twitter className="h-4 w-4" /> X
                  </a>
                ) : null}
                {profile.social?.linkedin ? (
                  <a
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-secondary/60"
                    href={safeUrl(profile.social.linkedin)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                ) : null}
                {profile.social?.website ? (
                  <a
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs hover:bg-secondary/60"
                    href={safeUrl(profile.social.website)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Globe className="h-4 w-4" /> Website
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container grid gap-8 py-8 sm:grid-cols-3 sm:gap-10">
        <section className="sm:col-span-2">
          <SectionTitle>About Me</SectionTitle>
          {profile.about ? (
            <p className="leading-7 text-muted-foreground">{profile.about}</p>
          ) : (
            <Empty>No summary yet.</Empty>
          )}
        </section>

        <section className="sm:col-span-1">
          <SectionTitle>Research Interests</SectionTitle>
          {profile.researchInterests && profile.researchInterests.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-2">
              {profile.researchInterests.map((s, i) => (
                <span
                  key={i}
                  className="inline-flex items-center rounded-full border px-3 py-1 text-xs"
                >
                  {s}
                </span>
              ))}
            </div>
          ) : (
            <Empty>No research interests added yet.</Empty>
          )}
        </section>

        <section className="sm:col-span-2">
          <SectionTitle>Experience</SectionTitle>
          {profile.experience && profile.experience.length > 0 ? (
            <ol className="mt-2 space-y-6">
              {profile.experience.map((exp, i) => (
                <li key={i} className="relative">
                  <div className="absolute left-[-10px] top-1.5 h-2 w-2 rounded-full bg-foreground/50" />
                  <div className="ml-2">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3 className="font-medium">{exp.role}</h3>
                      <span className="text-sm text-muted-foreground">@ {exp.company}</span>
                      <span className="text-xs text-muted-foreground">{exp.period}</span>
                    </div>
                    {exp.description ? (
                      <p className="mt-1 text-sm text-muted-foreground">{exp.description}</p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <Empty>No work/learning experience added yet.</Empty>
          )}
        </section>

        <section className="sm:col-span-3">
          <SectionTitle>Projects</SectionTitle>
          {profile.projects && profile.projects.length > 0 ? (
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {profile.projects.map((p, i) => (
                <div key={i} className="rounded-lg border p-4">
                  <h3 className="font-medium">{p.title}</h3>
                  {p.description ? (
                    <p className="mt-1 line-clamp-3 text-sm text-muted-foreground">
                      {p.description}
                    </p>
                  ) : null}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.tags?.map((t, j) => (
                      <span key={j} className="rounded-md border px-2 py-0.5 text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link ? (
                    <a
                      href={safeUrl(p.link)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-sm text-foreground underline-offset-4 hover:underline"
                    >
                      View Project →
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          ) : (
            <Empty>No projects added yet.</Empty>
          )}
        </section>
      </div>

      {/* Edit Drawer */}
      {editing ? (
        <div className="fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={cancelEdit}
            aria-hidden
          />
          <aside className="absolute right-0 top-0 h-full w-full max-w-3xl overflow-y-auto border-l bg-background p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Edit Information</h2>
              <button
                className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm hover:bg-secondary/60"
                onClick={cancelEdit}
              >
                <X className="mr-1.5 h-4 w-4" /> Close
              </button>
            </div>

            <div className="space-y-8">
              {/* Basic Info */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">Basic Info</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <TextField
                    label="Name"
                    value={draft.name}
                    onChange={(v) => setDraft({ ...draft, name: v })}
                  />
                  <TextField
                    label="Title / Position"
                    value={draft.title || ""}
                    onChange={(v) => setDraft({ ...draft, title: v })}
                  />
                  <TextField
                    label="Location"
                    value={draft.location || ""}
                    onChange={(v) => setDraft({ ...draft, location: v })}
                  />
                  <TextField
                    label="Email"
                    value={draft.email || ""}
                    onChange={(v) => setDraft({ ...draft, email: v })}
                  />
                  <TextField
                    label="Avatar URL"
                    value={draft.avatar || ""}
                    onChange={(v) => setDraft({ ...draft, avatar: v })}
                  />
                </div>
                <div className="mt-3">
                  <Label>About</Label>
                  <textarea
                    className="mt-1 w-full resize-y rounded-md border bg-background p-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    rows={4}
                    value={draft.about || ""}
                    onChange={(e) => setDraft({ ...draft, about: e.target.value })}
                  />
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="mb-3 text-sm font-medium text-muted-foreground">Social Links</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <TextField
                    label="GitHub"
                    placeholder="https://github.com/yourname"
                    value={draft.social?.github || ""}
                    onChange={(v) => setDraft({ ...draft, social: { ...draft.social, github: v } })}
                  />
                  <TextField
                    label="X / Twitter"
                    placeholder="https://x.com/yourname"
                    value={draft.social?.twitter || ""}
                    onChange={(v) => setDraft({ ...draft, social: { ...draft.social, twitter: v } })}
                  />
                  <TextField
                    label="LinkedIn"
                    placeholder="https://www.linkedin.com/in/yourname/"
                    value={draft.social?.linkedin || ""}
                    onChange={(v) => setDraft({ ...draft, social: { ...draft.social, linkedin: v } })}
                  />
                  <TextField
                    label="Website"
                    placeholder="https://yourdomain.com"
                    value={draft.social?.website || ""}
                    onChange={(v) => setDraft({ ...draft, social: { ...draft.social, website: v } })}
                  />
                </div>
              </div>

              {/* Research Interests */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-muted-foreground">Research Interests</h3>
                  <AddChip
                    onAdd={(val) =>
                      val &&
                      setDraft({ ...draft, researchInterests: [...(draft.researchInterests || []), val] })
                    }
                    placeholder="Add an interest and press Enter"
                  />
                </div>
                {draft.researchInterests && draft.researchInterests.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {draft.researchInterests.map((s, i) => (
                      <Chip
                        key={i}
                        text={s}
                        onRemove={() =>
                          setDraft({
                            ...draft,
                            researchInterests: draft.researchInterests?.filter((_, idx) => idx !== i),
                          })
                        }
                      />
                    ))}
                  </div>
                ) : (
                  <Empty>No interests yet, add one.</Empty>
                )}
              </div>

              {/* Experience */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-muted-foreground">Experience</h3>
                  <button
                    className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm hover:bg-secondary/60"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        experience: [
                          ...(draft.experience || []),
                          { company: "", role: "", period: "", description: "" },
                        ],
                      })
                    }
                  >
                    <Plus className="mr-1.5 h-4 w-4" /> Add Experience
                  </button>
                </div>
                <div className="space-y-4">
                  {(draft.experience || []).map((exp, i) => (
                    <div key={i} className="rounded-lg border p-4">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <TextField
                          label="Company / Organization"
                          value={exp.company}
                          onChange={(v) => updateExp(i, { ...exp, company: v })}
                        />
                        <TextField
                          label="Role / Position"
                          value={exp.role}
                          onChange={(v) => updateExp(i, { ...exp, role: v })}
                        />
                        <TextField
                          label="Period (e.g., 2023 - Present)"
                          value={exp.period}
                          onChange={(v) => updateExp(i, { ...exp, period: v })}
                        />
                        <div className="sm:col-span-2">
                          <Label>Description</Label>
                          <textarea
                            className="mt-1 w-full resize-y rounded-md border bg-background p-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            rows={3}
                            value={exp.description || ""}
                            onChange={(e) =>
                              updateExp(i, { ...exp, description: e.target.value })
                            }
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button
                          className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm text-destructive hover:bg-secondary/60"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              experience: (draft.experience || []).filter(
                                (_, idx) => idx !== i,
                              ),
                            })
                          }
                        >
                          <Trash2 className="mr-1.5 h-4 w-4" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-medium text-muted-foreground">Projects</h3>
                  <button
                    className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm hover:bg-secondary/60"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        projects: [
                          ...(draft.projects || []),
                          { title: "", description: "", link: "", tags: [] },
                        ],
                      })
                    }
                  >
                    <Plus className="mr-1.5 h-4 w-4" /> Add Project
                  </button>
                </div>
                <div className="space-y-4">
                  {(draft.projects || []).map((p, i) => (
                    <div key={i} className="rounded-lg border p-4">
                      <div className="grid gap-3 sm:grid-cols-2">
                        <TextField
                          label="Project Name"
                          value={p.title}
                          onChange={(v) => updateProject(i, { ...p, title: v })}
                        />
                        <TextField
                          label="Project Link (optional)"
                          value={p.link || ""}
                          onChange={(v) => updateProject(i, { ...p, link: v })}
                        />
                        <div className="sm:col-span-2">
                          <Label>Project Description</Label>
                          <textarea
                            className="mt-1 w-full resize-y rounded-md border bg-background p-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                            rows={3}
                            value={p.description || ""}
                            onChange={(e) =>
                              updateProject(i, { ...p, description: e.target.value })
                            }
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <div className="mb-1 flex items-center justify-between">
                            <Label>Tags (press Enter to add)</Label>
                          </div>
                          <TagEditor
                            tags={p.tags || []}
                            onChange={(tags) => updateProject(i, { ...p, tags })}
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <button
                          className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm text-destructive hover:bg-secondary/60"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              projects: (draft.projects || []).filter((_, idx) => idx !== i),
                            })
                          }
                        >
                          <Trash2 className="mr-1.5 h-4 w-4" /> Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <div className="flex items-center gap-2">
                  <button
                    className="inline-flex items-center rounded-md border border-primary bg-primary px-3 py-1.5 text-sm text-primary-foreground hover:opacity-90"
                    onClick={saveEdit}
                  >
                    <Save className="mr-2 h-4 w-4" /> Save
                  </button>
                  <button
                    className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
                    onClick={cancelEdit}
                  >
                    <X className="mr-2 h-4 w-4" /> Cancel
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
                    onClick={handleExport}
                  >
                    <Download className="mr-2 h-4 w-4" /> Export JSON
                  </button>
                  <button
                    className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-secondary/60"
                    onClick={handleImportClick}
                  >
                    <Upload className="mr-2 h-4 w-4" /> Import JSON
                  </button>
                  <button
                    className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm text-destructive hover:bg-secondary/60"
                    onClick={resetToDefault}
                  >
                    Reset to Default
                  </button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </main>
  );

  // Helper functions to update arrays in state
  function updateExp(index: number, value: Experience) {
    const arr = [...(draft.experience || [])];
    arr[index] = value;
    setDraft({ ...draft, experience: arr });
  }
  function updateProject(index: number, value: Project) {
    const arr = [...(draft.projects || [])];
    arr[index] = value;
    setDraft({ ...draft, projects: arr });
  }
}

// Reusable Components
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-2 text-base font-semibold">{children}</h2>;
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="text-sm text-muted-foreground">{children}</label>;
}

function TextField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        className="mt-1 w-full rounded-md border bg-background p-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}

function AddChip({
  onAdd,
  placeholder,
}: {
  onAdd: (val: string) => void;
  placeholder?: string;
}) {
  const [val, setVal] = useState("");
  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <input
        className="flex-1 rounded-md border bg-background p-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        placeholder={placeholder}
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && val.trim()) {
            onAdd(val.trim());
            setVal("");
            e.preventDefault();
          }
        }}
      />
      <button
        className="inline-flex items-center rounded-md border px-2.5 py-1.5 text-sm hover:bg-secondary/60"
        onClick={() => {
          if (val.trim()) {
            onAdd(val.trim());
            setVal("");
          }
        }}
      >
        <Plus className="mr-1.5 h-4 w-4" /> Add
      </button>
    </div>
  );
}

function Chip({ text, onRemove }: { text: string; onRemove?: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs">
      {text}
      {onRemove ? (
        <button
          className="ml-1 inline-flex rounded-full p-0.5 hover:bg-secondary/60"
          onClick={onRemove}
          aria-label="Remove"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      ) : null}
    </span>
  );
}

function TagEditor({
  tags,
  onChange,
}: {
  tags: string[];
  onChange: (tags: string[]) => void;
}) {
  const [val, setVal] = useState("");
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tags.map((t, i) => (
          <Chip key={i} text={t} onRemove={() => onChange(tags.filter((_, j) => j !== i))} />
        ))}
      </div>
      <input
        className="mt-2 w-full rounded-md border bg-background p-2 text-sm outline-none focus:ring-2 focus:ring-ring"
        placeholder="Enter tags..."
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && val.trim()) {
            if (!tags.includes(val.trim())) onChange([...tags, val.trim()]);
            setVal("");
            e.preventDefault();
          }
        }}
      />
    </div>
  );
}

function safeUrl(url?: string) {
  if (!url) return "#";
  try {
    const u = new URL(url);
    return u.toString();
  } catch {
    return url.startsWith("/") ? url : `https://${url}`;
  }
}

function mergeProfile(base: Profile, override: Partial<Profile>): Profile {
  return {
    ...base,
    ...override,
    social: { ...base.social, ...override.social },
    researchInterests: override.researchInterests ?? base.researchInterests,
    experience: override.experience ?? base.experience,
    projects: override.projects ?? base.projects,
  };
}
