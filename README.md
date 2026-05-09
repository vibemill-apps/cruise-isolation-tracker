# 🚢 cruise-isolation-tracker

> A simple, reliable tracker for people on virus-hit cruise ships isolating after arriving in the UK!

## 🚀 Overview
I built **cruise-isolation-tracker** because I couldn’t stop thinking about how stressful and time-sensitive isolation logistics can be—especially when you’re coordinating real-world journeys and urgent health steps. This app helps turn the chaos around isolation periods into something you can actually follow at a glance.  

The prompt I went after was clear: **Britons on a virus-hit cruise ship to isolate at hospital after being flown to the UK**, with the **MV Hondius** expected to dock in the **Canary Islands** soon—so I focused on building a practical, “tracker-first” experience.

## 📦 Installation
```bash
npm install
npm run dev
```

Then open your browser at:
```bash
http://localhost:3000
```

## 🛠️ Tech Stack
- **Next.js** (App Router)
- **TypeScript**
- **Tailwind CSS** (for fast, clean UI)
- **date-fns** (date handling made painless)
- **zod** (runtime validation where it matters)
- **clsx** + **tailwind-merge** (tidy class handling)
- **react-hook-form** (smooth forms, fewer headaches)

## 📊 Features
- 🧭 **Isolation timeline tracking** with clear start/end dates
- 📅 **Countdown views** so people know what’s next (and what’s already done!)
- 🧾 **Status updates** to keep each case easy to understand
- 🔎 **Fast filtering/search** for quick “find the relevant person” moments
- 📱 **Responsive layout** that works great on mobile too
- 🎨 **Clean, minimal UI**—because calm design helps in urgent situations

## 🔮 Future Work
- 🔔 Add **push/email reminders** for key milestones (intake, check-ins, release)
- 🗺️ Build a **route-aware view** (flight → hospital → timeline)
- 📶 Offline-first support for **intermittent connectivity**
- 🧠 Add **risk-flag heuristics** (with careful, non-alarming messaging)
- 📈 Exportable **summary reports** (CSV/PDF)
- 🌐 Multi-language UI for broader accessibility
- 🏥 Hospital-specific **checklist templates** configurable per site
- 📡 Real-time syncing so multiple operators can update simultaneously
- 🤡 “A fully automatic logistics autopilot” — because clearly the final boss is letting a calendar run the world

## 🤝 Contributing
Pull requests are welcome—if you improve the tracker logic, UI clarity, or accessibility, I’ll gladly merge!

## 📝 License
MIT

## About the developer
I’m a solo developer who loves building practical web apps that feel fast, focused, and dependable. I enjoy taking a messy real-world problem, carving out the essentials, and turning them into a product that’s easy to use under pressure. My process typically blends quick iteration with strong typing, tidy UI components, and thorough attention to edge cases—so everything stays maintainable as features grow. Overall, I’m always aiming to ship something genuinely helpful while demonstrating strong technical fundamentals, clean structure, and a polished user experience.