import {
  LayoutDashboard,
  Users,
  BrainCircuit,
  Lightbulb,
  ChartNoAxesCombined,
  GraduationCap,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Students", icon: Users },
  { name: "Prediction", icon: BrainCircuit },
  { name: "Recommendations", icon: Lightbulb },
  { name: "Evaluation", icon: ChartNoAxesCombined },
];

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <GraduationCap size={30} />

        <div>
          <h2>Student Success</h2>
          <span>AI Platform</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-label">MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`menu-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      <div className="sidebar-footer">
        <span>Student Success AI</span>
        <small>Academic Performance System</small>
      </div>
    </aside>
  );
}

export default Sidebar;