import axiosInstance from '../utils/axiosConfig';

export const fetchDashboardData = async () => {
  // Mock API call - replace with actual API endpoint
  // return axiosInstance.get('/dashboard');
  
  // Mock response for demonstration
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        data: {
          userReport: {
            totalUsers: 156,
            activeUsers: 142,
            admins: 12,
            staff: 28,
            students: 116,
          },
          studentReport: {
            totalStudents: 116,
            newThisMonth: 23,
            activeStudents: 98,
          },
          latestStudents: [
            { month: 'Jan', count: 15 },
            { month: 'Feb', count: 22 },
            { month: 'Mar', count: 18 },
            { month: 'Apr', count: 25 },
            { month: 'May', count: 20 },
            { month: 'Jun', count: 23 },
          ],
        },
      });
    }, 1000);
  });
};