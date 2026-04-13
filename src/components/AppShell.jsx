import { NavLink, Outlet } from "react-router-dom";

const navItems = [
  { to: "/dashboard", label: "Home", icon: "⌂" },
  { to: "/transfer", label: "Transfer", icon: "↗" },
  { to: "/cards", label: "Cards", icon: "▣" },
  { to: "/history", label: "History", icon: "☰" },
  { to: "/profile", label: "Profile", icon: "◌" },
];

export default function AppShell() {
  return (
    <div className="app">
      <aside className="sidebar glass">
        <div className="brand">
          <div className="brandMark">A</div>
          <div>
            <h1>AliPay</h1>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "navItem active" : "navItem"
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebarCard">
          <h3>Demo Notice</h3>
          <p>
            This is a fictional wallet UI prototype for design and development
            inspiration only.
          </p>
        </div>
      </aside>

      <main className="content">
        <header className="topbar glass">
          <div>
            <p className="eyebrow">Good evening</p>
            <h2>Welcome back, Boss</h2>
          </div>

          <div className="topbarActions">
            <button className="ghostBtn">Notifications</button>
            <button className="primaryBtn">Upgrade</button>
          </div>
        </header>

        <Outlet />
      </main>
    </div>
  );
}
