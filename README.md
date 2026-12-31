Banking Management System
A Full Stack Banking Management System developed using React.js, Java Spring Boot, Hibernate, and MySQL.

Project Overview
The Banking Management System is a web-based application that allows users to manage their banking activities such as creating accounts, checking balances, depositing money, withdrawing money, transferring funds, and viewing transaction history.

Technologies Used

Frontend

- React.js
- JavaScript
- HTML
- CSS
- Axios
- React Router

Backend

- Java
- Spring Boot
- Hibernate
- Spring Data JPA
- Maven

Database

- MySQL

Features

- User Registration
- User Login
- Create Bank Account
- Check Account Balance
- Deposit Money
- Withdraw Money
- Transfer Money
- Receive Money
- Transaction History
- Account Statement

Project Structure
Banking-Management-System/
│
├── banking-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── services/
│   └── package.json
│
├── banking-backend/
│   ├── src/main/java/
│   │   └── banking_backend/com/
│   │       ├── controller/
│   │       ├── service/
│   │       ├── repository/
│   │       ├── entity/
│   │       ├── dto/
│   │       └── config/
│   └── pom.xml
│
└── .gitignore

Database Configuration
1. Create a MySQL database named "banking_db".
2. Configure database credentials using the "DB_PASSWORD" environment variable.
3. Start the Spring Boot backend.

How to Run the Project

Backend

cd banking-backend

Set your MySQL password in PowerShell:

$env:DB_PASSWORD="your_mysql_password"

Run the application:

.\mvnw.cmd spring-boot:run

Backend runs at:

"http://localhost:8080"

Frontend

Open another terminal:
cd banking-frontend
npm install
npm run dev

Frontend runs at:
"http://localhost:5173"

Learning Outcomes
- Developed REST APIs using Spring Boot.
- Implemented database operations using Hibernate and JPA.
- Connected React frontend with Spring Boot backend using Axios.
- Implemented banking transactions and transaction history.
- Used MySQL for persistent data storage.

