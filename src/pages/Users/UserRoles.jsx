import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Badge, Button, Modal, Form } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import './UserRole.css';

const UserRoles = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const [roles, setRoles] = useState([
    {
      id: 1,
      name: 'Admin',
      slug: 'admin',
      description: 'Full system access with all permissions',
      permissions: ['create', 'read', 'update', 'delete', 'manage_users', 'manage_roles'],
      userCount: 12,
      status: 'active',
    },
    {
      id: 2,
      name: 'Institute Staff',
      slug: 'institute_staff',
      description: 'Staff members who can manage students and courses',
      permissions: ['create', 'read', 'update', 'manage_students'],
      userCount: 28,
      status: 'active',
    },
    {
      id: 3,
      name: 'Student',
      slug: 'student',
      description: 'Students with limited access to view content',
      permissions: ['read'],
      userCount: 116,
      status: 'active',
    },
  ]);

  const handleAddRole = () => {
    setEditingRole(null);
    reset({
      name: '',
      slug: '',
      description: '',
    });
    setShowModal(true);
  };

  const handleEditRole = (role) => {
    setEditingRole(role);
    reset({
      name: role.name,
      slug: role.slug,
      description: role.description,
    });
    setShowModal(true);
  };

  const onSubmit = (data) => {
    if (editingRole) {
      // Update existing role
      setRoles(roles.map(role =>
        role.id === editingRole.id
          ? { ...role, name: data.name, slug: data.slug, description: data.description }
          : role
      ));
    } else {
      // Add new role
      const newRole = {
        id: roles.length + 1,
        name: data.name,
        slug: data.slug,
        description: data.description,
        permissions: ['read'],
        userCount: 0,
        status: 'active',
      };
      setRoles([...roles, newRole]);
    }
    setShowModal(false);
    reset();
  };

  const handleDeleteRole = (roleId) => {
    if (window.confirm('Are you sure you want to delete this role?')) {
      setRoles(roles.filter(role => role.id !== roleId));
    }
  };

  const getPermissionBadge = (permission) => {
    const badges = {
      create: 'success',
      read: 'info',
      update: 'warning',
      delete: 'danger',
      manage_users: 'primary',
      manage_roles: 'dark',
      manage_students: 'secondary',
    };
    return badges[permission] || 'secondary';
  };

  return (
    <div className="user-roles-container">
      <Container fluid>
        <div className="user-roles-header">
          <div className="user-roles-header-content">
            <h2>User Roles</h2>
            <p>Manage user roles and permissions</p>
          </div>
          <div className="user-roles-header-actions">
            <Button className="btn-gradient" onClick={handleAddRole}>
              ➕ Add New Role
            </Button>
          </div>
        </div>

        <Row className="user-roles-stats g-3 mb-4">
          <Col xs={12} sm={6} lg={3}>
            <Card className="user-roles-stat-card">
              <span className="user-roles-stat-icon">🔐</span>
              <div className="user-roles-stat-value">{roles.length}</div>
              <div className="user-roles-stat-label">Total Roles</div>
            </Card>
          </Col>
          <Col xs={12} sm={6} lg={3}>
            <Card className="user-roles-stat-card">
              <span className="user-roles-stat-icon">✅</span>
              <div className="user-roles-stat-value">
                {roles.filter(r => r.status === 'active').length}
              </div>
              <div className="user-roles-stat-label">Active Roles</div>
            </Card>
          </Col>
          <Col xs={12} sm={6} lg={3}>
            <Card className="user-roles-stat-card">
              <span className="user-roles-stat-icon">👥</span>
              <div className="user-roles-stat-value">
                {roles.reduce((sum, role) => sum + role.userCount, 0)}
              </div>
              <div className="user-roles-stat-label">Total Users</div>
            </Card>
          </Col>
          <Col xs={12} sm={6} lg={3}>
            <Card className="user-roles-stat-card">
              <span className="user-roles-stat-icon">🔑</span>
              <div className="user-roles-stat-value">7</div>
              <div className="user-roles-stat-label">Permissions</div>
            </Card>
          </Col>
        </Row>

        <Row>
          <Col>
            <Card className="user-roles-table-card">
              <div className="user-roles-table-header">
                <h5>📋 Roles List</h5>
              </div>
              <div className="user-roles-table-body">
                <div className="table-responsive">
                  <Table hover className="user-roles-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Role Name</th>
                        <th>Slug</th>
                        <th>Description</th>
                        <th>Permissions</th>
                        <th>Users</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {roles.length > 0 ? (
                        roles.map((role, index) => (
                          <tr key={role.id}>
                            <td data-label="#">{index + 1}</td>
                            <td data-label="Role Name">
                              <div className="role-name">{role.name}</div>
                            </td>
                            <td data-label="Slug">
                              <span className="role-slug">{role.slug}</span>
                            </td>
                            <td data-label="Description">
                              <div className="role-description">{role.description}</div>
                            </td>
                            <td data-label="Permissions">
                              <div className="role-permissions">
                                {role.permissions.slice(0, 3).map(perm => (
                                  <Badge
                                    key={perm}
                                    bg={getPermissionBadge(perm)}
                                    className="role-permission-badge"
                                  >
                                    {perm}
                                  </Badge>
                                ))}
                                {role.permissions.length > 3 && (
                                  <Badge bg="secondary" className="role-permission-badge">
                                    +{role.permissions.length - 3}
                                  </Badge>
                                )}
                              </div>
                            </td>
                            <td data-label="Users">
                              <span className="role-user-count">{role.userCount}</span>
                            </td>
                            <td data-label="Status">
                              <Badge bg={role.status === 'active' ? 'success' : 'secondary'}>
                                {role.status.toUpperCase()}
                              </Badge>
                            </td>
                            <td data-label="Actions">
                              <div className="role-actions">
                                <Button
                                  size="sm"
                                  variant="outline-primary"
                                  onClick={() => handleEditRole(role)}
                                  title="Edit Role"
                                >
                                  ✏️
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline-danger"
                                  onClick={() => handleDeleteRole(role.id)}
                                  disabled={role.userCount > 0}
                                  title="Delete Role"
                                >
                                  🗑️
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="8">
                            <div className="user-roles-empty">
                              <div className="user-roles-empty-icon">🔐</div>
                              <h5>No Roles Found</h5>
                              <p>Click "Add New Role" to create your first role</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </div>
              </div>
            </Card>
          </Col>
        </Row>

        {/* Add/Edit Role Modal */}
        <Modal 
          show={showModal} 
          onHide={() => setShowModal(false)} 
          size="lg"
          className="user-role-modal"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>
              {editingRole ? '✏️ Edit Role' : '➕ Add New Role'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleSubmit(onSubmit)} id="roleForm">
              <div className="role-form-group">
                <Form.Label className="role-form-label required">Role Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter role name (e.g., Manager, Teacher)"
                  className="role-form-input"
                  {...register('name', {
                    required: 'Role name is required',
                    minLength: {
                      value: 2,
                      message: 'Role name must be at least 2 characters',
                    },
                  })}
                  isInvalid={!!errors.name}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name?.message}
                </Form.Control.Feedback>
              </div>

              <div className="role-form-group">
                <Form.Label className="role-form-label required">Slug</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter slug (e.g., manager, teacher)"
                  className="role-form-input"
                  {...register('slug', {
                    required: 'Slug is required',
                    pattern: {
                      value: /^[a-z_]+$/,
                      message: 'Only lowercase letters and underscores allowed',
                    },
                    minLength: {
                      value: 2,
                      message: 'Slug must be at least 2 characters',
                    },
                  })}
                  isInvalid={!!errors.slug}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.slug?.message}
                </Form.Control.Feedback>
                <Form.Text className="role-form-hint">
                  Used for internal identification (lowercase, underscores only)
                </Form.Text>
              </div>

              <div className="role-form-group">
                <Form.Label className="role-form-label">Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter role description"
                  className="role-form-input"
                  {...register('description', {
                    maxLength: {
                      value: 200,
                      message: 'Description must be less than 200 characters',
                    },
                  })}
                  isInvalid={!!errors.description}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.description?.message}
                </Form.Control.Feedback>
                <Form.Text className="role-form-hint">
                  Brief description of role responsibilities
                </Form.Text>
              </div>
            </Form>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cancel
            </Button>
            <Button type="submit" form="roleForm" className="btn-gradient">
              {editingRole ? 'Update Role' : 'Add Role'}
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </div>
  );
};

export default UserRoles;