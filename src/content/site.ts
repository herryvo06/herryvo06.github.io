/**
 * All visitor-facing copy and data for the site (DESIGN.md 9.1).
 * Components never hard-code text. Sources: DESIGN.md, public/resume.pdf, public/dickson.pdf.
 * Never invent facts here. Unfilled [TODO]s (DESIGN.md 15) are absent, never placeholders.
 */

export type Tier = "heavy" | "regular";
export type Depth = "bronze" | "silver" | "gold";

export interface Site {
  meta: { title: string; description: string; url: string; ogImage: string };
  person: { displayName: string; fullName: string; school: string; target: string };
  links: {
    github: string;
    linkedin: string;
    email: string;
    resume: string;
    source: string;
    tackleBoxNew: string;
    tackleBoxAll: string;
  };
  hero: { tagline: string; rotatingFacts: string[]; ctas: { resume: string; contact: string } };
  about: {
    bio: string[];
    bioIsDraft: boolean;
    keywords: string[];
    catchLog: { title: string; detail: string; year?: string }[];
  };
  experience: {
    group: "now" | "before";
    title: string;
    org: string;
    location: string;
    dates: string;
    highlight: string;
    stack: string[];
    bullets: string[];
    advisor?: string;
  }[];
  stack: {
    group: string;
    emoji: string;
    /** `icon` is a Simple Icons slug, or "custom:<slug>" for a hand-built glyph (DESIGN.md 8.4, D17). */
    tools: { name: string; icon: string; tier: Tier; enabled: boolean; usedIn?: string[] }[];
  }[];
  projects: {
    id: string;
    name: string;
    species: string;
    spot: string;
    bait: string[];
    weight: string;
    depth: Depth;
    links: { label: string; href: string }[];
    caseStudy: {
      question: string;
      data: string;
      approach: string;
      diagram: string[];
      result: string[];
      change: string;
      figures: { src: string; alt: string }[];
    };
  }[];
  ghostCard: { title: string; subtitle: string };
  contact: {
    heading: string;
    line: string;
    tackleBox: { heading: string; text: string; button: string; empty: string };
  };
  dickson: { revealLabel: string; caughtTitle: string; steps: { title: string; body: string }[] };
  nav: { id: string; depth: string; label: string }[];
}

const tool = (
  name: string,
  icon: string,
  tier: Tier = "regular",
  usedIn?: string[],
): Site["stack"][number]["tools"][number] => ({
  name,
  icon,
  tier,
  enabled: true,
  ...(usedIn ? { usedIn } : {}),
});

