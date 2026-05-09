import { FiSearch, FiBell, FiMessageSquare, FiShare2 } from 'react-icons/fi';
import { RiSettings3Line } from 'react-icons/ri';

function TopBar() {
  return (
    <header className="topbar" id="topbar">
      {/* Left */}
      <div className="topbar-left">
        <div className="topbar-manage">
          <div className="manage-icon">
            <RiSettings3Line />
          </div>
          <span>Manage</span>
        </div>
      </div>

      {/* Center - Search */}
      <div className="topbar-center">
        <div className="topbar-search">
          <FiSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            id="topbar-search-input"
          />
        </div>
      </div>

      {/* Right */}
      <div className="topbar-right">
        <button className="topbar-btn" id="today-btn">
          Today
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <button className="topbar-btn share-btn" id="share-btn">
          <FiShare2 size={14} />
          Share
        </button>

        <button className="topbar-icon-btn" id="notifications-btn">
          <FiBell />
          <span className="badge badge-blue">2</span>
        </button>

        <button className="topbar-icon-btn" id="messages-btn">
          <FiMessageSquare />
          <span className="badge badge-green">5</span>
        </button>
      </div>
    </header>
  );
}

export default TopBar;
