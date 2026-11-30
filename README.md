# 🚌 Bus Saathi – Multi-Service Bus Booking & Reservation Platform

<p align="center">
  One Platform. Multiple Bus Operators. Easier Journeys.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-17-orange?logo=openjdk" />
  <img src="https://img.shields.io/badge/Spring_Boot-Backend-brightgreen?logo=springboot" />
  <img src="https://img.shields.io/badge/React-Frontend-blue?logo=react" />
  <img src="https://img.shields.io/badge/MySQL-Database-blue?logo=mysql" />
  <img src="https://img.shields.io/badge/REST_APIs-Integration-success" />
  <img src="https://img.shields.io/badge/Architecture-Multi_Service-purple" />
</p>

## 📌 Overview

**Bus Saathi** is a full-stack bus booking and reservation platform that integrates multiple independent bus operators into a centralized application.

The platform connects three independent Spring Boot applications: **RedBus, Neeta Travels, and Purple Travels**. The RedBus application acts as the central service, communicating with Neeta Travels and Purple Travels through REST APIs using Spring `RestTemplate`.

Customers can search buses by boarding point and destination, view bus details, select seats, complete a simulated payment flow, and manage their bookings. Administrators can manage bus information across the integrated operator services.

The project demonstrates multi-service backend architecture, REST API integration, inter-service communication, authentication, database operations, and full-stack development.

## ✨ Key Features

### 👤 Customer Features

- 🔐 Customer registration and login.
- 🚌 Browse buses from multiple operators.
- 🔍 Search buses by boarding point and destination.
- 📅 Select travel dates.
- ↕️ Sort buses by fare and departure time.
- 💺 Interactive seat selection.
- 💳 Simulated payment interface with multiple payment options.
- 🎫 Booking confirmation and ticket details.
- 📋 View booking history.
- ❌ Cancel existing bookings.

### 🛠️ Admin Features

- 🔐 Admin authentication.
- ➕ Add bus information.
- ✏️ Update existing bus details.
- 🗑️ Delete bus records.
- 📊 Manage information across integrated bus operators.

### 🔗 Multi-Service Integration

- Independent Spring Boot applications for RedBus, Neeta Travels, and Purple Travels.
- Centralized bus search through the RedBus service.
- Service-to-service communication using `RestTemplate`.
- Combined bus information from multiple operator services.
- Independent backend services and database operations.

## 🏗️ System Architecture

The application follows a multi-service architecture in which the central RedBus application communicates with independent operator services.

```mermaid
flowchart TD
    A[React Frontend] --> B[RedBus Central Backend]

    B --> C[RedBus Database]
    B -->|REST API - RestTemplate| D[Neeta Travels Service]
    B -->|REST API - RestTemplate| E[Purple Travels Service]

    D --> F[Neeta Database]
    E --> G[Purple Database]

    B --> H[Booking Management]
    B --> I[Authentication and Authorization]
```

### 🔹 Service Responsibilities

| Service | Responsibility | Port |
|---|---|---|
| RedBus | Central API, authentication, booking management and bus integration | 9090 |
| Neeta Travels | Independent Neeta bus data management | 9091 |
| Purple Travels | Independent Purple bus data management | 9092 |
| React Frontend | Customer and admin interface | 5173 |

*Ports are based on the development configuration; verify your local application properties before running.*

## 🧰 Technology Stack

| Category | Technologies |
|---|---|
| Programming Language | Java |
| Backend Framework | Spring Boot |
| Frontend | React.js, JavaScript, HTML, CSS |
| Database | MySQL |
| API Development | RESTful APIs |
| Inter-Service Communication | Spring RestTemplate |
| Security | Spring Security |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Testing | Postman |
| Frontend Build Tool | Vite |
| Version Control | Git, GitHub |

## 📂 Project Structure

```text
Bus-Saathi-Centralized-Bus-Search-Reservation-System/
│
├── 📁 frontend/
│   │
│   ├── 📁 public/
│   │
│   ├── 📁 src/
│   │   ├── 📁 assets/
│   │   ├── 📁 components/
│   │   ├── 📁 pages/
│   │   ├── 📁 services/
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── 📁 backend/
│   │
│   ├── 📁 RedBus/
│   │   ├── 📁 src/
│   │   │   └── 📁 main/
│   │   │       ├── 📁 java/
│   │   │       └── 📁 resources/
│   │   └── pom.xml
│   │
│   ├── 📁 NeetaTravels/
│   │   ├── 📁 src/
│   │   │   └── 📁 main/
│   │   │       ├── 📁 java/
│   │   │       └── 📁 resources/
│   │   └── pom.xml
│   │
│   └── 📁 PurpleTravels/
│       ├── 📁 src/
│       │   └── 📁 main/
│       │       ├── 📁 java/
│       │       └── 📁 resources/
│       └── pom.xml
│
├── 📁 screenshots/
│   ├── admin-manage-buses.png
│   ├── admin-add-bus.png
│   ├── home-page.png
│   ├── bus-search-results.png
│   └── seat-selection.png

```

