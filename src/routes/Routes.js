import React from 'react';
import { Routes, Route, useRoutes } from 'react-router-dom';

import Login from '../pages/Auth/Login';
import Signup from '../pages/Auth/Signup';
import Dashboard from '../pages/Dashboard/Dashboard';
import Users from '../pages/Users/Users';
import Home from '../pages/Public/Home';
import ProtectedRoute from '../components/ProtectedRoute';
import PublicRoute from '../components/PublicRoute';
import Layout from '../components/layout/layout';
import UserRoutes from './UserRoutes';

const AppRoutes = () => {
    const route = useRoutes([
        {
            path: '/',
            element: <Home />,   
        },
        {
            path: '/login',
            element: <PublicRoute><Login /></PublicRoute>,
        },
        {
            path: '/signup',
            element: <PublicRoute><Signup /></PublicRoute>,
        },
        {
            path: '/admin',
            element: <ProtectedRoute><Layout /></ProtectedRoute>,
            children: [
                {
                    path: 'dashboard',
                    element: <Dashboard />,
                },
                {
                    path: 'users',
                    element: <Users />,
                },
                {
                    path: 'users',
                    children: UserRoutes,
                }
            ]
        }   
    ]);
    return route;
};

// const AppRoutes = () => {
//     return (
//     <Routes>
//       {/* Public Routes */}
//       <Route path="/" element={<Home />} />
      
//       {/* Auth Routes */}
//       <Route
//         path="/login"
//         element={
//           <PublicRoute>
//             <Login />
//           </PublicRoute>
//         }
//       />
//       <Route
//         path="/signup"
//         element={
//           <PublicRoute>
//             <Signup />
//           </PublicRoute>
//         }
//       />

//       {/* Protected Admin Routes */}
//       <Route
//         path="/admin"
//         element={
//           <ProtectedRoute>
//             <Layout />
//           </ProtectedRoute>
//         }
//       >
//         <Route path="dashboard" element={<Dashboard />} />
//         <Route path="users" element={<Users />} />
//          {/* Users Sub Routes -> /admin/users/... */}
//           {/* <Route path="users"> */}
            
//         {/* </Route> */}
//       </Route>
//       {/* <UserRoutes /> */}
//     </Routes>
//   );
// };

export default AppRoutes;