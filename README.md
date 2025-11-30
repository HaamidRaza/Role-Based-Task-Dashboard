# Employee Task Management System
A React-based mini task-management dashboard with Admin and Employee roles. Admins can create and assign tasks, while employees can view task stats, track progress, and manage their own task lists. All data is stored in **localStorage**, making this a simple but effective front-end role-based dashboard system.

##  Table of Contents
- Overview
- Features
- Tech Stack
- Project Structure
- User Roles
- Authentication Flow
- LocalStorage Data Model
- Installation
- Usage Guide
- Future Improvements
- License

##  Overview
This project implements a simple role-based login system and dashboard UI for employees and administrators.

##  Features
###  Authentication
- Login with email & password
- Admin login
- Employee login
- Session saved in localStorage

###  Admin Dashboard
- Create tasks
- View all tasks

###  Employee Dashboard
- View personal info
- Task stats
- Task list by status

##  Tech Stack
- React
- Context API
- Tailwind CSS
- LocalStorage

##  Project Structure
```
src/
├── App.jsx
├── context/
│   └── AuthProvider.jsx
├── utils/
│   └── localStorage.jsx
├── components/
│   ├── Auth/Login.jsx
│   ├── Dashboard/
│   │   ├── AdminDashboard.jsx
│   │   └── EmployeeDashboard.jsx
│   └── others/
|       ├── TaskListNumbers.jsx
│       ├── Header.jsx
│       ├── CreateTask.jsx
│       └── AllTask.jsx
│   └── TaskList/
|       ├── AcceptTask.jsx
|       ├── Failed.jsx
|       ├── NewTask.jsx
|       ├── CompleteTask.jsx
│       └── TaskList.jsx
```

##  User Roles
### Admin
Email: admin@me.com  
Password: 123

### Employees
Stored in localStorage.jsx

##  Authentication Flow
- Auto-login using stored session
- Check admin credentials
- Otherwise validate employee credentials

## LocalStorage Data Model
Employees + Admin objects stored for persistence.

##  Installation
```
npm install
npm run dev
```

##  Usage Guide
- Login as admin or employee
- Access role-based dashboards

##  Future Improvements
- Backend integration
- CRUD for tasks
- Role-based routes
- More UI features

##  License
MIT
