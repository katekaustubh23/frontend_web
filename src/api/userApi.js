import axiosInstance from '../utils/axiosConfig';

const mockUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'ROLE_ADMIN', status: 'active', password: 'password' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'ROLE_STAFF', status: 'active', password: 'password' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'ROLE_USER', status: 'active', password: 'password' },
        { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'ROLE_USER', status: 'active', password: 'password' },
        { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'ROLE_ADMIN', status: 'inactive', password: 'password' },
        { id: 6, name: 'David Lee', email: 'david@example.com', role: 'ROLE_STAFF', status: 'active', password: 'password' },
        { id: 7, name: 'Emma Davis', email: 'emma@example.com', role: 'ROLE_USER', status: 'active', password: 'password' },
        { id: 8, name: 'Frank Miller', email: 'frank@example.com', role: 'ROLE_USER', status: 'active', password: 'password' },
        { id: 9, name: 'Grace Wilson', email: 'grace@example.com', role: 'ROLE_ADMIN', status: 'active', password: 'password' },
        { id: 10, name: 'Henry Moore', email: 'henry@example.com', role: 'ROLE_USER', status: 'active', password: 'password' },
      ];

export default mockUsers;

export const fetchUsers = async ({ page, limit, role }) => {
  // Mock API call - replace with actual API endpoint
  // const params = new URLSearchParams({ page, limit, ...(role && { role }) });
  // return axiosInstance.get(`/users?${params}`);
  
  // Mock response for demonstration
  return new Promise((resolve) => {
    setTimeout(() => {
      

      let filteredUsers = mockUsers;
      
      if (role) {
        filteredUsers = mockUsers.filter(user => user.role === role);
      }

      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginatedUsers = filteredUsers.slice(startIndex, endIndex);

      resolve({
        data: {
          users: paginatedUsers,
          totalUsers: filteredUsers.length,
          currentPage: page,
          totalPages: Math.ceil(filteredUsers.length / limit),
        },
      });
    }, 1000);
  });
};