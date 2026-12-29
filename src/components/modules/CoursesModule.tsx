"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  GraduationCap,
  PlayCircle,
  CheckCircle2,
  Circle,
  Award,
  Sparkles,
  Star,
  ShieldCheck,
  BookOpen,
  PlusCircle,
  Video,
  Globe,
  Briefcase,
  Printer,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, FX_RATES, formatMoney } from "@/data/mockData";
import { UniversitySchool } from "@/types/brics";

const SCHOOLS: ("All" | UniversitySchool)[] = [
  "All",
  "Trade & FinTech",
  "Sovereign AI",
  "AgriTech & Climate",
  "Languages & Culture",
  "Vocational & Crafts",
];

export function CoursesModule() {
  const {
    courses,
    jobs,
    currency,
    searchQuery,
    enrollCourseWithWallet,
    toggleLessonComplete,
    publishCourse,
    applyToJob,
    postJob,
    createPost,
    openAiWithPrompt,
    openVoucher,
    navigateTo,
    bricsId,
    countryPolicies,
    showToast,
    coursesTab: tab,
    setCoursesTab: setTab,
    selectedCourseId,
    setSelectedCourseId,
    sharedCertIds,
    markCertShared,
  } = useBrics();

  const [schoolFilter, setSchoolFilter] = useState<"All" | UniversitySchool>("All");
  const [enrolledOnly, setEnrolledOnly] = useState(false);
  const [jobFormOpen, setJobFormOpen] = useState(false);
  const [jobTitle, setJobTitle] = useState("");
  const [jobCompany, setJobCompany] = useState("");
  const [jobMode, setJobMode] = useState<"Remote BRICS+" | "Hybrid" | "On-Site">("Remote BRICS+");
  const [jobSchool, setJobSchool] = useState<UniversitySchool>("Trade & FinTech");
  const [jobStipendUSD, setJobStipendUSD] = useState(() => Math.round(1800 * FX_RATES[currency]));

  // Open Faculty Studio state
  const [newTitle, setNewTitle] = useState("");
  const [newSchool, setNewSchool] = useState<UniversitySchool>("Trade & FinTech");
  const [newCred, setNewCred] = useState<"Certificate" | "Diploma" | "Digital Degree">("Certificate");
  const [newLevel, setNewLevel] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [newPriceLocal, setNewPriceLocal] = useState(0);

  const prevCurrencyRef = useRef(currency);
  useEffect(() => {
    const prev = prevCurrencyRef.current;
    if (prev !== currency) {
      const ratio = FX_RATES[currency] / FX_RATES[prev];
      if (newPriceLocal > 0) {
        setNewPriceLocal((v) => Math.max(0, Math.round(v * ratio)));
      }
      setJobStipendUSD((v) => Math.max(100, Math.round(v * ratio)));
      prevCurrencyRef.current = currency;
    }
  }, [currency, newPriceLocal]);
  const [generatedLessons, setGeneratedLessons] = useState<
    { title: string; duration: string; aiTakeaway: string }[]
  >([
    {
      title: "1. Core Foundations & BRICS+ Real-World Case Study",
      duration: "15:00",
      aiTakeaway: "Practical framework tailored for emerging-market builders & citizens.",
    },
    {
      title: "2. Hands-On Workshop & Local-Currency Implementation",
      duration: "20:00",
      aiTakeaway: "Step-by-step execution checklist with BricsPay & BricsID integration.",
    },
  ]);

  const filteredCourses = courses.filter((c) => {
    const matchSchool = schoolFilter === "All" || c.school === schoolFilter;
    const matchEnrolled = !enrolledOnly || c.enrolled;
    const matchSearch =
      !searchQuery.trim() ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.school.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSchool && matchEnrolled && matchSearch;
  });

  const activeCourse =
    filteredCourses.length === 0
      ? null
      : filteredCourses.find((c) => c.id === selectedCourseId) ?? filteredCourses[0];

  const isSchoolBlocked = activeCourse
    ? Boolean(countryPolicies[bricsId.country]?.blockedCourseSchools.includes(activeCourse.school))
    : false;

  const completedCount = activeCourse
    ? activeCourse.lessons.filter((l) => l.completed).length
    : 0;
  const progressPct = activeCourse
    ? Math.round((completedCount / activeCourse.lessons.length) * 100)
    : 0;

  const handleAiGenerateSyllabus = () => {
    const topic = newTitle.trim() || "BRICS+ Digital Commerce & Local Skills";
    setGeneratedLessons([
      {
        title: `1. Foundations of ${topic}`,
        duration: "14:30",
        aiTakeaway: `BricsAI auto-dubbed in 6 languages • Core concepts of ${topic}.`,
      },
      {
        title: `2. Cross-Border Practical Lab & Local-Currency Workflow`,
        duration: "21:15",
        aiTakeaway: "Real-world template ready for BricsMart, BricsTrade & BricsPay.",
      },
      {
        title: `3. Capstone Assessment & BricsID Credential Verification`,
        duration: "18:00",
        aiTakeaway: "AI-graded practical rubric awarding verifiable BricsLearn credential.",
      },
    ]);
    showToast("BricsAI generated 3-module syllabus + 6-language dubbing!");
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-violet-500/15 via-purple-500/10 to-indigo-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            BricsLearn — Open BRICS+ Digital University
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Learn from global peers or teach your own courses • Multilingual AI dubbing, Diplomas & Degrees settled in local currencies
          </p>
        </div>

        <div className="grid w-full grid-cols-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "catalog" as const, label: "Catalog", icon: BookOpen },
            { id: "studio" as const, label: "Publish", icon: PlusCircle },
            { id: "pathways" as const, label: "Campus", icon: GraduationCap },
            { id: "talent" as const, label: "Talent", icon: Briefcase },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 transition sm:px-3 ${
                  tab === t.id
                    ? "mod-btn"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: UNIVERSITY CATALOG */}
      {tab === "catalog" && (
        <div className="space-y-4">
          {/* Faculty / School Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {SCHOOLS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSchoolFilter(s)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  schoolFilter === s
                    ? "mod-btn"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                }`}
              >
                {s === "All" ? "All Faculties" : `School of ${s}`}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setEnrolledOnly((v) => !v)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                enrolledOnly
                  ? "bg-emerald-600 text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
              }`}
            >
              {enrolledOnly ? "Enrolled Only ✓" : "My Enrolled"}
            </button>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Course Catalog */}
            <div className="space-y-3">
              {filteredCourses.length === 0 && (
                <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                  <p>No BricsLearn courses match your current faculty or search filter.</p>
                  {(schoolFilter !== "All" || enrolledOnly) && (
                    <button
                      type="button"
                      onClick={() => {
                        setSchoolFilter("All");
                        setEnrolledOnly(false);
                      }}
                      className="mod-btn mt-3 rounded-xl px-3 py-1.5 text-xs font-semibold"
                    >
                      Show All Courses
                    </button>
                  )}
                </div>
              )}
              {filteredCourses.map((c) => {
                const done = c.lessons.filter((l) => l.completed).length;
                const pct = Math.round((done / c.lessons.length) * 100);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCourseId(c.id)}
                    className={`brics-card block w-full cursor-pointer rounded-2xl p-4 text-start transition ${
                      c.id === activeCourse?.id ? "ring-2 ring-violet-500/60" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="mod-soft rounded-lg px-2 py-0.5 font-semibold">
                        {c.credentialType} • {c.level}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                        <Star className="h-3 w-3 fill-current" /> {c.rating}
                      </span>
                    </div>
                    <h2 className="mt-2 text-sm font-bold leading-snug">{c.title}</h2>
                    <div className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                      <span>
                        {COUNTRY_FLAGS[c.country]} {c.instructor}
                      </span>
                      {c.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />}
                      {c.isCommunityCreated && (
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          Community Faculty
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      {c.enrolled ? (
                        <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                          Enrolled • {pct}%
                        </span>
                      ) : c.priceUSD === 0 ? (
                        <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                          FREE COMMUNITY COURSE
                        </span>
                      ) : (
                        <span className="text-sm font-bold">{formatMoney(c.priceUSD, currency)}</span>
                      )}
                      <span className="text-[11px] text-[var(--text-secondary)]">
                        {c.students.toLocaleString()} learners
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Course Player & Curriculum */}
            {activeCourse && (
              <div className="space-y-4 lg:col-span-2">
                <div className="brics-card rounded-2xl p-5">
                  <div className="flex h-52 flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-slate-950 via-violet-950 to-indigo-950 p-4 text-center text-white">
                    <PlayCircle className="mb-2 h-12 w-12 text-violet-300" />
                    <div className="text-sm font-bold">{activeCourse.title}</div>
                    <p className="mt-1 text-xs text-slate-300">
                      {activeCourse.school} • AI Auto-Dubbed in EN / HI / ZH / PT / RU / AR
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-[var(--text-secondary)]">
                        Progress: {completedCount}/{activeCourse.lessons.length} lessons ({progressPct}%)
                      </div>
                      <div className="mt-1.5 h-2 w-56 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                        <div
                          className="mod-bar h-full rounded-full transition-all"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      {isSchoolBlocked ? (
                        <span className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                          Restricted in {bricsId.country} by Policy
                        </span>
                      ) : !activeCourse.enrolled ? (
                        <button
                          type="button"
                          onClick={() => enrollCourseWithWallet(activeCourse.id)}
                          className="mod-btn rounded-xl px-4 py-2 text-xs font-semibold"
                        >
                          {activeCourse.priceUSD === 0
                            ? "Enroll Free (+50 XP)"
                            : `Enroll with BricsPay (${formatMoney(activeCourse.priceUSD, currency)})`}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            openAiWithPrompt(
                              `Quiz me on "${activeCourse.title}" and summarize key takeaways.`
                            )
                          }
                          className="mod-border mod-soft inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>AI Course Tutor</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 space-y-2.5">
                    {activeCourse.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            disabled={!activeCourse.enrolled || isSchoolBlocked}
                            onClick={() => toggleLessonComplete(activeCourse.id, lesson.id)}
                            className="flex items-center gap-2.5 text-start text-xs font-semibold disabled:opacity-50"
                          >
                            {lesson.completed ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                            ) : (
                              <Circle className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                            )}
                            <span>{lesson.title}</span>
                          </button>
                          <span className="text-[11px] text-[var(--text-secondary)]">
                            {lesson.duration}
                          </span>
                        </div>
                        <div className="mod-text mt-1.5 ps-6 text-[11px]">
                          <strong>AI Takeaway:</strong> {lesson.aiTakeaway}
                        </div>
                      </div>
                    ))}
                  </div>

                  {progressPct === 100 && !isSchoolBlocked && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs">
                      <div className="flex items-center gap-2.5">
                        <Award className="h-6 w-6 text-amber-500" />
                        <div>
                          <div className="font-bold">
                            BricsID-Verified {activeCourse.credentialType} Unlocked!
                          </div>
                          <div className="text-[var(--text-secondary)]">
                            Issued to {bricsId.fullName} ({bricsId.idNumber})
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            openVoucher({
                              kind: "certificate",
                              title: activeCourse.title,
                              subtitle: `School of ${activeCourse.school} • ${activeCourse.credentialType} (${activeCourse.level})`,
                              refCode: `CERT-${activeCourse.id.toUpperCase()}`,
                              holderName: bricsId.fullName,
                              bricsIdNumber: bricsId.idNumber,
                              country: bricsId.country,
                              status: "BricsID Verified",
                              issuedAt: new Date().toLocaleDateString("en-GB"),
                              meta: [
                                { label: "Instructor", value: activeCourse.instructor },
                                { label: "Faculty", value: activeCourse.school },
                                { label: "Modules Completed", value: `${activeCourse.lessons.length}/${activeCourse.lessons.length}` },
                                { label: "Credential Tier", value: activeCourse.credentialType },
                              ],
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-500/45 bg-[var(--bg-surface)] px-3 py-1 font-bold hover:border-amber-500"
                        >
                          <Printer className="h-3.5 w-3.5" />
                          <span>View / Print Certificate</span>
                        </button>
                        <button
                          type="button"
                          disabled={Boolean(sharedCertIds[activeCourse.id])}
                          onClick={() => {
                            createPost(
                              `Earned my BricsID-Verified ${activeCourse.credentialType} in "${activeCourse.title}" from BricsLearn Open University! 🎓`,
                              "#CulturalExchange"
                            );
                            markCertShared(activeCourse.id);
                          }}
                          className="mod-btn rounded-lg px-3 py-1 font-bold disabled:opacity-55"
                        >
                          {sharedCertIds[activeCourse.id]
                            ? "Shared to BricsStream ✓"
                            : "Share to BricsStream (+25 XP)"}
                        </button>
                        <span className="rounded-lg bg-amber-500 px-3 py-1 font-bold text-white">
                          VERIFIED
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: OPEN FACULTY STUDIO ("ANYONE CAN TEACH") */}
      {tab === "studio" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">Open Faculty Studio — Publish Your Course</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Any BricsID citizen, practitioner, artisan, or professor can teach & earn in local currencies.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                publishCourse({
                  title: newTitle,
                  school: newSchool,
                  credentialType: newCred,
                  level: newLevel,
                  priceLocal: newPriceLocal,
                  lessons: generatedLessons,
                });
                setNewTitle("");
                setTab("catalog");
              }}
              className="mt-4 space-y-3 text-xs"
            >
              <div>
                <label className="mb-1 block font-semibold">Course Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Organic Spice & Tea Export from India to Brazil"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">University School / Faculty</label>
                  <select
                    value={newSchool}
                    onChange={(e) => setNewSchool(e.target.value as UniversitySchool)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  >
                    {SCHOOLS.slice(1).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Credential Tier</label>
                  <select
                    value={newCred}
                    onChange={(e) =>
                      setNewCred(e.target.value as "Certificate" | "Diploma" | "Digital Degree")
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  >
                    <option value="Certificate">Certificate</option>
                    <option value="Diploma">Diploma</option>
                    <option value="Digital Degree">Digital Degree</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-semibold">Difficulty Level</label>
                  <select
                    value={newLevel}
                    onChange={(e) =>
                      setNewLevel(e.target.value as "Beginner" | "Intermediate" | "Advanced")
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">
                    Course Fee in {currency} (0 = Free)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={newPriceLocal}
                    onChange={(e) => setNewPriceLocal(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleAiGenerateSyllabus}
                  className="mod-border mod-soft inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Generate Syllabus & 6-Lang Dubs</span>
                </button>
                <button
                  type="submit"
                  className="mod-btn flex-1 rounded-xl px-4 py-2 font-semibold"
                >
                  Publish to BricsLearn University (+100 XP)
                </button>
              </div>
            </form>
          </div>

          {/* Live Syllabus Preview & Custom Lesson Adder */}
          <div className="brics-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">AI-Assisted Syllabus & Quality Preview</h3>
              <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                <Globe className="h-3 w-3" /> 6 Languages Ready
              </span>
            </div>
            <div className="mt-3 space-y-2.5 text-xs">
              {generatedLessons.map((l, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  <div className="flex justify-between font-bold">
                    <span>{l.title}</span>
                    <span className="text-[var(--text-secondary)]">{l.duration}</span>
                  </div>
                  <p className="mod-text mt-1 text-[11px]">{l.aiTakeaway}</p>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                const nextNum = generatedLessons.length + 1;
                setGeneratedLessons((prev) => [
                  ...prev,
                  {
                    title: `${nextNum}. Practical Case Study & Live Q&A`,
                    duration: "16:00",
                    aiTakeaway: "Custom faculty module with auto-translated subtitles.",
                  },
                ]);
                showToast(`Added Module ${nextNum} to syllabus`);
              }}
              className="mt-3 w-full rounded-xl border border-[var(--border-subtle)] py-2 text-xs font-semibold hover:mod-border"
            >
              + Add Custom Lesson Module
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: DEGREE PATHWAYS & LIVE CAMPUS */}
      {tab === "pathways" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">BRICS+ Digital Degree & Diploma Pathways</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Click any pathway to explore matching courses in the Catalog
            </p>
            <div className="mt-4 space-y-3 text-xs">
              {[
                {
                  title: "B.Sc. / Diploma in Cross-Border Trade & Sovereign FinTech",
                  credits: "24 Credits • 6 Courses",
                  partner: "Mumbai • São Paulo • Dubai Joint Track",
                  school: "Trade & FinTech" as UniversitySchool,
                },
                {
                  title: "M.Tech / Fellowship in Multilingual Sovereign AI",
                  credits: "30 Credits • 8 Courses",
                  partner: "Bengaluru • Shenzhen • Moscow Research Track",
                  school: "Sovereign AI" as UniversitySchool,
                },
                {
                  title: "Certificate in BRICS+ Cultural Diplomacy & Languages",
                  credits: "12 Credits • 3 Courses",
                  partner: "Open Community Track (Free)",
                  school: "Languages & Culture" as UniversitySchool,
                },
              ].map((deg) => (
                <button
                  key={deg.title}
                  type="button"
                  onClick={() => {
                    setSchoolFilter(deg.school);
                    setTab("catalog");
                    showToast(`Filtered Catalog to School of ${deg.school}`);
                  }}
                  className="block w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5 text-left transition hover:mod-border"
                >
                  <div className="font-bold">{deg.title}</div>
                  <div className="mod-text mt-1 text-[11px] font-semibold">{deg.credits}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    {deg.partner}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">Live Campus — BricsMeet Office Hours & Cohorts</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Join live Q&A sessions, peer study circles, and capstone demos
            </p>
            <div className="mt-4 space-y-3 text-xs">
              {[
                {
                  title: "Export Compliance & Customs Live Clinic",
                  host: "Mariana Silva (Brazil)",
                  time: "Live Now • 142 students",
                },
                {
                  title: "Hindi–Mandarin–Portuguese Language Buddy Jam",
                  host: "Elena Volkov (Russia)",
                  time: "Today, 19:00 IST",
                },
              ].map((ses) => (
                <div
                  key={ses.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5"
                >
                  <div>
                    <div className="font-bold">{ses.title}</div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      {ses.host} • {ses.time}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo("social", { socialTab: "live" })}
                    className="mod-btn inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 font-semibold"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Join BricsMeet</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: BRICS+ TALENT & JOBS BOARD */}
      {tab === "talent" && (() => {
        const q = searchQuery.toLowerCase();
        const filteredJobs = jobs.filter((j) => {
          const matchSchool = schoolFilter === "All" || j.requiredSchool === schoolFilter;
          const matchSearch =
            !searchQuery.trim() ||
            j.title.toLowerCase().includes(q) ||
            j.company.toLowerCase().includes(q) ||
            j.country.toLowerCase().includes(q) ||
            j.requiredSchool.toLowerCase().includes(q);
          return matchSchool && matchSearch;
        });

        return (
          <div className="space-y-4">
            <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div>
                <h2 className="text-sm font-bold">
                  BRICS+ Talent & Jobs Board (BricsLearn ↔ BricsVentures & BricsTrade)
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Apply to verified BRICS+ startups & exporters in 1 click with your BricsID & BricsLearn credentials
                </p>
              </div>
              <button
                type="button"
                onClick={() => setJobFormOpen((o) => !o)}
                className="mod-btn rounded-xl px-3 py-1.5 text-xs font-semibold"
              >
                {jobFormOpen ? "Close Job Form" : "+ Post BRICS+ Role"}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {SCHOOLS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSchoolFilter(s)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    schoolFilter === s
                      ? "mod-btn"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  }`}
                >
                  {s === "All" ? "All Faculties" : `School of ${s}`}
                </button>
              ))}
            </div>

            {jobFormOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  postJob({
                    title: jobTitle,
                    company: jobCompany,
                    mode: jobMode,
                    requiredSchool: jobSchool,
                    stipendBaseUSD: Math.round(jobStipendUSD / FX_RATES[currency]),
                  });
                  setJobTitle("");
                  setJobCompany("");
                  setJobFormOpen(false);
                }}
                className="brics-card grid gap-3 rounded-2xl p-4 text-xs sm:grid-cols-2 lg:grid-cols-5"
              >
                <input
                  type="text"
                  required
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="Role Title (e.g. Export Analyst)"
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
                <input
                  type="text"
                  required
                  value={jobCompany}
                  onChange={(e) => setJobCompany(e.target.value)}
                  placeholder="Company / Startup"
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
                <select
                  value={jobSchool}
                  onChange={(e) => setJobSchool(e.target.value as UniversitySchool)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  {SCHOOLS.slice(1).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <select
                  value={jobMode}
                  onChange={(e) =>
                    setJobMode(e.target.value as "Remote BRICS+" | "Hybrid" | "On-Site")
                  }
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  <option value="Remote BRICS+">Remote BRICS+</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="On-Site">On-Site</option>
                </select>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={100}
                    value={jobStipendUSD}
                    onChange={(e) => setJobStipendUSD(Math.max(100, Number(e.target.value)))}
                    className="w-28 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 outline-none"
                    title={`Monthly Stipend (${currency})`}
                    placeholder={currency}
                  />
                  <button type="submit" className="mod-btn flex-1 rounded-xl px-3 py-2 font-semibold">
                    Post (+60 XP)
                  </button>
                </div>
              </form>
            )}

            {filteredJobs.length === 0 ? (
              <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No BRICS+ Talent roles match your current faculty or search filter.
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2">
                {filteredJobs.map((job) => {
                  const hasMatchingCourse = courses.some(
                    (c) => c.enrolled && c.school === job.requiredSchool
                  );
                  return (
                    <div key={job.id} className="brics-card flex flex-col justify-between rounded-2xl p-4 text-xs">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                            {COUNTRY_FLAGS[job.country]} {job.country} • {job.mode}
                          </span>
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            {formatMoney(job.stipendBaseUSD, currency)}/mo
                          </span>
                        </div>
                        <h3 className="mt-2.5 text-sm font-bold">{job.title}</h3>
                        <p className="mt-0.5 text-[var(--text-secondary)]">
                          {job.company} • Requires{" "}
                          <strong className="text-[var(--text-primary)]">{job.requiredSchool}</strong>
                        </p>
                        {hasMatchingCourse && (
                          <div className="mt-2 inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> BricsLearn Credential Match
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          disabled={job.appliedByMe}
                          onClick={() => applyToJob(job.id)}
                          className={`flex-1 rounded-xl py-2 font-semibold ${
                            job.appliedByMe
                              ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                              : "mod-btn"
                          }`}
                        >
                          {job.appliedByMe ? "Applied with BricsID ✓" : "1-Click Apply (+50 XP)"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSchoolFilter(job.requiredSchool);
                            setTab("catalog");
                          }}
                          className="rounded-xl border border-[var(--border-subtle)] px-3 py-2 font-semibold hover:mod-border"
                        >
                          View Courses
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
