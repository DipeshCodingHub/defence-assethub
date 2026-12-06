# DefenceAssetHub – Defence Equipment Inventory Management System

🔗 **Live Project:** https://defence-assethub.onrender.com/  
💻 **GitHub:** https://github.com/DipeshCodingHub/defence-assethub

## About the Project

I developed DefenceAssetHub as a personal project to improve my practical knowledge of Java, Spring Boot, database management and web development.

The main idea behind this project is to make defence equipment inventory management easier. It allows users to manage equipment records, check available quantities and identify equipment that needs restocking.

I built this application using Spring Boot for the backend, MySQL-compatible database for storing records, and HTML, CSS and JavaScript for the frontend.

## Features

Here are the main features I have implemented:

- Add new equipment with ID, name, quantity and condition.
- View all equipment records.
- Search for equipment.
- Update existing equipment details.
- Delete equipment records.
- Identify low-stock equipment when quantity is below 30.
- View total equipment and low-stock counts on the dashboard.
- Store equipment information in a database.

## Technologies I Used

- **Java** – Backend programming
- **Spring Boot** – Building REST APIs
- **Spring Data JPA** – Database operations
- **MySQL / TiDB** – Database management
- **HTML** – Creating the webpage structure
- **CSS** – Styling the dashboard
- **JavaScript** – Handling frontend functionality
- **Maven** – Managing project dependencies
- **Docker** – Containerizing the application
- **Render** – Deploying the application
- **Git & GitHub** – Version control and project hosting

## Project Structure

```text
defence-inventory-api/
│
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── DefenceInventoryAPI/
│   │   │       ├── controller/
│   │   │       ├── entity/
│   │   │       ├── repository/
│   │   │       ├── service/
│   │   │       └── DefenceInventoryApiApplication.java
│   │   │
│   │   └── resources/
│   │       ├── static/
│   │       │   ├── index.html
│   │       │   ├── style.css
│   │       │   └── script.js
│   │       └── application.properties
│   │
├── Dockerfile
├── pom.xml
├── mvnw
└── README.md
```

## Database Setup

I used a database named `defence_inventory` and created an `equipment` table to store equipment details.

```sql
CREATE DATABASE defence_inventory;

USE defence_inventory;

CREATE TABLE equipment (
    equipment_id INT PRIMARY KEY,
    equipment_name VARCHAR(100) NOT NULL,
    quantity INT NOT NULL,
    equipment_condition VARCHAR(50)
);
```

## How to Run This Project Locally

**Requirements:**
- Java JDK 21
- IntelliJ IDEA
- MySQL Server
- Maven

**1. Clone the repository**

```bash
git clone https://github.com/DipeshCodingHub/defence-assethub.git
```

**2. Open the project**

Open the cloned folder in IntelliJ IDEA.

**3. Set up the database**

Create the `defence_inventory` database and `equipment` table using the SQL commands above.

**4. Configure database credentials**

Set these environment variables for your local setup:

```text
DB_URL=jdbc:mysql://localhost:3306/defence_inventory
DB_USERNAME=root
DB_PASSWORD=your_mysql_password
```

**5. Run the application**

Run `DefenceInventoryApiApplication.java` from IntelliJ IDEA.

Or use Maven:

```bash
mvn spring-boot:run
```

**6. Open the application**

```text
http://localhost:8080/
```

## Deployment

I deployed this project using Docker and Render. For cloud database storage, I used TiDB, which supports the MySQL protocol.

**Live Application:** https://defence-assethub.onrender.com/

## What I Learned

While developing this project, I got practical experience with:

- Building REST APIs using Spring Boot.
- Connecting a Java application with a database.
- Performing CRUD operations using Spring Data JPA.
- Connecting frontend pages with backend APIs.
- Managing database configuration using environment variables.
- Using Git and GitHub for version control.
- Deploying a Spring Boot application using Docker and Render.

## Future Improvements

I would like to improve this project further by adding:

- Login and authentication functionality.
- Different access roles for administrators and users.
- Equipment issue and return management.
- Equipment category management.
- More detailed inventory reports.

## Developer

**Dipesh Kumar**

B.Tech – Computer Science and Engineering

GitHub: https://github.com/DipeshCodingHub

LinkedIn: https://linkedin.com/in/dipeshsde/

---

*This is a personal
