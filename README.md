# RemitBee User Management REST API Solution

Hello,

Thank you for the opportunity to present my solution for the User Management Mini Project.

This API is built using Node.js and Express.js and successfully implements all required CRUD (Create, Read, Update, Delete) functionality for managing user records, using a local JSON file (`users.json`) for persistence.

The core design goal was **modularity** and **reliability**, ensuring clear separation of logic (routes, controller, data layer) and robust error handling.

---

## 🛠️ Project Setup (Getting Started)

### Prerequisites

You must have **Node.js** and **npm** installed on your system.

### Running the Project Locally

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR GITHUB REPO LINK HERE]
    cd [project-folder-name]
    ```
2.  **Install Dependencies:** This downloads Express and Nodemon.
    ```bash
    npm install
    ```
3.  **Start the Server:** The server uses Nodemon for automatic restarting.
    ```bash
    npm start
    ```
    The API will be available at **http://localhost:3000**.

---

## 🔗 API Verification (Testing Endpoints)

Please use a tool like **Postman** to test the full CRUD capabilities.

| Method | Endpoint | Purpose | Success Status | Key Error Handled |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/users` | Retrieve the list of **all** users. | `200 OK` | N/A |
| **GET** | `/users/:id` | Retrieve a **single** user record. | `200 OK` | `404 Not Found` |
| **POST** | `/users` | Create a **new** user record. | `201 Created` | `400 Bad Request` (Validation) |
| **PUT** | `/users/:id` | **Update** an existing user's details. | `200 OK` | `404 Not Found` / `400 Bad Request` |
| **DELETE**| `/users/:id` | **Remove** a user record permanently. | `204 No Content` | `404 Not Found` |

### Code Structure

The project logic is intentionally split into the following files for clarity:

* `server.js`: Sets up Express, middleware, and the main route (`/users`).
* `user.routes.js`: Defines the clean API paths (e.g., `/` for GET all, `/:id` for DELETE).
* `user.controller.js`: Handles request processing, input **validation**, and sending appropriate HTTP responses.
* `user.data.js`: The dedicated data access layer, handling all file reading and writing operations.
