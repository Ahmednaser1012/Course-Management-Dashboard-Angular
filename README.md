# Course Management Dashboard

## Short Description
A modern, responsive Angular application for managing courses in an educational platform. The application allows users to view, search, filter, add, edit, and delete courses with a clean, user-friendly interface.

## Technologies Used
- Angular 21 (Standalone Components)
- TypeScript
- Tailwind CSS & PrimeNG (UI Library)
- Reactive Forms
- RxJS
- JSON Server (Mock API)

## Features Implemented
- View a list of courses in a responsive table.
- Search courses by name or instructor.
- Filter courses by status (Active, Draft, Archived).
- Add new courses with validation (Reactive Forms).
- Edit existing courses.
- Delete courses (with confirmation modal).
- View full course details.
- Loading states and empty states handling.

## How to Run the Project
1. Install the dependencies:
   ```bash
   npm install
   ```
2. Start the Mock API (JSON Server):
   ```bash
   npm run mock-api
   ```
3. Run the Angular development server:
   ```bash
   ng serve
   ```
4. Open your browser and navigate to `http://localhost:4200/`.

## Mock API / Local Storage Explanation
This application uses **JSON Server** as a mock backend to perform CRUD operations. The data is stored locally in a `db.json` file. When you run `npm run mock-api`, it spins up a local server on port 3000 that simulates a RESTful API for the courses data.

## Assumptions
- Arabic is the primary language for the UI (RTL layout is used).
- "Mock API" is the preferred approach over local storage for a closer real-world scenario.
- A user must be authenticated to view the dashboard (dummy Auth Guard is implemented to showcase routing capabilities).

## Bonus Features
- **Pagination**: Implemented in the reusable table component.
- **Sorting**: Clickable table headers to sort by different columns.
- **Confirmation Modal**: A PrimeNG confirmation dialog prevents accidental deletions.
- **Toast Notifications**: Feedback messages upon successful actions (e.g., successful deletion).
- **Lazy-loaded Feature Module**: The courses feature is lazy-loaded via the router.
- **Reusable Table Component**: The `app-table` is a generic wrapper around PrimeNG's table that can be reused anywhere.
- **Route Guards**: `authGuard` is protecting the main dashboard route.
- **Loading Skeleton**: Displays skeleton screens while data is being fetched.
- **Clean Folder Structure**: The app follows best practices (core, shared, features, layout).
