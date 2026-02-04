import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authslice';
import userReducer from './slices/userSlice';
import dashboardReducer from './slices/dashboardSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    dashboard: dashboardReducer,
  },
});

export default store;