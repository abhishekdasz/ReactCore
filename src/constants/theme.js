// ── Theme color tokens ──────────────────────────────────────
// Two theme objects: dark and light.
// Components will receive the active theme object as "T"
// and use T.accent, T.card, T.text etc — never hardcoded colors.

export const themes = {
  dark: {
    bg:           "#0A0A0F",
    surface:      "#111118",
    card:         "#14141C",
    cardBorder:   "#1E1E2E",
    sidebar:      "#0D0D14",
    text:         "#F0F0FF",
    textSub:      "#6B6B8A",
    textMuted:    "#3A3A55",
    accent:       "#7C6FFF",
    accentGlow:   "rgba(124,111,255,0.15)",
    accentSoft:   "#1A1830",
    green:        "#22D3A5",
    greenSoft:    "#0D2620",
    yellow:       "#FFB347",
    yellowSoft:   "#241A0A",
    red:          "#FF6B6B",
    redSoft:      "#200E0E",
    blue:         "#60A5FA",
    blueSoft:     "#0D1829",
    tag:          "#1C1C2E",
    tagText:      "#9090BB",
    scrollbar:    "#1E1E2E",
  },
  light: {
    bg:           "#F4F4FA",
    surface:      "#FFFFFF",
    card:         "#FFFFFF",
    cardBorder:   "#E8E8F5",
    sidebar:      "#FFFFFF",
    text:         "#0A0A1A",
    textSub:      "#6B6B8A",
    textMuted:    "#BBBBCC",
    accent:       "#5B4EE8",
    accentGlow:   "rgba(91,78,232,0.08)",
    accentSoft:   "#EEEAFF",
    green:        "#059669",
    greenSoft:    "#D1FAE5",
    yellow:       "#D97706",
    yellowSoft:   "#FEF3C7",
    red:          "#DC2626",
    redSoft:      "#FEE2E2",
    blue:         "#2563EB",
    blueSoft:     "#DBEAFE",
    tag:          "#F0F0FA",
    tagText:      "#6060AA",
    scrollbar:    "#E8E8F5",
  },
};

// ── Seed task data ──────────────────────────────────────────
// This is the initial list of tasks loaded when the app starts.
// In a real app, this would come from an API call.

export const initialTasks = [
  { id: 1,  title: "Design system tokens",        desc: "Define colors, spacing, typography",  priority: "high",   status: "done",       tag: "Design",  assignee: "AB", createdAt: Date.now() - 86400000 * 3 },
  { id: 2,  title: "Build API integration layer", desc: "Axios interceptors + error handling",  priority: "high",   status: "inprogress", tag: "Dev",     assignee: "RK", createdAt: Date.now() - 86400000 * 2 },
  { id: 3,  title: "Write unit tests for hooks",  desc: "Coverage for useFetch, useDebounce",   priority: "medium", status: "todo",       tag: "Testing", assignee: "AB", createdAt: Date.now() - 86400000     },
  { id: 4,  title: "Optimize bundle size",        desc: "Code splitting + lazy loading",        priority: "medium", status: "todo",       tag: "Dev",     assignee: "PQ", createdAt: Date.now() - 43200000     },
  { id: 5,  title: "User onboarding flow",        desc: "Multi-step form with validation",      priority: "low",    status: "inprogress", tag: "Design",  assignee: "RK", createdAt: Date.now() - 21600000     },
  { id: 6,  title: "Dashboard analytics charts",  desc: "Recharts integration with real data",  priority: "high",   status: "todo",       tag: "Dev",     assignee: "AB", createdAt: Date.now() - 7200000      },
  { id: 7,  title: "Accessibility audit",         desc: "WCAG 2.1 compliance check",            priority: "low",    status: "done",       tag: "Testing", assignee: "PQ", createdAt: Date.now() - 3600000      },
  { id: 8,  title: "CI/CD pipeline setup",        desc: "GitHub Actions + Docker deploy",       priority: "medium", status: "inprogress", tag: "Dev",     assignee: "PQ", createdAt: Date.now() - 1800000      },
];

// ── Assignee avatar colors ──────────────────────────────────
export const ASSIGNEE_COLORS = {
  AB: "#7C6FFF",
  RK: "#22D3A5",
  PQ: "#FFB347",
};

// ── Pure helper: priority badge styles ─────────────────────
// Takes priority string + theme object, returns style config.
// Used in TaskCard to show colored priority badge.

export function getPriorityStyle(priority, T) {
  if (priority === "high")   return { bg: T.redSoft,    color: T.red,    dot: T.red,    label: "High" };
  if (priority === "medium") return { bg: T.yellowSoft, color: T.yellow, dot: T.yellow, label: "Med"  };
  return                            { bg: T.blueSoft,   color: T.blue,   dot: T.blue,   label: "Low"  };
}

// ── Pure helper: status badge styles ───────────────────────
// Used in TaskCard and ActivityFeed to show status badges.

export function getStatusStyle(status, T) {
  if (status === "done")       return { bg: T.greenSoft,  color: T.green,   label: "Done",        icon: "✓" };
  if (status === "inprogress") return { bg: T.accentSoft, color: T.accent,  label: "In Progress", icon: "◉" };
  return                              { bg: T.tag,        color: T.textSub, label: "To Do",       icon: "○" };
}