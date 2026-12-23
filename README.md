# WorkSphere – Employee & Task Management Dashboard

## Project Description

WorkSphere is a multi-page Employee and Task Management Dashboard developed using Next.js as part of a 20-Day Web Development Internship Training Program.

The application demonstrates Next.js App Router, shared layouts, dynamic routing, and Server and Client Components.

## Technologies Used

- Next.js
- React.js
- TypeScript
- TSX
- HTML
- CSS

## Features

- Dashboard page
- Employee management page
- Task management page
- Dynamic employee details using employee ID
- Shared Header and Sidebar layout
- Navigation using Next.js Link
- Interactive Completed Tasks counter
- Recent Activities section

## Project Structure

```text
worksphere-next/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── employees/
│   │   ├── page.tsx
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
| `/employees` | Employee List |
| `/employees/1` | Employee Details |
| `/tasks` | Task Management |

## Concepts Covered

- Next.js App Router
- App Directory and Layouts
- Pages and Nested Routes
- Dynamic Route Segments
- Server Components
- Client Components
- Shared Layout
- Next.js Navigation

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

## Internship Task

**Day 6: Next.js App Router**

**End-of-Day Submission:** Multi-route application with shared layout.