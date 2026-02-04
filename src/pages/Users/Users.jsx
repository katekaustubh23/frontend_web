import React, { useEffect, useState } from 'react';
import { Container, Table, Spinner, Badge, Pagination, Form, Row, Col } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Select from 'react-select';
import { getUsers } from '../../redux/slices/userSlice';

const Users = () => {
  const dispatch = useDispatch();
  const { users, totalUsers, currentPage, totalPages, loading } = useSelector(
    (state) => state.users
  );

  const [selectedRole, setSelectedRole] = useState(null);
  const [page, setPage] = useState(1);

  const roleOptions = [
    { value: '', label: 'All Users' },
    { value: 'admin', label: 'Admin' },
    { value: 'institute_staff', label: 'Institute Staff' },
    { value: 'student', label: 'Student' },
  ];

  useEffect(() => {
    dispatch(getUsers({ page, limit: 10, role: selectedRole?.value || '' }));
  }, [dispatch, page, selectedRole]);

  const handleRoleChange = (option) => {
    setSelectedRole(option);
    setPage(1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const getRoleBadge = (role) => {
    const badges = {
      admin: 'danger',
      institute_staff: 'warning',
      student: 'info',
    };
    return badges[role] || 'secondary';
  };

  const getStatusBadge = (status) => {
    return status === 'active' ? 'success' : 'secondary';
  };

  const renderPagination = () => {
    const items = [];
    const maxPages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxPages / 2));
    let endPage = Math.min(totalPages, startPage + maxPages - 1);

    if (endPage - startPage < maxPages - 1) {
      startPage = Math.max(1, endPage - maxPages + 1);
    }

    if (startPage > 1) {
      items.push(
        <Pagination.First key="first" onClick={() => handlePageChange(1)} />
      );
      items.push(
        <Pagination.Prev key="prev" onClick={() => handlePageChange(currentPage - 1)} />
      );
    }

    for (let number = startPage; number <= endPage; number++) {
      items.push(
        <Pagination.Item
          key={number}
          active={number === currentPage}
          onClick={() => handlePageChange(number)}
        >
          {number}
        </Pagination.Item>
      );
    }

    if (endPage < totalPages) {
      items.push(
        <Pagination.Next key="next" onClick={() => handlePageChange(currentPage + 1)} />
      );
      items.push(
        <Pagination.Last key="last" onClick={() => handlePageChange(totalPages)} />
      );
    }

    return items;
  };

  return (
    <Container fluid>
      <h2 className="mb-4">Users Management</h2>

      <div className="table-wrapper">
        <Row className="mb-3">
          <Col md={4}>
            <Form.Group>
              <Form.Label>Filter by Role</Form.Label>
              <Select
                options={roleOptions}
                value={selectedRole || roleOptions[0]}
                onChange={handleRoleChange}
                placeholder="Select role"
              />
            </Form.Group>
          </Col>
          <Col md={8} className="d-flex align-items-end justify-content-end">
            <div className="text-muted">
              Showing {users.length} of {totalUsers} users
            </div>
          </Col>
        </Row>

        {loading ? (
          <div className="spinner-wrapper">
            <Spinner animation="border" variant="primary" />
          </div>
        ) : (
          <>
            <div className="table-responsive">
              <Table striped hover>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length > 0 ? (
                    users.map((user, index) => (
                      <tr key={user.id}>
                        <td>{(currentPage - 1) * 10 + index + 1}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>
                          <Badge bg={getRoleBadge(user.role)}>
                            {user.role.replace('_', ' ').toUpperCase()}
                          </Badge>
                        </td>
                        <td>
                          <Badge bg={getStatusBadge(user.status)}>
                            {user.status.toUpperCase()}
                          </Badge>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No users found
                      </td>
                    </tr>
                  )}
                </tbody>
              </Table>
            </div>

            {totalPages > 1 && (
              <div className="d-flex justify-content-center">
                <Pagination>{renderPagination()}</Pagination>
              </div>
            )}
          </>
        )}
      </div>
    </Container>
  );
};

export default Users;