import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { NavLink , useLocation } from 'react-router-dom';

const Sidebar = ({ isCollapsed, isMobile, closeSidebar }) => {

  const [openSubmenu, setOpenSubmenu] = useState('');
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊',submenu: [] },
    { path: '/admin/users', 
      label: 'Users', 
      icon: '👥',
      submenu: [
        { path: '/admin/users/list', label: 'User List', icon: '📋', roles: ['ROLE_ADMIN', 'ROLE_STAFF'] },
        {path: '/admin/users/add_user', label: 'Add User', icon: '➕', roles: ['ROLE_ADMIN', 'ROLE_STAFF'] },
        { path: '/admin/users/role', label: 'User Roles', icon: '🔐', roles: ['ROLE_ADMIN'] },
      ] 
    },
  ];

    // Auto-open submenu if current route is in submenu
  useEffect(() => {
    menuItems.forEach((item) => {
      if (item.submenu && item.submenu.length > 0) {
        const isActive = item.submenu.some(sub => location.pathname.startsWith(sub.path));
        if (isActive) {
          setOpenSubmenu(item.label);
        }
      }
    });
  }, [location.pathname]);

  // const toggleSubmenu = (e, label) => {
  //   e.preventDefault(); // Prevent default link behavior 
  //   e.stopPropagation(); // Prevent event bubbling
  //   setOpenSubmenu(openSubmenu === label ? '' : label);
  // };

  const handleSubmenuClick = (label) => {
    setOpenSubmenu(prev => {
      const newState = prev === label ? '' : label;
      return newState;
    });
  };

  const isSubmenuOpen = (label) => {
    return openSubmenu === label;
  };

  const handleLinkClick = () => {
    closeSidebar();
  };

  const canAccessRoute = (roles) => {
    console.log("User role:", user?.role, "Required roles:", roles);
    if (!roles || roles.length === 0) return true;
    return roles.includes(user?.role);
  };

  const isSubmenuItemActive = (submenu) => {
    if (!submenu || submenu.length === 0) return false;
    // Check if current path matches any submenu item path
    return submenu.some(subitem => location.pathname.startsWith(subitem.path));
  };

return (
    <div className={`sidebar ${isMobile ? (isCollapsed ? '' : 'show') : (isCollapsed ? 'collapsed' : '')}`}>
      <div className="sidebar-brand">
        Institute Admin
      </div>
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.label} className="sidebar-menu-item">
            {item.submenu && item.submenu.length > 0 ? (
              <div className="has-submenu">
                <div
                  className={`submenu-toggle ${isSubmenuOpen(item.label) ? 'open' : ''} ${isSubmenuItemActive(item.submenu) ? 'active' : ''}`}
                  onClick={() => handleSubmenuClick(item.label)}
                  style={{ cursor: 'pointer' }}
                >
                  <span className="menu-icon">{item.icon}</span>
                  <span className="menu-label">{item.label}</span>
                  <span className={`submenu-arrow ${isSubmenuOpen(item.label) ? 'open' : ''}`}>
                    ▼
                  </span>
                </div>
                <ul 
                  className={`sidebar-submenu ${isSubmenuOpen(item.label) ? 'open' : ''}`}
                  style={{ 
                    display: isSubmenuOpen(item.label) ? 'block' : 'none',
                    backgroundColor: 'rgba(0, 0, 0, 0.2)'
                  }}
                >
                  {item.submenu
                    .filter(subitem => canAccessRoute(subitem.roles))
                    .map((subitem) => (
                      <li key={subitem.path}>
                        <NavLink
                          to={subitem.path}
                          className={({ isActive }) => `submenu-link ${isActive ? 'active' : ''}`}
                          onClick={handleLinkClick}
                          end
                        >
                          <span className="submenu-icon">{subitem.icon}</span>
                          <span className="submenu-label">{subitem.label}</span>
                        </NavLink>
                      </li>
                    ))
                  }
                </ul>
              </div>
            ) : (
              <NavLink
                to={item.path}
                className={({ isActive }) => `menu-link ${isActive ? 'active' : ''}`}
                onClick={handleLinkClick}
                end
              >
                <span className="menu-icon">{item.icon}</span>
                <span className="menu-label">{item.label}</span>
              </NavLink>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;