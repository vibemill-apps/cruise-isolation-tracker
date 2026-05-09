export type CounterShape = {
  label: string;
  value: number | string;
  sublabel?: string;
};

export type RegionShape = {
  name: string;
  status: "active" | "monitoring" | "resolved" | "unknown";
  value?: number;
};

export type TimelineEventShape = {
  date: string; // ISO
  title: string;
  description: string;
};

export type NewsItemShape = {
  source: string;
  headline: string;
  url: string;
  publishedAt: string; // ISO
};

export const data: {
  title: string;
  tagline: string;
  counters: CounterShape[];
  regions: RegionShape[];
  timelineEvents: TimelineEventShape[];
  newsItems: NewsItemShape[];
} = {
  title: "Vibe Mill Tracker: MV Hondius",
  tagline:
    "A tiny dashboard for the not-so-tiny wave of updates—counting isolation, plotting movements, and keeping the mood… monitored.",
  counters: [
    {
      label: "Isolating in UK hospitals",
      value: 10,
      sublabel: "Estimate based on reported group being flown in"
    },
    {
      label: "Next port of call",
      value: "Canary Islands",
      sublabel: "Expected dock this weekend"
    },
    {
      label: "Operational risk level",
      value: "Elevated",
      sublabel: "Active on-board situation + medical follow-up"
    },
    {
      label: "Status updates captured",
      value: 6,
      sublabel: "Events on the timeline so far"
    },
    {
      label: "Vibe index",
      value: 42,
      sublabel: "Lower is calmer; higher is… optimistic chaos"
    }
  ],
  regions: [
    { name: "United Kingdom (hospitals)", status: "active", value: 10 },
    { name: "Canary Islands (expected dock)", status: "monitoring", value: 0 },
    { name: "MV Hondius (on route)", status: "active", value: 1 },
    { name: "Canary Islands (port readiness)", status: "monitoring", value: 3 },
    { name: "Eastern Atlantic corridor", status: "unknown", value: 0 },
    { name: "Public messaging", status: "monitoring", value: 2 },
    { name: "Follow-up testing", status: "active", value: 6 },
    { name: "Quarantine procedures", status: "active", value: 1 }
  ],
  timelineEvents: [
    {
      date: "2026-05-03T10:30:00.000Z",
      title: "Cruise situation triggers medical response",
      description:
        "Reports of a virus-hit cruise ship prompt isolation planning and patient transfers."
    },
    {
      date: "2026-05-04T14:05:00.000Z",
      title: "Britons flown to the UK",
      description:
        "A group of passengers is transported for isolation at UK hospitals."
    },
    {
      date: "2026-05-05T09:20:00.000Z",
      title: "Hospital isolation underway",
      description:
        "Care teams coordinate monitoring, testing, and infection control protocols."
    },
    {
      date: "2026-05-07T18:45:00.000Z",
      title: "MV Hondius approaches dock window",
      description:
        "The ship’s schedule points toward the Canary Islands as the next key location."
    },
    {
      date: "2026-05-09T08:00:00.000Z",
      title: "Dock expected this weekend",
      description:
        "Authorities prepare for the ship’s arrival while maintaining ongoing monitoring."
    },
    {
      date: "2026-05-10T12:30:00.000Z",
      title: "Post-docking checks begin",
      description:
        "Arrivals, screening, and procedural steps continue once the ship is in position."
    }
  ],
  newsItems: [
    {
      source: "BBC News",
      headline:
        "Britons on virus-hit cruise ship to isolate at hospital after being flown to UK",
      url: "https://www.bbc.com/news/articles/c2029r42w8wo?at_medium=RSS&at_campaign=rss",
      publishedAt: "2026-05-04T12:00:00.000Z"
    },
    {
      source: "BBC News",
      headline:
        "MV Hondius expected to dock in the Canary Islands this weekend",
      url: "https://www.bbc.com/news/articles/c2029r42w8wo?at_medium=RSS&at_campaign=rss",
      publishedAt: "2026-05-04T12:30:00.000Z"
    },
    {
      source: "Vibe Mill Desk",
      headline:
        "Your daily reminder: isolation is a vibe choice (not a personality)",
      url: "https://www.bbc.com/news/articles/c2029r42w8wo?at_medium=RSS&at_campaign=rss",
      publishedAt: "2026-05-05T09:15:00.000Z"
    }
  ]
};

export const title = data.title;
export const tagline = data.tagline;
export const counters = data.counters;
export const regions = data.regions;
export const timelineEvents = data.timelineEvents;
export const newsItems = data.newsItems;
// idk
// works
