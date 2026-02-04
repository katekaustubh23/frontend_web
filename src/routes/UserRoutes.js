import React from "react";
import AddUser from "../pages/Users/AddUser";
import Users from "../pages/Users/Users";
import UserRoles from "../pages/Users/UserRoles";


const UserRoutes = [
  {
    path: "add_user",
    element: <AddUser />,
  },
  {
    path: 'list',
    element: <Users />,
  },
  {
    path: 'role',
    element: <UserRoles />,
  },
];

export default UserRoutes;