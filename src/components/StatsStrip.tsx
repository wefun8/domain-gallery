type StatsStripProps = {
  total: number;
  featured: number;
  categories: number;
  extensions: number;
};

export function StatsStrip({ total, featured, categories, extensions }: StatsStripProps) {
  const stats = [
    { label: "Domains", value: total },
    { label: "Featured", value: featured },
    { label: "Categories", value: categories },
    { label: "Extensions", value: extensions }
  ];

  return (
    <dl className="stats-strip">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-item">
          <dt>{stat.label}</dt>
          <dd>{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}
