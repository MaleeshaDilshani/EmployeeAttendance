
# 📌 Employee Attendance Management System

A full-stack ASP.NET Core MVC web application for managing employees and tracking monthly attendance with a modern UI, calendar-based marking system, and reporting features.

---

## 🧑‍💻 Project Overview

This system is designed as a **mini project / internship project** to demonstrate real-world web application development using ASP.NET Core MVC. It includes employee management, attendance tracking, monthly summaries, and reporting features.

The project follows proper MVC architecture, clean folder structure, and integrates frontend and backend technologies effectively.

---

## 🚀 Features

### Core Features

* 👤 Employee Management (Add / Edit / View Employees)
* 📅 Attendance Calendar View
* ✅ Mark Present / Absent
* 🗓 Monthly Attendance View
* 📊 Monthly Attendance Summary
* 🔍 Filter by Month & Year
* 📄 Report Generation
* 🖨 Print Reports
* 📱 Responsive UI (Bootstrap 5)

### Advanced Features

* ⚡ AJAX-based data loading
* 🔄 Dynamic calendar rendering
* 📈 Attendance analytics
* 🧠 Smart UI interactions
* 🗂 Clean MVC architecture

---

## 🛠 Technology Stack

| Layer        | Technology                       |
| ------------ | -------------------------------- |
| Backend      | ASP.NET Core MVC                 |
| Language     | C#                               |
| ORM          | Entity Framework Core            |
| Database     | SQL Server                       |
| Frontend     | HTML, CSS, Bootstrap 5           |
| Scripting    | JavaScript (Vanilla + Fetch API) |
| Architecture | MVC Pattern                      |

---

## 📂 Project Structure

```
EmployeeAttendance
│
├── Controllers
│   ├── HomeController.cs
│   ├── EmployeeController.cs
│   ├── AttendanceController.cs
│   └── ReportsController.cs
│
├── Models
│   ├── Employee.cs
│   ├── Attendance.cs
│   └── AppDbContext.cs
│
├── Views
│   ├── Employee
│   ├── Attendance
│   ├── Reports
│   └── Shared
│
├── wwwroot
│   ├── css
│   └── js
│
└── Program.cs
```

---

## 📑 System Pages

1. 🏠 Home Page
2. 👥 Employee List Page
3. ➕ Add / Edit Employee Page
4. 📅 Attendance Calendar Page
5. 📊 Monthly Summary Page
6. 📄 Monthly Reports Page

---

## 📊 Attendance Workflow

1. Select Employee
2. Select Month
3. Calendar loads automatically
4. Click on date to mark Present / Absent
5. Data is saved to database
6. Monthly summary auto-updates
7. Reports generated dynamically

---

## 🖨 Reporting Features

* Monthly Attendance Summary
* Per-Employee Monthly Report
* Printable Reports
* Full Monthly Report Print

---

## 📈 Learning Outcomes

This project demonstrates:

* MVC architecture understanding
* EF Core integration
* Database design
* CRUD operations
* JavaScript + Backend integration
* AJAX handling
* UI/UX design
* Responsive design
* Real-world system flow
* Professional project structure

---

## 🎯 Project Purpose

This project was developed as part of an **Internship Self-Study Training Plan** to gain practical experience in:

* ASP.NET Core MVC
* Web application development
* Full-stack development
* Real-world project architecture

---

## ⚙ Setup Instructions

### Requirements

* Visual Studio 2022+
* .NET SDK
* SQL Server
* SQL Server Management Studio

### Steps

1. Clone repository

```bash
git clone <your-repo-url>
```

2. Open project in Visual Studio

3. Update `appsettings.json`

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER;Database=EmployeeAttendanceDB;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

4. Run migrations

```bash
Update-Database
```

5. Run project

```bash
F5
```

---

## 📌 Future Improvements

* User Authentication (Login System)
* Role Management (Admin/User)
* Dashboard with charts
* PDF Export
* Excel Export
* Audit Logs
* Notification System
* Cloud Deployment

---

## 👨‍🎓 Developer

**Name:** Maleesha Dilshani
**Project Type:** Internship Mini Project
**Framework:** ASP.NET Core MVC
**Domain:** Employee Attendance Management System

---

## ⭐ Project Status

🟢 Active Development
🟢 Functional System
🟢 Internship-Level Project
🟢 Production-Style Architecture

---

## 📜 License

This project is for educational and internship training purposes.

---

## 🙌 Acknowledgements

* Microsoft Learn
* ASP.NET Core Documentation
* Bootstrap Documentation
* JavaScript MDN

---

> "Learning by building real systems is the fastest way to become a real developer." 🚀
