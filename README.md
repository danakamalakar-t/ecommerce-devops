# 🛒 SMART STORE – Full-Stack DevOps Project

A simple e-commerce application built as part of my hands-on journey into **Full-Stack Development, DevOps, and DevSecOps**.

The project demonstrates how a frontend application communicates with a backend API, how the backend connects to a PostgreSQL database, and how the application can gradually be prepared for containerization, automation, security scanning, and cloud deployment.

## 🎯 Project Objectives

- Build a simple e-commerce application.
- Develop REST APIs using Node.js and Express.js.
- Integrate PostgreSQL for persistent data storage.
- Understand frontend-to-backend communication.
- Containerize the application using Docker.
- Automate workflows using GitHub Actions.
- Explore DevSecOps practices and security scanning.
- Learn cloud deployment using AWS and Terraform.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend web framework and REST APIs |
| PostgreSQL | Database |
| Git | Version control |
| GitHub | Source code management |

## 📁 Project Structure

```text
ecommerce-devops/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── db.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

*Note: The structure may change as the project develops. The `.env` file contains local configuration and must not be committed to GitHub.*

## 🚀 Features Implemented

- SMART STORE frontend webpage.
- Product display.
- Add-to-cart counter.
- Node.js backend server.
- Express.js REST API.
- Frontend and backend integration using Fetch API.
- PostgreSQL database connection.
- Product information stored in PostgreSQL.
- API endpoint to retrieve products from the database.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/products` | Retrieve products from PostgreSQL |

### Sample API Response

```json
[
  {
    "id": 1,
    "name": "Smartphone",
    "price": "15000.00"
  },
  {
    "id": 2,
    "name": "Laptop",
    "price": "45000.00"
  },
  {
    "id": 3,
    "name": "Headphones",
    "price": "2000.00"
  }
]
```

## 💻 Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/danakamalakar-t/ecommerce-devops.git
```

### 2. Navigate to the backend directory

```bash
cd ecommerce-devops/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=smart_store
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
```

Replace the password with your local PostgreSQL password.

### 5. Start the backend server

```bash
node server.js
```

Backend server:

```text
http://localhost:3000
```

### 6. Test the APIs

Health check:

```text
http://localhost:3000/api/health
```

Get products:

```text
http://localhost:3000/api/products
```

Open `frontend/index.html` in your browser to view the frontend.

## 🗺️ Project Roadmap

| Day | Task | Status |
|---|---|---|
| Day 1 | Project setup and folder structure | ✅ Completed |
| Day 2 | Frontend development | ✅ Completed |
| Day 3 | Backend development using Node.js and Express | ✅ Completed |
| Day 4 | Frontend and backend integration | ✅ Completed |
| Day 5 | PostgreSQL database integration | ✅ Completed |
| Day 6 | CRUD API development | ✅ Completed |
| Day 7 | Dockerize the application | ✅ Completed |
| Day 8 | Docker Compose | ✅ Completed |
| Day 9 | GitHub Actions CI/CD | ⏳ Planned |
| Day 10 | Trivy security scanning | ⏳ Planned |
| Future | Terraform and AWS deployment | ⏳ Planned |
| Future | Monitoring and HTTPS | ⏳ Planned |

## 🔐 Security Notes

- Never commit `.env` files.
- Never expose database passwords or credentials.
- Use environment variables for sensitive configuration.
- Scan application dependencies and Docker images for vulnerabilities as the project progresses.

## 👨‍💻 About This Project

I am building this project step by step to strengthen my practical knowledge of Full-Stack Development, DevOps, and DevSecOps.

My goal is to understand how real-world applications are developed, deployed, secured, and maintained.

**Learning by building. Improving every day.**

## 🔗 Connect

- **GitHub:** [danakamalakar-t](https://github.com/danakamalakar-t)

---

⭐ If you find this project useful, feel free to explore the repository.
