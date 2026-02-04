import axiosInstance from '../utils/axiosConfig';
import mockUsers, { fetchUsers } from './userApi';

export const loginUser = async (credentials) => {
  // Mock API call - replace with actual API endpoint
  // return axiosInstance.post('/auth/login', credentials);
  
  // Mock response for demonstration
  return new Promise(async (resolve, reject) => {

    const res = mockUsers.find(user => user.email === credentials.email);
    setTimeout(() => {
      if (credentials.email === 'admin@example.com' && credentials.password === 'password') {
        resolve({
          data: {
            token: 'mock-jwt-token-' + Date.now(),
            user: {
              id: 1,
              name: 'Admin User 01',
              email: credentials.email,
              role: 'admin',
            },
          },
        });
      } else if (res != null 
        && credentials.email === res.email 
        && credentials.password === 'password') {
        resolve({
          data: {
            token: 'mock-jwt-token-' + Date.now(),
            user: {
              id: 2,
              name: 'Staff User 01',
              email: credentials.email,
              role: res.role,
            },
          },
        });
      }else {
        reject({
          response: {
            data: {
              message: 'Invalid credentials',
            },
          },
        });
      }
    }, 1000);
  });
};

export const signupUser = async (userData) => {
  // Mock API call - replace with actual API endpoint
  // return axiosInstance.post('/auth/signup', userData);
  
  // Mock response for demonstration
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          token: 'mock-jwt-token-' + Date.now(),
          user: {
            id: Date.now(),
            name: userData.name,
            email: userData.email,
            role: userData.role,
          },
        },
      });
    }, 1000);
  });
};