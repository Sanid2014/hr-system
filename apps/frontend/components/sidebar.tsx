import Link from 'next/link';

const links = [
  ['Admin', '/admin'],
  ['Employees', '/employees'],
  ['Attendance', '/attendance'],
  ['Payroll', '/payroll'],
  ['Leaves', '/leaves'],
  ['Documents', '/documents'],
  ['Analytics', '/analytics']
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>HR SaaS</h2>
      <p>Multi-company panel</p>
      <nav className="nav">
        {links.map(([label, href]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
    </aside>
  );
}
