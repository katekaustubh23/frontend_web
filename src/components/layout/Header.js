import React from 'react';
import { Navbar, Container, Dropdown, Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../../redux/slices/authslice';

const Header = ({ toggleSidebar }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // return (
  //   <Navbar bg="white" className="top-header">
  //     <Container fluid>
  //       <div className="d-flex align-items-center">
  //         <Button
  //           variant="link"
  //           className="text-dark me-3"
  //           onClick={toggleSidebar}
  //         >
  //           <i className="bi bi-list" style={{ fontSize: '24px',fontStyle:'normal'}}>☰</i>
  //         </Button>
  //         <Navbar.Brand>Admin Panel</Navbar.Brand>
  //       </div>
  //       <div className="d-flex align-items-center">
  //         <Dropdown align="end">
  //           <Dropdown.Toggle variant="link" className="text-dark text-decoration-none">
  //             <span className="me-2">{user?.name || 'User'}</span>
  //             <i className="bi bi-person-circle" style={{ fontSize: '24px', fontStyle:'normal'}}>👤</i>
  //           </Dropdown.Toggle>
  //           <Dropdown.Menu>
  //             <Dropdown.Item disabled>
  //               <strong>{user?.email}</strong>
  //             </Dropdown.Item>
  //             <Dropdown.Item disabled>
  //               Role: {user?.role}
  //             </Dropdown.Item>
  //             <Dropdown.Divider />
  //             <Dropdown.Item onClick={handleLogout}>
  //               Logout
  //             </Dropdown.Item>
  //           </Dropdown.Menu>
  //         </Dropdown>
  //       </div>
  //     </Container>
  //   </Navbar>
  // );
  return (
    <div className="top-header">
      <div className="d-flex align-items-center">
        <Button
          variant="link"
          className="text-dark me-2 me-lg-3 p-2"
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </Button>
        <Navbar.Brand className="mb-0 d-none d-md-block">Admin Panel</Navbar.Brand>
        <Navbar.Brand className="mb-0 d-md-none" style={{ fontSize: '1rem' }}>Admin</Navbar.Brand>
      </div>
      <div className="d-flex align-items-center">
        <Dropdown align="end">
          <Dropdown.Toggle variant="link" className="text-dark text-decoration-none d-flex align-items-center p-2">
            <span className="me-2 d-none d-sm-inline">{user?.name || 'User'}</span>
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '14px'
              }}
            >
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item disabled>
              <div className="fw-bold">{user?.name}</div>
              <small className="text-muted">{user?.email}</small>
            </Dropdown.Item>
            <Dropdown.Item disabled>
              <small className="text-muted">Role: {user?.role}</small>
            </Dropdown.Item>
            <Dropdown.Divider />
            <Dropdown.Item onClick={handleLogout}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="me-2"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" y1="12" x2="9" y2="12"></line>
              </svg>
              Logout
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </div>
  );
};

export default Header;