export const site: Site = {
  meta: {
    title: "Herry Vo · Data Engineering",
    description:
      "Uy (Herry) Vo, Math + CS student at Knox College building data pipelines. Seeking Summer 2027 Data Engineering internships.",
    url: "https://herryvo06.github.io",
    ogImage: "https://herryvo06.github.io/og.png",
  },

  person: {
    displayName: "Herry Vo",
    fullName: "Uy (Herry) Vo",
    school:
      "Knox College, Galesburg, IL · B.S. Mathematics and Computer Science · Expected June 2029 · GPA 4.0/4.0",
    target: "Summer 2027 Data Engineering internships",
  },

  links: {
    github: "https://github.com/herryvo06",
    linkedin: "https://www.linkedin.com/in/herryvo/",
    email: "mailto:syquocuyvo@gmail.com",
    resume: "/resume.pdf",
    source: "https://github.com/herryvo06/herryvo06.github.io",
    tackleBoxNew: "https://github.com/herryvo06/herryvo06/issues/new?template=bait.yml",
    tackleBoxAll: "https://github.com/herryvo06/herryvo06/issues",
  },

  // Drafts (DESIGN.md 8.1, T3): Herry will rewrite.
  hero: {
    tagline: "I dive through raw data to land the insight.",
    rotatingFacts: [
      "Data Engineering intern-to-be · Summer 2027",
      "Math + CS @ Knox College · 4.0 GPA",
      "Traced $16B of remittances into Vietnam with a Python ETL pipeline",
      "Presented Dickson polynomial research at 2 math conferences (Rose-Hulman & WIMIN 2026)",
    ],
    ctas: { resume: "Download Résumé", contact: "Cast me a message" },
  },

  about: {
    // Draft (DESIGN.md 8.2, T4): ships only if Herry approves it.
    bio: [
      "I'm Herry, a Math + CS student at Knox College who likes finding the structure hidden in messy data.",
      "I build pipelines that turn raw sources into numbers people can trust.",
      "I'm looking for a Summer 2027 Data Engineering internship, on my way to Analytics Engineering.",
    ],
    bioIsDraft: true,
    keywords: ["ETL Pipelines", "SQL", "Data Modeling", "Python", "Math Research"],
    // Years marked [TODO] (T5) are omitted until Herry fills them in.
    catchLog: [
      { title: "Dean's List", detail: "3 terms, Knox College" },
      { title: "Knox Trustees Scholar", detail: "Knox College" },
      { title: "Land of Lincoln Award", detail: "Knox College" },
      {
        title: "Presenter",
        detail: "Rose-Hulman Undergraduate Mathematics Conference",
        year: "2026",
      },
      {
        title: "Presenter",
        detail: "Undergraduate Mathematics Conference, WIMIN",
        year: "Sep 2026",
      },
      { title: "Certification", detail: "Google Data Analytics" },
      { title: "Certification", detail: "HackerRank SQL (Advanced)" },
      { title: "Certification", detail: "CodePath TIP 103 · AI 201" },
    ],
  },

  // Character for character from the résumé (DESIGN.md 8.3); checked against resume-facts.json.
  experience: [
    {
      group: "now",
      title: "Data Support Assistant",
      org: "ITS Team, Knox College",
      location: "Galesburg, IL",
      dates: "Sep 2026 – Present",
      highlight:
        "Excel VBA macros classify 100+ Jira records monthly, saving 3 hours per reporting cycle.",
      stack: ["Excel", "VBA", "Jira", "Reftab"],
      bullets: [
        "Resolve 30+ Jira Service Desk tickets weekly by diagnosing Wi-Fi connectivity, account access, and device configuration issues, documenting troubleshooting steps and resolution outcomes",
        "Develop Excel VBA macros to standardize incident categories, classify 100+ Jira records monthly, and refresh PivotTable summaries of ticket volume and resolution status, saving 3 hours per reporting cycle",
        "Reconcile Reftab asset IDs, serial numbers, and device assignments against equipment checkout logs, identifying status mismatches and correcting outdated inventory records across 200+ devices",
      ],
    },
    {
      group: "now",
      title: "EdTech Analytics Assistant",
      org: "Brightspace LMS Team, Knox College",
      location: "Galesburg, IL",
      dates: "Aug 2026 – Present",
      highlight:
        "Analyzed 600+ survey responses with pandas and Seaborn; found 5 usability issues across 4 testing sessions.",
      stack: ["Python", "pandas", "Seaborn"],
      bullets: [
        "Analyze 600+ Brightspace survey responses using pandas and Seaborn to identify recurring navigation and assignment-tracking issues",
        "Identify 5 usability issues across 4 student testing sessions involving course discovery, module navigation, assignment submission, deadline tracking, and grade access; develop 20+ targeted guides and FAQs",
      ],
    },
    {
      group: "before",
      title: "SQL & Database Architecture Extern",
      org: "Extern | Breaking Games",
      location: "Remote",
      dates: "Aug 2026 – Oct 2026",
      highlight: "Designed a relational MySQL schema for 6 e-commerce datasets.",
      stack: ["MySQL", "SQL", "HTML"],
      bullets: [
        "Designed a relational MySQL schema for 6 e-commerce datasets and wrote SQL queries for sales and marketing analysis",
        "Analyzed conversion, cart abandonment, and campaign performance metrics to identify customer-behavior trends",
        "Cross-checked SQL and AI-assisted analyses against source records; developed an HTML dashboard for business stakeholders",
      ],
    },
    {
      group: "before",
      title: "Undergraduate Researcher – Dickson Self-reciprocal Polynomials",
      org: "Knox College",
      advisor: "Prof. Neranga Fernando",
      location: "Galesburg, IL",
      dates: "Nov 2025 – Mar 2026",
      highlight: "Python + SymPy pipeline to test conjectures; presented at Rose-Hulman 2026.",
      stack: ["Python", "NumPy", "SymPy", "Matplotlib", "LaTeX"],
      bullets: [
        "Built a Python pipeline with NumPy and SymPy to generate Dickson polynomials, automate factorization and root analysis, and computationally test mathematical conjectures",
        "Visualized polynomial root distributions and symmetry patterns using Matplotlib, translating computational findings into LaTeX proofs and presenting results at the 2026 Rose-Hulman Undergraduate Mathematics Conference",
      ],
    },
    {
      group: "before",
      title: "Data Analytics Intern",
      org: "MathExpress Center",
      location: "Hanoi, Vietnam",
      dates: "May 2025 – Aug 2025",
      highlight: "Power BI dashboards that helped 50+ more students earn A grades.",
      stack: ["Excel", "Power BI"],
      bullets: [
        "Tracked attendance and assessment scores for 300+ students in Excel using PivotTables and VLOOKUP",
        "Developed Power BI dashboards to identify learning gaps and guide targeted tutoring interventions, contributing to 50+ additional students earning A grades",
        "Prepared monthly progress reports for 50+ parents, translating academic data into actionable learning recommendations",
      ],
    },
  ],

  // Initial tiers from DESIGN.md 8.4; Herry confirms tiers and `enabled` (T6).
  stack: [
    {
      group: "Data Warehouse",
      emoji: "🏢",
      tools: [
        tool("SQL", "custom:sql", "heavy"),
        tool("MySQL", "mysql", "heavy", ["Breaking Games extern"]),
        tool("PostgreSQL", "postgresql"),
        tool("Snowflake", "snowflake"),
        tool("BigQuery", "googlebigquery"),
      ],
    },
    {
      group: "Data Lakehouse",
      emoji: "🌊",
      tools: [
        tool("Databricks", "databricks"),
        tool("DuckDB", "duckdb", "regular", ["The Insight Lake pipeline"]),
        tool("Delta Lake", "custom:deltalake"),
        tool("Apache Iceberg", "custom:apacheiceberg"),
      ],
    },
    {
      group: "Data Processing & Transformation",
      emoji: "🔄",
      tools: [
        tool("Python", "python", "heavy"),
        tool("pandas", "pandas", "heavy", ["SEA Financial Flows", "Brightspace analysis"]),
        tool("NumPy", "numpy", "heavy"),
        tool("dbt Core", "custom:dbt"),
        tool("Apache Spark", "apachespark"),
        tool("Kafka", "apachekafka"),
      ],
    },
    {
      group: "Data Integration & Reverse ETL",
      emoji: "📥",
      tools: [tool("Airbyte", "airbyte"), tool("Fivetran", "custom:fivetran")],
    },
    {
      group: "Orchestration",
      emoji: "⚙️",
      tools: [tool("Apache Airflow", "apacheairflow"), tool("Dagster", "custom:dagster")],
    },
    {
      group: "BI & Analytics",
      emoji: "📊",
      tools: [
        tool("Power BI", "custom:powerbi", "heavy", ["MathExpress"]),
        tool("Excel", "custom:excel", "heavy"),
        tool("Tableau", "custom:tableau"),
        tool("Looker Studio", "custom:lookerstudio"),
        tool("Streamlit", "streamlit"),
      ],
    },
    {
      group: "DevOps & Cloud",
      emoji: "🚀",
      tools: [
        tool("Git", "git", "heavy"),
        tool("GitHub", "github", "heavy"),
        tool("GitHub Actions", "githubactions", "regular", ["The Insight Lake pipeline"]),
        tool("Docker", "docker"),
        tool("AWS (S3)", "custom:aws"),
        tool("GCP", "googlecloud"),
      ],
    },
    {
      group: "AI Tooling",
      emoji: "🤖",
      tools: [tool("Claude Code", "claude"), tool("Cursor", "cursor")],
    },
  ],

  // DESIGN.md 8.6. Figures are added in Phase 7 from the SEA repo.
  projects: [
    {
      id: "sea",
      name: "Southeast Asia Financial Flows Analytics",
      species: "ETL + analysis",
      spot: "World Bank / KNOMAD (3 datasets)",
      bait: ["Python", "pandas", "NumPy", "Matplotlib", "Seaborn"],
      weight: "$1.6B → $16.0B",
      depth: "gold",
      links: [
        {
          label: "Repo ↗",
          href: "https://github.com/herryvo06/Southeast-Asia-Financial-Flows-Analytics",
        },
      ],
      caseStudy: {
        question:
          "Millions of Vietnamese work abroad and send money home. How big has that flow become, and how does it compare with foreign investment and with Vietnam's neighbors?",
        data: "KNOMAD inward remittance flows (2000–2024, ~210 economies, xlsx); World Bank WDI FDI net inflows and GDP (csv). Integrated into 275 country-year records across 11 Southeast Asian economies (2000–2024).",
        approach: "Built as run_pipeline.py + src/ modules.",
        diagram: [
          "raw xlsx/csv",
          "standardize country identifiers",
          "handle missing values (KNOMAD zeros treated as missing)",
          "ASEAN panel",
          "analysis tables",
          "figures",
        ],
        result: [
          "Remittances grew 10.1× ($1.6B in 2000 → $16.0B in 2024, 10.1% CAGR).",
          "In 2024 they were 79% of FDI ($20.2B).",
          "Vietnam is #3 in ASEAN with an 18% share.",
          "Relative to GDP, remittances fell from a ~8% peak (2007) to ~3.3% since 2015.",
        ],
        // Next step is T7: added once Herry confirms it.
        change:
          'KNOMAD stores "not reported" as 0; Cambodia (~2019) and Indonesia (~2005) show series revisions; FDI is net and volatile, so the comparison is order of magnitude.',
        figures: [
          {
            src: "/projects/sea/01_vietnam_remittance_trend.webp",
            alt: "Line chart of remittance inflows to Vietnam, 2000–2024, in US$ million: from 1,585 in 2000 to 16,000 in 2024, with year-on-year declines marked in 2001, 2009, 2012, 2015 and 2020.",
          },
          {
            src: "/projects/sea/02_remittances_vs_fdi.webp",
            alt: "Line chart comparing Vietnam's remittances and FDI net inflows, 2000–2024, in US$ million: the two track closely until 2014, after which FDI pulls ahead, reaching about 20,000 against 16,000 for remittances in 2024.",
          },
          {
            src: "/projects/sea/04_asean_2024_ranking.webp",
            alt: "Bar chart of ASEAN remittance inflows in 2024, in US$ million: Philippines 40,279, Indonesia 16,038, Vietnam 16,000 (third, highlighted), Thailand 9,584, then Cambodia, Malaysia, Myanmar, Lao PDR, Timor-Leste and Brunei.",
          },
        ],
      },
    },
    {
      id: "dickson",
      name: "Dickson Self-reciprocal Polynomials",
      species: "Math research",
      spot: "Dickson polynomials generated with SymPy",
      bait: ["Python", "NumPy", "SymPy", "Matplotlib", "LaTeX"],
      weight: "complete classification over ℤ, ℤ₂, ℤₚ (p ≥ 5)",
      depth: "gold",
      links: [{ label: "Slides ↗", href: "/dickson.pdf" }],
      caseStudy: {
        question:
          "When is the Dickson polynomial of the (k+1)-th kind, Dₙ,ₖ(x), self-reciprocal (palindromic coefficients) over ℤ and over ℤₚ?",
        data: "Families of Dₙ,ₖ(x) = Σ_{i=0}^{⌊n/2⌋} ((n − ki)/(n − i)) · C(n − i, i) · (−1)^i · x^{n−2i}, generated and factored programmatically.",
        approach:
          "A Python + NumPy + SymPy pipeline that generates polynomials, automates factorization and root analysis, and tests conjectures; Matplotlib root plots; results turned into LaTeX proofs.",
        diagram: [
          "generate polynomials",
          "factorization and root analysis",
          "test conjectures",
          "Matplotlib root plots",
          "LaTeX proofs",
        ],
        result: [
          "Over ℤ: if Dₙ,ₖ is self-reciprocal then n is even; for even n > 1 it is self-reciprocal iff (k, n) ∈ {(1, 4), (3, 2)}: D₄,₁ = x⁴ − 3x² + 1 and D₂,₃ = x² + 1.",
          "Over ℤ₂: k = 0 never; k = 1 iff n = 2 or 4.",
          "Over ℤₚ, p > 5: iff (k, n) ∈ {(1, 4), (3, 2)}. p = 5: a full family classification.",
          "Over ℤ₃: an open conjecture.",
          "Presented at the Rose-Hulman Undergraduate Mathematics Conference 2026 and WIMIN 2026 (Sep 26, 2026). Advisor: Prof. Neranga Fernando.",
        ],
        change: "Settle characteristic 3; explore applications in coding theory.",
        figures: [],
      },
    },
  ],

  ghostCard: { title: "More catches coming soon", subtitle: "New projects are on the line." },

  // Reply-time promise is T8: added once Herry confirms it.
  contact: {
    heading: "Cast me a message",
    line: "Open to Summer 2027 Data Engineering internships.",
    tackleBox: {
      heading: "Tackle Box · drop a bait",
      text: "Ask me a data question. I'll answer with a small analysis.",
      button: "Drop a bait 🪱",
      empty: "The first catch is waiting for your bait.",
    },
  },

  // DESIGN.md 8.8.
  dickson: {
    revealLabel: "Reveal the golden fish",
    caughtTitle: "You caught the rarest fish in the lake.",
    steps: [
      {
        title: "The question",
        body: "When is the Dickson polynomial of the (k+1)-th kind, Dₙ,ₖ(x), self-reciprocal (palindromic coefficients) over ℤ and over ℤₚ?",
      },
      {
        title: "The pipeline",
        body: "A Python + NumPy + SymPy pipeline generates the polynomials, automates factorization and root analysis, and tests conjectures.",
      },
      {
        title: "The result",
        body: "Over ℤ, for even n > 1, Dₙ,ₖ is self-reciprocal iff (k, n) ∈ {(1, 4), (3, 2)}. One of them, D₄,₁(x) = x⁴ − 3x² + 1, has roots ±φ and ±1/φ: the golden ratio.",
      },
    ],
  },

  // DESIGN.md 7 and 7.1, in depth order.
  nav: [
    { id: "surface", depth: "0m", label: "Surface" },
    { id: "about", depth: "2m", label: "About" },
    { id: "experience", depth: "5m", label: "Experience" },
    { id: "stack", depth: "8m", label: "Tech stack" },
    { id: "activity", depth: "12m", label: "GitHub 2026" },
    { id: "projects", depth: "18m", label: "Projects" },
    { id: "contact", depth: "↑", label: "Reel it in" },
  ],
};

