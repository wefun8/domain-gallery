type StatsStripProps = {
  total: number;
  featured: number;
  categories: number;
  extensions: number;
  labels: {
    domains: string;
    featured: string;
    categories: string;
    extensions: string;
  };
};

export function StatsStrip({ total, featured, categories, extensions, labels }: StatsStripProps) {
  const stats = [
    { label: labels.domains, value: total },
    { label: labels.featured, value: featured },
    { label: labels.categories, value: categories },
    { label: labels.extensions, value: extensions }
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
