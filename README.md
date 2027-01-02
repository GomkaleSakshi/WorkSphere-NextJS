# WorkSphere – Employee & Task Management Dashboard

## Project Description

WorkSphere is a multi-page Employee and Task Management Dashboard developed using Next.js as part of a 20-Day Web Development Internship Training Program.

The application demonstrates Next.js App Router, shared layouts, dynamic routing, Server and Client Components, data fetching, caching, revalidation, and UI state handling.

## Technologies Used

- Next.js
- React.js
- TypeScript
- TSX
- HTML
- CSS
- REST API

## Features

- Dashboard page
- Employee management page
- Task management page
- Dynamic employee details using employee ID
- Shared Header and Sidebar layout
- Navigation using Next.js Link
- Interactive Completed Tasks counter
- Recent Activities section
- Server-side data fetching
- API-based employee list
- API-based employee details
- Data caching and revalidation
- Empty state handling
- Error handling
- Not-found handling

## Project Structure

```text
worksphere-next/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── employees/
│   │   ├── page.tsx
│   │   ├── error.tsx
│   │   └── [id]/
│   │       └── page.tsx
│   └── tasks/
│       └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   └── TaskCounter.tsx
├── Day-6-Screenshots/
└── README.md
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Dashboard |
| `/employees` | API-based Employee List |
| `/employees/1` | Dynamic Employee Details |
| `/tasks` | Task Management |

## Concepts Covered

### Day 6 – Next.js App Router

- Next.js App Router
- App Directory and Layouts
- Pages and Nested Routes
- Dynamic Route Segments
- Server Components
- Client Components
- Shared Layout
- Next.js Navigation

### Day 7 – Data Fetching and UI States

- Server-side Data Fetching
- Client-side Data Fetching
- Caching Concepts
- Revalidation Concepts
- Empty State Handling
- Error Handling
- Not-found Handling

## Day 7 Practical Implementation

### 1. Employee List Page

The Employee List Page fetches employee information from a sample REST API using server-side data fetching.

The page displays:

- Employee Name
- Employee Email
- Employee Phone Number
- View Details Link

### 2. Employee Detail Page

The Employee Detail Page uses dynamic routing and fetches individual employee information based on the employee ID.

The page displays:

- Employee ID
- Employee Name
- Employee Email
- Employee Phone Number

### 3. Caching and Revalidation

Data revalidation is configured for 60 seconds using the Next.js fetch API.

```tsx
{ next: { revalidate: 60 } }
```

This allows Next.js to reuse cached data and revalidate it after the configured interval when requested.

### 4. Empty State Handling

When the employee list is empty, the application displays:

```text
No employees found.
```

### 5. Error Handling

An `error.tsx` file is used to handle unexpected errors in the employee route.

The error page displays:

- Something went wrong!
- Unable to load employee data.
- Try Again button.

### 6. Not-found Handling

The `notFound()` function from `next/navigation` is used when the requested employee does not exist.

Example:

```text
/employees/9999
```

### 7. Rendering Choice

Server-side Data Fetching is used for the Employee List Page and Employee Detail Page.

Reasons:

- Data is fetched using Server Components.
- Async and await can be used directly.
- Client-side state management is not required for these pages.
- Next.js caching and revalidation options can be configured.
- Error and not-found states can be handled using Next.js App Router.

Client-side Data Fetching was studied as part of the training, while server-side fetching was selected for the practical implementation.

## API Used

JSONPlaceholder is used as a sample REST API.

**Employee List API:**

```text
https://jsonplaceholder.typicode.com/users
```

**Employee Detail API:**

```text
https://jsonplaceholder.typicode.com/users/1
```

## Screenshots

### 1. Dashboard

![Dashboard](Day-6-Screenshots/Day-6-Dashboard.png)

### 2. Employees Page

![Employees](Day-6-Screenshots/Day-6-Employees.png)

### 3. Employee Details Page

![Employee Details](Day-6-Screenshots/Day-6-Employee-Details.png)

### 4. Tasks Page

![Tasks](Day-6-Screenshots/Day-6-Tasks.png)

## How to Run the Project

1. Clone the repository.
2. Open the project folder in VS Code.
3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the browser and visit:

```text
http://localhost:3000
```

## Production Build

Run the following command:

```bash
npm run build
```

Day 7 production build completed successfully.

## Internship Tasks

### Day 6: Next.js App Router

**End-of-Day Submission:**

Multi-route application with shared layout.

### Day 7: Data Fetching and UI States in Next.js

**Learning Outcome:**

Fetch data using an appropriate rendering approach.

**Hands-on Task:**

Build a detail page and list page with robust empty/error handling.

**End-of-Day Submission:**

Data-driven pages and explanation of rendering choices.

## Reference Material

- [Next.js Data Fetching](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Next.js Error Handling](https://nextjs.org/docs/app/getting-started/error-handling)
- [Next.js Data Fetching and Caching Tutorial](https://www.youtube.com/results?search_query=Next.js+data+fetching+caching+tutorial)


## Day 8 – Node.js and Express.js REST API

### Technologies Used

- Node.js
- Express.js
- JavaScript
- REST API
- JSON
- npm
- curl

### Features

- Express server setup
- Employee REST API
- Create employee
- Get all employees
- Get employee by ID
- Update employee
- Delete employee
- Router, Controller and Service architecture
- Express middleware
- Central error handling
- HTTP status codes
- In-memory data storage

### Backend Project Structure

```text
backend/
├── controllers/
│   └── employeeController.js
├── middleware/
│   └── errorHandler.js
├── routes/
│   └── employeeRoutes.js
├── services/
│   └── employeeService.js
├── app.js
├── server.js
├── package.json
└── package-lock.json