*The structure above is a suggested repository layout. Keep the actual folder and package names from your source code.*

## ⚙️ Installation and Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Janhvikale30/Bus-Saathi.git
cd Bus-Saathi
```

### 2️⃣ Database Configuration

Make sure MySQL is installed and running.

Create the databases required by your three backend services. Use the database names configured in each service's `application.properties`.

Example:

```sql
CREATE DATABASE redbus;
CREATE DATABASE neeta;
CREATE DATABASE purple;
```

Update the database URL, username, and password in the respective `application.properties` files according to your local MySQL configuration.

**Security note:** Never upload actual database passwords or credentials to GitHub. Use environment variables or local configuration files excluded through `.gitignore`.

### 3️⃣ Start Neeta Travels Service

Open a terminal:

```bash
cd backend/NeetaTravels
mvn spring-boot:run
```

### 4️⃣ Start Purple Travels Service

Open another terminal:

```bash
cd backend/PurpleTravels
mvn spring-boot:run
```

### 5️⃣ Start RedBus Central Service

Open another terminal:

```bash
cd backend/RedBus
mvn spring-boot:run
```

Make sure all three backend services are running before using the application.

### 6️⃣ Start React Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## 🔌 API Endpoints

The following are the main endpoint paths identified in the backend source.

### 🔐 Authentication – RedBus

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/redbus/register` | Register customer |
| POST | `/api/redbus/login` | Customer login |

### 🚌 Bus Management – RedBus

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/redbus/getAll` | Retrieve integrated bus information |
| GET | `/api/redbus/searchbuses/{boarding}/{destination}` | Search buses by route |
| POST | `/api/redbus/createneeta` | Create a Neeta bus |
| POST | `/api/redbus/createpurple` | Create a Purple bus |
| GET | `/api/redbus/neeta/{busId}` | Retrieve a Neeta bus |
| GET | `/api/redbus/purple/{busId}` | Retrieve a Purple bus |
| PUT | `/api/redbus/neeta/update/{busId}` | Update a Neeta bus |
| PUT | `/api/redbus/purple/update/{busId}` | Update a Purple bus |
| DELETE | `/api/redbus/neeta/delete/{busId}` | Delete a Neeta bus |
| DELETE | `/api/redbus/purple/delete/{busId}` | Delete a Purple bus |

### 🎫 Booking Management

The central backend also provides booking-related functionality.

Main operations include:

- Retrieving seat availability for a bus and travel date.
- Creating a booking.
- Viewing booking information.
- Managing booking cancellation.

Refer to the booking controller in the backend for exact request mappings and parameters.

## 🔄 Application Workflow

1. A customer registers or logs in.
2. The frontend requests bus information from the central RedBus backend.
3. RedBus retrieves its own bus records and communicates with Neeta Travels and Purple Travels.
4. The central service combines the retrieved bus information.
5. The customer searches for a route and selects a bus.
6. The customer selects seats and enters passenger details.
7. The frontend runs a simulated payment flow.
8. After successful booking creation, the customer receives booking confirmation.

## 🧠 Technical Highlights

- **REST API Integration:** Integrated multiple independent Spring Boot services.
- **Inter-Service Communication:** Used `RestTemplate` for communication between bus operator services.
- **Centralized Data Retrieval:** Combined bus information from multiple operator services.
- **Authentication:** Implemented customer and admin authentication.
- **Database Integration:** Used MySQL with Spring Data JPA and Hibernate.
- **Booking Management:** Implemented booking and seat availability functionality.
- **Frontend-Backend Integration:** Connected React components with backend APIs using Fetch API.

## 💳 Payment Disclaimer

The payment interface is currently for demonstration purposes. It simulates the payment flow and does not connect to an actual banking system or payment gateway. No real money is charged.

## 🚀 Future Enhancements

- 💳 Integration with a real payment gateway.
- 🔔 Email and SMS booking notifications.
- 📍 Live bus tracking.
- ⭐ Customer ratings and reviews.
- ☁️ Cloud deployment using AWS.
- 📱 Further mobile responsiveness improvements.
- 🧪 Expanded automated testing.

## 👩‍💻 Developer

**Janhvi Kale**

B.Tech – Electronics & Telecommunication Engineering

- 💻 GitHub: [Janhvikale30](https://github.com/Janhvikale30)
- 🔗 LinkedIn: [Janhvi Kale](https://www.linkedin.com/in/janhvi30/)

---

<p align="center">
  ⭐ If you find this project interesting, consider giving the repository a star!
</p>
