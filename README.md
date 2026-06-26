# Job Portal Authentication & Dashboard (MERN)

A full-stack Job Portal web application built using the MERN Stack.

The project allows Applicants to search and apply for jobs while Recruiters can post jobs and manage applications.

---

## Tech Stack

### Frontend
- React (Vite)
- React Router DOM
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Authentication
- JWT
- bcryptjs

### Development Tools
- Nodemon
- Git
- VS Code

---

# Project Structure

```
Job-Portal
│
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/                 # Express Backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── .gitignore
├── README.md
└── .git
```

---

# User Roles

## Applicant

- Register
- Login
- View Jobs
- Apply for Jobs
- View Applied Jobs
- Update Profile

---

## Recruiter

- Register
- Login
- Create Job
- Edit Job
- Delete Job
- View Applicants
- Update Application Status

---

# Database Collections

## Users

```
name
email
password
role
phone
skills
resume
company
location
```

---

## Jobs

```
title
company
description
salary
location
postedBy
```

---

## Applications

```
applicant
job
status
appliedAt
```

---

# Features

### Authentication

- Register
- Login
- JWT Authentication
- Password Hashing
- Protected Routes

### Applicant

- Dashboard
- Browse Jobs
- Apply
- Profile

### Recruiter

- Dashboard
- Post Job
- Manage Jobs
- View Applicants

---

# Progress Tracker

## Phase 1 : Project Setup

- [x] Create Git Repository
- [x] Create React (Vite) App
- [x] Create Express Server
- [x] Install Backend Dependencies
- [x] Install Frontend Dependencies
- [x] Create Backend Folder Structure
- [x] Configure package.json

---

## Phase 2 : Backend Setup

- [x] Create Express Server
- [x] Connect MongoDB
- [x] Environment Variables
- [x] Test Backend

---

## Phase 3 : Authentication

- [x] User Model
- [x] Register API
- [x] Login API
- [x] JWT
- [x] Password Hashing
- [x] Role-based Authentication

---

## Phase 4 : Job Module

- [x] Job Model
- [x] Create Job
- [x] Get Jobs
- [x] Update Job
- [x] Delete Job

---

## Phase 5 : Application Module

- [x] Apply Job
- [x] View Applications
- [x] Update Status

---

## Phase 6 : Frontend

- [ ] React Router
- [ ] Navbar
- [ ] Home Page
- [ ] Login
- [ ] Register

---

## Phase 7 : Applicant Dashboard

- [ ] Dashboard
- [ ] Profile
- [ ] Jobs Page
- [ ] My Applications

---

## Phase 8 : Recruiter Dashboard

- [ ] Dashboard
- [ ] Post Job
- [ ] Manage Jobs
- [ ] Applicants

---

## Phase 9 : Deployment

- [ ] Backend Deployment
- [ ] Frontend Deployment
- [ ] Final Testing

---