## Day 9 – PostgreSQL and Data Modeling

### Objective

Design a relational database and execute SQL queries safely using PostgreSQL.

### Technologies Used

- PostgreSQL 17.12
- SQL
- Mermaid ER Diagram
- Visual Studio Code

### Features Implemented

- Created WorkSphere PostgreSQL database.
- Designed employees and tasks tables.
- Implemented Primary Key and Foreign Key relationships.
- Applied NOT NULL, UNIQUE, CHECK and DEFAULT constraints.
- Inserted sample employee and task records.
- Created an index on employee_id.
- Executed List, Detail and Summary queries.
- Implemented JOIN operations.
- Practiced transactions using BEGIN and COMMIT.
- Implemented parameterized queries.
- Added priority column using database migration.
- Designed One-to-Many ER Diagram.

### Database Structure

```text
database/
├── schema.sql
├── queries.sql
├── sample-data.sql
├── migration.sql
├── transaction.sql
└── er-diagram.png
```

### ER Diagram

![WorkSphere ER Diagram](database/er-diagram.png)

### Database Relationship

- One employee can have multiple tasks.
- employees.id is the Primary Key.
- tasks.employee_id is the Foreign Key.

### SQL Query Examples

**List View**

```sql
SELECT * FROM employees;
```

**Detail View**

```sql
SELECT * FROM employees
WHERE id = 1;
```

**Join Query**

```sql
SELECT employees.name, tasks.title, tasks.status
FROM employees
JOIN tasks
ON employees.id = tasks.employee_id;
```

**Summary View**

```sql
SELECT
    (SELECT COUNT(*) FROM employees) AS total_employees,
    COUNT(*) AS total_tasks,
    COUNT(*) FILTER (WHERE status = 'Completed') AS completed_tasks
FROM tasks;
```

### Learning Outcome

Understood relational database design, table relationships, constraints, indexes, joins, transactions, parameterized queries and database migrations.

### Day 9 Submission

- ER Diagram
- Schema SQL
- Sample SQL Queries

### Reference Material

