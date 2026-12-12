# Government Notice Intelligence

A React-based frontend project designed to help users discover government notifications, understand eligibility requirements, and keep track of important application deadlines.

## Project Overview

Government Notice Intelligence aims to make government job notifications easier to explore and understand through a simple, organized interface.

## Features Implemented

- Display government notices using reusable React components.
- Search notices by title.
- Filter notices by department, location, qualification, and application status.
- Dynamically generate unique department, location, and qualification filter options from notice data.
- Expand and collapse notice descriptions.
- Add new notices with duplicate prevention.
- Update application status between open and closed.
- Clear all active search and filter selections.
- Display a message when no matching notices are found.
- Manage notice state using React's useReducer for adding notices and updating application status.
- Accessible search input with a dynamically generated unique ID using React's useId hook.
- Reusable custom Hook (`useNoticeFilters`) for managing notice search and filtering logic
- Client-side routing using React Router.
- Navigation using Link and NavLink.
- Nested routes for government notice details.
- Shared layout using layout routes and Outlet.
- Shared notice data across components using React Context.
- Dynamic notice details retrieved using URL parameters.
- Handling invalid notice IDs with conditional rendering.
- URL query parameter synchronization for search and filters
- Initialize filter values from URL query parameters
- Shareable filtered URLs
- Preserve filters on page refresh
- Browser back and forward navigation support
### Data Fetching
- Fetches 100 sample government notices from a local JSON file using the Fetch API.
- Uses async/await to handle asynchronous requests and JSON responses.
- Implements loading, error, and empty states.
- Uses AbortController to cancel pending requests during component cleanup.
- Integrates fetched data with useReducer through a custom SET_NOTICES action.
- Preserves existing notice management functionality, including adding notices and toggling application status.

## Planned Features

- Detailed notice pages with eligibility requirements, salary, and vacancy information.
- Eligibility checker based on user information.
- Application deadline tracker.
- Responsive design for desktop, tablet, and mobile.
- Improved UI, accessibility, and user experience.

## Technology Stack

- React
- JavaScript
- JSX
- CSS
- Vite
- JSON

## Project Status

Currently under active development.

The initial React frontend, notice management, search functionality, and dynamic filtering features have been implemented and tested. Additional features will be developed progressively.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/roopa-59/government-notice-intelligence.git
```

Navigate to the project folder:

```bash
cd government-notice-intelligence
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Build

```bash
npm run build
```

## License

This project is created for learning and portfolio development.