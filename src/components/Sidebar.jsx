import { FiSearch, FiHome } from 'react-icons/fi';
import { RxDashboard } from 'react-icons/rx';
import { BsBuildings, BsPeople } from 'react-icons/bs';

function Sidebar({ activeItem, onItemClick }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <RxDashboard /> },
    { id: 'my-company', label: 'My Company', icon: <BsBuildings /> },
    { id: 'employees', label: 'Employees', icon: <BsPeople /> },
  ];

  return (
    <aside className="sidebar" id="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <span className="logo-go">GO</span>
        <span className="logo-one">1</span>
        <span className="logo-hr">HR</span>
      </div>

      {/* Search from the sidebar */}
      <div className="sidebar-search">
        <div className="sidebar-search-wrapper">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            id="sidebar-search-input"
          />
        </div>
      </div>

      {/* Navigation this page */}
      <div className="sidebar-section-label">Home</div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <div
            key={item.id}
            className={`sidebar-nav-item ${activeItem === item.id ? 'active' : ''}`}
            onClick={() => onItemClick(item.id)}
            id={`nav-${item.id}`}
          >
            <span className="nav-icon">{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
