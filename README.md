Equipment Manager – React + Node + MySQL

A simple Equipment Management System built using React (frontend) and Node.js + Express + MySQL (backend).
The application allows users to add, view, edit, and delete equipment records.

How to Run the Project Locally
🔹 Prerequisites

Make sure you have installed:

Node.js (LTS)
👉 https://nodejs.org

MySQL Server
👉 https://dev.mysql.com/downloads/

Git

VS Code

Verify installation:

node -v
npm -v
mysql --version

🔹 Step 1: Clone the Repository
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd equipment-manager

🔹 Step 2: Setup MySQL Database

Open MySQL Workbench or MySQL CLI

Create database:

CREATE DATABASE equipment_db;
USE equipment_db;


Create table:

CREATE TABLE equipment (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  type VARCHAR(50),
  status VARCHAR(50),
  last_cleaned DATE
);

🔹 Step 3: Configure Backend

Go to backend folder:

cd Backend
npm install


Update database connection (db.js or index.js):

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'YOUR_MYSQL_PASSWORD',
  database: 'equipment_db'
});


Start backend server:

node index.js


Backend will run at:

http://localhost:5000

🔹 Step 4: Run Frontend (React)

Open a new terminal:

cd equipment-manager
npm install
npm start


Frontend will run at:

http://localhost:3000

🔹 Step 5: Use the Application

Add equipment using the form

View records in the table

Edit or delete equipment
