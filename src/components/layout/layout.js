import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Layout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // useEffect(() => {
  //   const handleResize = () => {
  //     if (window.innerWidth <= 768) {
  //       setIsSidebarCollapsed(true);
  //     } else {
  //       setIsSidebarCollapsed(false);
  //     }
  //   };

  //   handleResize();
  //   window.addEventListener('resize', handleResize);
  //   return () => window.removeEventListener('resize', handleResize);
  // }, []);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 992;
      setIsMobile(mobile);
      // On mobile, sidebar starts collapsed
      if (mobile) {
        setIsSidebarCollapsed(true);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  // const closeSidebar = () => {
  //   if (window.innerWidth <= 768) {
  //     setIsSidebarCollapsed(true);
  //   }
  // };

  const closeSidebar = () => {
    // Only auto-close on mobile
    if (isMobile) {
      setIsSidebarCollapsed(true);
    }
  };

  return (
    <div className="admin-layout">
      {/* Sidebar Overlay for Mobile */}
       {isMobile && (
        <div
          className={`sidebar-overlay ${!isSidebarCollapsed ? 'show' : ''}`}
          onClick={closeSidebar}
        />
      )}
      <Sidebar isCollapsed={isSidebarCollapsed} 
        isMobile={isMobile} 
        closeSidebar={closeSidebar} />

      {/* <div className={`main-content ${isSidebarCollapsed ? 'expanded' : ''}`}> */}
      <div className={`main-content ${(isSidebarCollapsed && !isMobile) ? 'expanded'  : ''}`}>
        <Header toggleSidebar={toggleSidebar} />
        <div className="content-area">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Layout;