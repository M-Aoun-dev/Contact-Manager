Contact Manager (MERN Stack Application)

Project Overview
A full-stack Contact Management System built using the MERN Stack (MongoDB, Express.js, React.js, Node.js).
Designed to efficiently manage user contacts with a clean, simple, and responsive interface.
Implements core CRUD operations (Create, Read, Delete) for managing contact information.
Provides smooth communication between frontend and backend using RESTful APIs.
Focused on performance, simplicity, and user experience.
---

Key Features
  Add new contacts with name, email, and phone number
  View all saved contacts dynamically
  Delete contacts easily with one click
---

Frontend
  Built using React.js functional components
  Uses React Hooks (useState, useEffect) for state management
  Axios for API calls to backend
  Clean UI with:
  Centered contact input form
  Card-based layout for displaying contacts
  Fully responsive design using CSS
---

Backend
  Built using Node.js and Express.js
  RESTful API architecture for handling requests
  API operations include:
  Create contact
  Retrieve all contacts
  Delete contact
---

Database
  Uses MongoDB as the database
  Stores contact data including:
    Name
    Email
    Phone number
  Ensures persistent and scalable storage
---

Project Structure
contact-manager/
│
├── backend/
│   ├── models/
          ├── Contact.js
│   ├── controllers/   
          ├── contactController.js
│   ├── routes/    
          ├── contactRoutes.js
│   └── server.js        
│
└── frontend/
    ├── src/
    │   ├── App.js       
    │   ├── api.js       
    │   └── App.css      
    ├── public/         
    └── package.json     