/** Hero interface copy (DESIGN.md 6.2, 8.1, 8.8). */
export const heroUi = {
  skip: "Skip intro",
  sceneLabel:
    "A night lake in cross-section: a kingfisher perches on a fishing rod above water layered Bronze, Silver and Gold, with a golden fish at the bottom.",
  social: { github: "GitHub", linkedin: "LinkedIn", email: "Email" },
  formula: "D₄,₁(x) = x⁴ − 3x² + 1 · roots ±φ, ±1/φ",
  viewSlides: "View slides",
  close: "Close",
};

/**
 * Interface labels and section headings (DESIGN.md 7, 7.2, 8.9). Appended by Track C.
 * Kept in its own export so the `Site` interface above stays untouched.
 */
export const ui = {
  skipLink: "Skip to content",
  wordmark: "Herry Vo",
  resumeButton: "Résumé ↓",
  sectionsNavLabel: "Sections",
  mobileNav: { open: "Open section menu", close: "Close section menu", title: "Jump to a section" },
  sections: {
    about: { tag: "02m", heading: "About" },
    experience: { tag: "05m · Bronze", heading: "Experience" },
    stack: { tag: "08m · Bronze → Silver", heading: "Tech Stack & Ecosystem" },
    activity: { tag: "12m · Silver", heading: "GitHub Activity 2026" },
    projects: { tag: "18m · Gold", heading: "Projects" },
    contact: { tag: "↑ · Surface", heading: "Reel it in" },
  },
  footer: {
    label: "Footer",
    email: "Email",
    linkedin: "LinkedIn",
    github: "GitHub",
    resume: "Résumé",
    source: "Source on GitHub",
    copyright: "© 2026 Herry Vo",
  },
  notFound: { title: "Nothing biting here.", button: "Back to the surface" },
  about: {
    anglerHeading: "The Angler",
    portraitAlt: "Portrait of Herry Vo",
    catchLogHeading: "Catch Log",
    keywordsLabel: "Focus areas",
  },
  experience: {
    now: "Now",
    before: "Before",
    advisor: "Advisor:",
    showDetails: "Show résumé bullets",
    hideDetails: "Hide résumé bullets",
    stackLabel: "Stack",
  },
  stack: {
    groupsLabel: "Tools by group",
    legendHeavy: "Heavily used",
    legendRegular: "Regularly used",
    srHeavy: "heavily used",
    srRegular: "regularly used",
    usedIn: "Used in:",
  },
  activity: {
    sampleBadge: "Sample data",
    refreshing: "Data refreshing",
    contributionsSuffix: "contributions · 2026",
    contributionOne: "contribution",
    contributionMany: "contributions",
    calendarTable: "Contribution calendar as a table, by month",
    calendarLabel: "Contribution calendar. Use the arrow keys to move between days.",
    currentStreak: "Current streak",
    longestStreak: "Longest streak",
    activeDays: "Active days",
    dayOne: "day",
    dayMany: "days",
    less: "Less",
    more: "More",
    rhythmToggle: "Weekly rhythm and monthly numbers",
    weekdayHeading: "Contributions by weekday",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthlyHeading: "Contributions by month",
    colMonth: "Month",
    colCount: "Contributions",
    statsHeading: "GitHub stats",
    stats: {
      contributions: "Contributions",
      commits: "Commits authored",
      pullRequests: "Pull requests",
      issues: "Issues opened",
      repos: "Repos contributed to",
      stars: "Stars earned",
    },
    languagesHeading: "Top languages",
    bySize: "By size",
    byRepo: "By repo",
    refreshed: {
      now: "Refreshed just now",
      minute: ["Refreshed 1 minute ago", "Refreshed {n} minutes ago"],
      hour: ["Refreshed 1 hour ago", "Refreshed {n} hours ago"],
      day: ["Refreshed 1 day ago", "Refreshed {n} days ago"],
    },
    viewOnGithub: "View on GitHub ↗",
    footnote:
      "From the GitHub API via a Python + DuckDB medallion pipeline in my profile repository. Private repositories count as numbers only.",
  },
  projects: {
    species: "Species",
    spot: "Spot",
    bait: "Bait",
    weight: "Weight",
    depth: "Depth",
    readCaseStudy: "Read the case study",
    depthNames: { bronze: "Bronze", silver: "Silver", gold: "Gold" },
    depthEmoji: { bronze: "🥉", silver: "🥈", gold: "🥇" },
    depthMeaning: {
      bronze: "code runs",
      silver: "README + tests",
      gold: "measurable result + case study",
    },
    dialog: {
      question: "The question",
      data: "The data",
      approach: "The approach",
      result: "The result",
      change: "What I'd change",
      figures: "Figures",
      close: "Close case study",
      diagram: "Pipeline steps",
    },
  },
  tackle: {
    catchesHeading: "Catches",
    seeAll: "See all",
  },
};