- [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html)
- [SQLBolt](https://sqlbolt.com/)
- [PostgreSQL Database Design and Joins Tutorial](https://www.youtube.com/results?search_query=PostgreSQL+database+design+joins+tutorial)

## Day 10 – Express and PostgreSQL Integration

### Objectives

- Connect Express.js with PostgreSQL.
- Implement database-backed CRUD operations.
- Validate incoming API requests.
- Test API endpoints using cURL.
- Verify database persistence.

### Technologies Used

- Node.js
- Express.js
- PostgreSQL
- pg
- dotenv

### Features Implemented

- PostgreSQL connection pool.
- Environment variable configuration.
- Parameterized SQL queries.
- GET all employees.
- GET employee by ID.
- POST employee.
- PUT employee.
- DELETE employee.
- Input validation.
- Error handling.
- Database persistence.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/employees | Get all employees |
| GET | /api/employees/:id | Get employee by ID |
| POST | /api/employees | Add employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

### Testing Results

| Test Case | Result |
|---|---|
| GET All Employees | Passed |
| GET Employee by ID | Passed |
| POST Employee (201 Created) | Passed |
| PUT Employee | Passed |
| DELETE Employee (200 OK) | Passed |
| Employee Not Found (404) | Passed |
| Input Validation (400) | Passed |
| Database Persistence | Passed |

### Database Persistence

The application was tested after restarting the backend server. The previously inserted employee record was successfully retrieved from PostgreSQL, confirming database persistence.

### Screenshot

![Database Persistence](./Day-6-Screenshots/Day-10-Database-Persistence.png)

### Outcome

Successfully connected the Express.js backend to PostgreSQL and implemented database-backed Employee CRUD APIs using parameterized SQL queries. Tested API operations, input validation, error handling, and database persistence.

# Day 11 - Authentication and Authorization

## Objective

Implement secure user authentication and role-based authorization using Node.js, Express.js, PostgreSQL, bcrypt, and JWT.

## Technologies Used

- Node.js
- Express.js
- PostgreSQL
- bcrypt
- JSON Web Token (JWT)
- dotenv

## Features Implemented

- User registration
- Password hashing using bcrypt
- User login and password verification
- JWT token generation
- Token expiration after 1 hour
- Protected profile endpoint
- Role-based authorization (RBAC)
- Admin-only endpoint
- Environment variable for JWT secret

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user and generate JWT |
| GET | `/api/auth/profile` | Access protected profile |
| GET | `/api/auth/admin` | Access admin-only endpoint |

## Authentication Flow

```text
User Registration
       |
       v
Password Hashing (bcrypt)
       |
       v
PostgreSQL Database
       |
       v
User Login
       |
       v
Password Verification
       |
       v
JWT Token Generation
       |
       v
Token Verification
       |
       v
Role Verification
       |
       v
Protected Response
```

## Testing Results

| Test | Expected Result | Status |
|---|---|---|
| Server startup | Server running on port 5000 | PASS |
| User registration | User created successfully | PASS |
| User login | JWT token generated | PASS |
| Protected profile | Valid token accepted | PASS |
| Access without token | 401 Unauthorized | Expected result |
| Normal user accessing admin route | 403 Forbidden | Expected result |

## Security Checklist

- [x] Password hashing using bcrypt
- [x] JWT token expiration
- [x] Protected endpoint implementation
- [x] Role-based authorization
- [x] JWT secret stored in environment variable
- [x] Password excluded from registration response
- [ ] Production-grade secret management
- [ ] HTTPS
- [ ] Login rate limiting

## Screenshots

### 1. Server Started

![Server Started](./Day-6-Screenshots/Day-11-Server-Started.png)

### 2. Authentication and Authorization Testing

![Authentication and Authorization](./Day-6-Screenshots/Day-11-Authentication-Authorization.png)

## Learning Outcome

- Understood password hashing and verification.
- Implemented token-based authentication.
- Learned how JWT expiration works.
- Implemented role-based access control.
- Tested protected API endpoints.

## Conclusion

Successfully implemented a basic authentication and authorization system for the WorkSphere backend using PostgreSQL, bcrypt, and JWT.

# Day 12 – API Documentation & Testing

## Objectives
- API Documentation
- Request and Response Contracts
- Input Validation
- Pagination
- Automated API Testing

## Tools Used
- Node.js
- Express.js
- PostgreSQL
- Swagger UI
- Jest
- Supertest

## Implementation
- Documented Employee and Authentication APIs using Swagger.
- Implemented request validation.
- Implemented pagination.
- Added error handling.
- Tested invalid input and missing resources.

## Test Results
- Test Suites: 1 Passed
- Total Tests: 10 Passed
- Failed Tests: 0

## Screenshot
![Swagger Documentation](database/Day-12-Swagger.png)

## Day 13 – Laravel Resource & Migration

- Installed Laravel 12.
- Created employees database migration.
- Added employee table fields:
  - id
  - name
  - email
  - department
  - timestamps
- Executed database migration successfully.
- Created EmployeeResource.
- Added employee JSON response structure.

**Status:** Completed

## Day 14 – Laravel Eloquent and Validation

- Created Department and Employee Eloquent Models.
- Implemented One-to-Many relationship.
- Added department foreign key to employees table.
- Created StoreEmployeeRequest for validation.
- Implemented EmployeeController.
- Added Employee POST API route.
- Created validation failure feature test.
- Added API response sample.
- Created Department-Employee relationship diagram.

**Status:** Completed

## Day 15 – Angular Fundamentals

- Created Angular project using Angular CLI.
- Created reusable Employee Card component.
- Implemented Employee Service using Dependency Injection.
- Displayed employee data using data binding and *ngFor.
- Added CSS styling to the Employee Management page.

**Status:** Completed

## Author
Sakshi Gomkale

