CampusBuzz Application
📌 Overview

CampusBuzz is a web-based event management application built using Angular for the frontend and a .NET Web API for the backend. The system allows users to efficiently manage campus events by creating, updating, viewing, and deleting event records through a RESTful API.

The application is designed to simulate a real-world event management system used in academic or campus environments, ensuring smooth communication and event coordination.

🚀 Features
➕ Create new events with relevant details (title, description, date, etc.)
✏️ Update existing events
🗑️ Delete events
📋 View a list of all events
🔄 Real-time data interaction with a RESTful API
📱 Responsive user interface built with Angular
🔗 Integration with .NET Web API backend
🛠️ Tech Stack
Frontend
Angular
TypeScript
HTML5 / CSS3
Backend
ASP.NET Core Web API
Entity Framework Core
RESTful API architecture
Database
SQL Server 
📡 API Integration

The Angular frontend communicates with the backend using HTTP requests:

Method	Endpoint	Description
GET	/api/events	Retrieve all events
GET	/api/events/{id}	Retrieve event by ID
POST	/api/events	Create a new event
PUT	/api/events/{id}	Update an existing event
DELETE	/api/events/{id}	Delete an event

Purpose of the Project

This project demonstrates:

Full-stack development using Angular + .NET
CRUD operations using REST APIs
Component-based UI architecture
API integration and service handling in Angular
Real-world application structure for event management systems