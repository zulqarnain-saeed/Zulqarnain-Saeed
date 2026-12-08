const stats = [
  { value: "3.53", unit: "/ 4.00", label: "Current CGPA" },
  { value: "17th", unit: "", label: "HPE CodeWars 2025" },
  { value: "1,730", unit: "", label: "CodeWars points" },
  { value: "15", unit: "", label: "Public repositories" },
  { value: "2028", unit: "", label: "Expected graduation" },
];

export function Stats() {
  return (
    <section aria-label="Quick highlights" className="border-b border-line bg-elev">
      <dl className="metric-grid mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((stat) => (
          <div key={stat.label} className="px-5 py-7 sm:px-7 sm:py-9">
            <dt className="font-display text-3xl font-bold tracking-tight text-gold lg:text-4xl">
              {stat.value}
              {stat.unit ? <span className="ml-1 text-sm font-medium text-muted">{stat.unit}</span> : null}
            </dt>
            <dd className="mt-2 text-xs font-medium text-muted sm:text-sm">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
