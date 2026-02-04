# Admin Panel - Secure React Admin Dashboard (JWT + Cookies)

A modern and secure admin panel built using **React**, **Redux Toolkit**, **React Bootstrap**, and **React Hook Form**.  
This application implements **JWT-based authentication with Cookie support** for improved security, along with **role-based protected routes**, **user management (user list + add/update features)**, and a responsive **dashboard** UI.

It also includes fully reusable React components, clean state management, form validation, and scalable frontend architecture for real-world admin applications.

## Features

### Authentication
- **Login Page**: JWT-based authentication with API integration
- **Signup Page**: User registration with role selection
- Protected routes for authenticated users
- Public routes for unauthenticated users

### Admin Panel
- **Dashboard**: 
  - User report statistics
  - Student report statistics
  - Latest student enrollment graph using Chart.js
  - Responsive card-based layout

- **Users Management**:
  - Table view with pagination
  - Filter by role (Admin, Institute Staff, Student)
  - Responsive design
  - Badge-based status indicators

### Layout
- **Responsive Header**: Mobile-friendly navigation with user dropdown
- **Sidebar Navigation**: Collapsible sidebar with smooth transitions
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

### Public Pages
- **Home Page**: 
  - Hero section with call-to-action
  - Features showcase
  - Student enrollment form
  - Fully responsive landing page

## Technology Stack

- **React 18.2.0**: UI library
- **Redux Toolkit**: State management
- **React Router v6**: Routing
- **React Bootstrap**: UI components
- **Bootstrap 5.3.0**: CSS framework
- **React Hook Form**: Form validation
- **React Select**: Enhanced select dropdowns
- **Chart.js & React-Chartjs-2**: Data visualization
- **Axios**: HTTP client

## Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd admin-panel
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables** (Optional)
Create a `.env` file in the root directory:
```
REACT_APP_API_URL=https://api.example.com/api
```

4. **Start the development server**
```bash
npm start
```

The application will open at `http://localhost:3000`

## Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (one-way operation)

## Project Structure

```
admin-panel/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   ├── authApi.js          # Authentication API calls
│   │   ├── userApi.js          # User management API calls
│   │   └── dashboardApi.js     # Dashboard data API calls
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Header.jsx      # Top navigation header
│   │   │   ├── Sidebar.jsx     # Side navigation menu
│   │   │   └── Layout.jsx      # Main layout wrapper
│   │   ├── ProtectedRoute.jsx  # Route guard for authenticated users
│   │   └── PublicRoute.jsx     # Route guard for public pages
│   ├── pages/
│   │   ├── Auth/
│   │   │   ├── Login.jsx       # Login page
│   │   │   └── Signup.jsx      # Signup page
│   │   ├── Dashboard/
│   │   │   └── Dashboard.jsx   # Admin dashboard
│   │   ├── Users/
│   │   │   └── Users.jsx       # User management page
│   │   └── Public/
│   │       └── Home.jsx        # Public home/enrollment page
│   ├── redux/
│   │   ├── store.js            # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js    # Authentication state
│   │       ├── userSlice.js    # User management state
│   │       └── dashboardSlice.js # Dashboard state
│   ├── utils/
│   │   └── axiosConfig.js      # Axios instance configuration
│   ├── App.js                  # Main app component with routing
│   ├── App.css                 # Global styles
│   └── index.js                # Application entry point
├── package.json
└── README.md
```

## Routes

### Public Routes
- `/` - Home page (public enrollment form)
- `/login` - Login page
- `/signup` - Signup page

### Protected Routes (Admin Panel)
- `/admin/dashboard` - Admin dashboard
- `/admin/users` - User management

## Authentication

### Default Login Credentials (Mock)
- Email: `admin@example.com`
- Password: `password`

**Note**: The current implementation uses mock API calls. Replace the mock functions in the `api/` folder with actual API endpoints.

## API Integration

The application is structured to easily integrate with backend APIs:

1. **Update `src/utils/axiosConfig.js`**:
   - Set the `baseURL` to your API endpoint
   - Configure request/response interceptors as needed

2. **Replace mock API calls** in:
   - `src/api/authApi.js`
   - `src/api/userApi.js`
   - `src/api/dashboardApi.js`

3. **Example API integration**:
```javascript
// In authApi.js
export const loginUser = async (credentials) => {
  return axiosInstance.post('/auth/login', credentials);
};
```

## Redux State Management

### Auth Slice
- Manages user authentication state
- Handles login/signup actions
- Stores JWT token in localStorage

### User Slice
- Manages user list and pagination
- Handles role-based filtering
- Fetches user data from API

### Dashboard Slice
- Manages dashboard statistics
- Handles user and student reports
- Provides chart data for visualizations

## Responsive Design

The application is fully responsive across all devices:
- **Desktop**: Full sidebar and expanded layout
- **Tablet**: Collapsible sidebar
- **Mobile**: Hidden sidebar with toggle button

## Customization

### Changing Colors
Update the gradient colors in `src/App.css`:
```css
.btn-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Adding New Routes
1. Create a new page component in `src/pages/`
2. Add the route in `src/App.js`
3. Add navigation link in `src/components/Layout/Sidebar.jsx`

### Adding New API Endpoints
1. Create API function in appropriate file in `src/api/`
2. Create Redux slice if needed in `src/redux/slices/`
3. Add slice to store in `src/redux/store.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions, please create an issue in the repository or contact the development team.

## Future Enhancements

- Real-time notifications
- Advanced filtering and search
- Export functionality (CSV, PDF)
- User profile management
- Settings and preferences
- Dark mode support
- Email notifications
- Two-factor authentication
