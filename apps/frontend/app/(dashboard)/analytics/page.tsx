import { dashboardStats } from '../../../lib/data';

export default function AnalyticsPage() {
  return (
    <section className="grid">
      <h1>Company HR Overview</h1>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        {dashboardStats.map((item) => (
          <article key={item.label} className="card">
            <p>{item.label}</p>
            <div className="metric">{item.value}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
