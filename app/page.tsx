import { Counter, MapPanel, Timeline, NewsList } from "@/lib/components";
import { data } from "@/lib/data";

export default function Page() {
  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      <header className="mb-6 md:mb-8">
        <div className="flex flex-col gap-4">
          <h1 className="text-balance text-2xl sm:text-3xl font-semibold tracking-tight">
            {data.title}
          </h1>
          <p className="text-pretty text-sm sm:text-base text-muted-foreground">
            {data.tagline}
          </p>
        </div>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
        {/* Counters */}
        <section className="lg:col-span-6 xl:col-span-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.counters.map((c) => (
              <Counter key={c.label} {...c} />
            ))}
          </div>
        </section>

        {/* Map */}
        <section className="lg:col-span-6 xl:col-span-7">
          <div className="rounded-2xl border bg-card p-4 sm:p-5">
            <MapPanel regions={data.regions} />
          </div>
        </section>

        {/* Timeline */}
        <section className="lg:col-span-6 xl:col-span-7">
          <div className="rounded-2xl border bg-card p-4 sm:p-5">
            <Timeline events={data.timelineEvents} />
          </div>
        </section>

        {/* News */}
        <section className="lg:col-span-6 xl:col-span-5">
          <div className="rounded-2xl border bg-card p-4 sm:p-5">
            <NewsList items={data.newsItems} />
          </div>
        </section>
      </main>
    </div>
  );
}
// not sure why
