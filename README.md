# SpacexLaunches

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Project Structure

The SpacEx Launches application follows a modular Angular architecture using standalone components:

```
src/app/
├── app.ts                          # Root component that bootstraps the app
├── app.config.ts                   # Application configuration settings
├── app.css                         # Global styles
├── components/
│   ├── launch-list/                # Main component displaying list of launches
│   │   ├── launch-list.component.ts
│   │   ├── launch-list.component.html
│   │   └── launch-list.component.css
│   └── launch-card/                # Child component for individual launch cards
│       ├── launch-card.component.ts
│       ├── launch-card.component.html
│       └── launch-card.component.css
├── services/
│   └── launch.service.ts           # Service for fetching SpaceX launch data from API
└── models/
    └── launch.model.ts             # TypeScript interface for Launch data
```

## Implementation Details

### Architecture & Data Flow

- **Standalone Components**: All components are standalone, no NgModules required
- **Service Layer**: `LaunchService` encapsulates API calls and business logic
  - Fetches all launches from SpaceX API: `GET https://api.spacexdata.com/v4/launches`
  - Filters launches to year 2022 using `getFullYear()`
  - Sorts by latest date in descending order
  - Returns only the latest 5 launches
- **State Management**: Uses Angular Signals for reactive state
  - `allLaunches`: Holds fetched launch data
  - `filteredLaunches`: Computed property that filters based on search text in real-time
  - `loading`, `error`: Track async operation states
  - `dir`: Manages LTR/RTL text direction

### Key Features

**LaunchListComponent** (`launch-list.component.ts`)
- Manages overall list state using Angular Signals
- Fetches data on component initialization
- Implements real-time text filtering with `computed()` for efficiency
- Handles three states: loading, error, success
- Provides refresh button that clears filters and re-fetches data
- Implements LTR/RTL toggle with direction binding on DOM element
- Uses `OnPush` change detection strategy for better performance

**LaunchCardComponent** (`launch-card.component.ts`)
- Displays individual launch information
- Formats ISO date strings to DD.MM.YYYY HH:mm using user's local timezone
- Shows launch status with color-coded badges:
  - **Success** (green): `success === true`
  - **Failed** (red): `success === false`
  - **Unknown** (gray): `success === null`
- Handles missing data gracefully (shows placeholder for missing images/details)
- Uses `NgOptimizedImage` for optimized image loading

### State & Reactivity

- **No Memory Leaks**: Uses Angular Signals throughout, eliminating need for manual unsubscribe
- **Computed Properties**: `filteredLaunches` automatically re-calculates when `allLaunches` or `searchText` changes
- **Efficient Rendering**: `@for` directive with `track` by `launch.id` for optimal list rendering

### Responsive Design

- **Grid Layout**: CSS Grid with `auto-fill` and `minmax(300px, 1fr)` for responsive card layout
- **Mobile Breakpoints**:
  - Tablet (≤768px): Single column layout, adjusted font sizes
  - Mobile (≤480px): Reduced padding and button sizes
- **RTL Support**: CSS rules for proper text direction in RTL mode

### Error Handling

- Catches API errors and displays user-friendly error message
- "Try Again" button allows users to retry failed requests
- Console logs full error details for debugging
