# Job Portal Authentication & Dashboard (MERN)

A full-stack Job Portal web application built using the MERN Stack.

The application provides two user roles:

* **Applicants** can register, log in, browse jobs, apply for jobs, and track their applications.
* **Recruiters** can register, log in, post jobs, manage job listings, and review applications.

This project is being developed as an internship-ready MERN stack project with REST APIs, JWT authentication, role-based access, and a responsive React frontend.

---

# Tech Stack

## Frontend

* React (Vite)
* React Router DOM
* Axios
* Tailwind CSS

## Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose

## Authentication

* JSON Web Token (JWT)
* bcryptjs

## Development Tools

* Git & GitHub
* VS Code
* Postman
* Nodemon

---

# Project Structure

```
Job-Portal/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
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
└── .env.example
```

---

# User Roles

## Applicant

* Register
* Login
* Browse Jobs
* Apply for Jobs
* View Applied Jobs
* Dashboard

## Recruiter

* Register
* Login
* Create Job
* Update Job
* Delete Job
* View Applications
* Update Application Status
* Dashboard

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

## Jobs

```
title
company
description
salary
location
postedBy
```

## Applications

```
applicant
job
status
appliedAt
```

---

# Features

## Authentication

* User Registration
* User Login
* JWT Authentication
* Password Hashing
* Protected Routes
* Logout
* Role-based Dashboard

## Recruiter

* Create Job
* View All Jobs
* Update Job
* Delete Job
* View Applications
* Update Application Status

## Applicant

* Register & Login
* Dashboard
* Apply for Jobs
* Track Applications

---

# Project Progress

## Phase 1 – Project Setup

* [x] Git Repository
* [x] React (Vite) Setup
* [x] Express Server Setup
* [x] Install Dependencies
* [x] Project Structure
* [x] Environment Configuration

---

## Phase 2 – Backend Setup

* [x] Express Server
* [x] MongoDB Connection
* [x] Environment Variables
* [x] API Testing

---

## Phase 3 – Authentication Backend

* [x] User Model
* [x] Register API
* [x] Login API
* [x] Password Hashing
* [x] JWT Authentication
* [x] Role-based Authentication

---

## Phase 4 – Job Management Backend

* [x] Job Model
* [x] Create Job
* [x] Get All Jobs
* [x] Update Job
* [x] Delete Job

---

## Phase 5 – Application Management Backend

* [x] Apply for Job
* [x] View Applications
* [x] Update Application Status

---

## Phase 6 – Frontend Authentication

* [x] React Router
* [x] Register Page
* [x] Login Page
* [x] Axios API Integration
* [x] Authentication Context
* [x] JWT Storage
* [x] Protected Routes
* [x] Logout
* [x] Dashboard

---

## Phase 7 – Applicant Dashboard

* [x] Browse Jobs
* [x] Apply from Frontend
* [x] My Applications
* [x] Profile Page

---

## Phase 8 – Recruiter Dashboard

* [ ] Recruiter Dashboard UI
* [ ] Post Job
* [ ] Manage Jobs
* [ ] View Applications
* [ ] Update Status

---

## Phase 9 – UI Enhancement

* [ ] Responsive Design
* [ ] Loading States
* [ ] Notifications
* [ ] Better Dashboard Layout

---

## Phase 10 – Deployment

* [ ] Deploy Backend
* [ ] Deploy Frontend
* [ ] Final Testing
* [ ] Project Documentation

---

# API Modules

### Authentication

* Register User
* Login User

### Jobs

* Create Job
* Get All Jobs
* Update Job
* Delete Job

### Applications

* Apply for Job
* View Applications
* Update Application Status

---

# Project Status

The project currently includes a fully functional backend API and a frontend authentication system. Development is now focused on implementing the complete recruiter and applicant user interface.
