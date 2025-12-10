# Costing Calculator

A small tool provided and created by Abrasoft for the free use of everyone.

Built with React, TypeScript, and modern web technologies.

## Features

- **Categories Management**: Organize and manage accounting categories with full CRUD operations
- **Sales Tracking**: Record and track sales transactions
- **Disbursements**: Manage expense disbursements
- **Reports**: Generate Income Statements, Balance Sheets, and Cash Flow Statements with PDF and image export
- **POS System**: 
  - Customer management with history tracking
  - Product management with category integration
  - Point of Sale transactions
- **Settings**: System preferences including discount handling and payment methods

## Tech Stack

- **React 18** with TypeScript
- **React Router v6** (with v7 future flags)
- **React Bootstrap** for UI components
- **SCSS Modules** for styling
- **Jest** and **React Testing Library** for testing
- **CRACO** for webpack configuration
- **html2canvas** and **jspdf** for PDF/image generation

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components organized by feature
│   ├── categories/     # Category management
│   ├── sales/          # Sales tracking
│   ├── disbursement/   # Disbursement management
│   ├── reports/        # Financial reports
│   ├── pos/            # Point of Sale system
│   │   ├── Customers/  # Customer management
│   │   ├── Products/   # Product management
│   │   └── Transactions/ # POS transactions
│   └── settings/       # System settings
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
│   ├── fetchUtils.ts   # API call helpers
│   └── constants.ts    # API routes and UI routes
└── App.tsx             # Main application component
```

## Coding Standards

This project follows strict coding standards documented in `.cursorrules`. Key principles:

### Folder Organization
- **Pages**: Each page/feature has its own folder under `src/pages/`
  - Main component file: `index.tsx` (e.g., `src/pages/pos/Customers/index.tsx`)
  - **Index files**: Must only contain `export { default } from "./ComponentName";`
  - Component file: Separate file with PascalCase name (e.g., `Customers.tsx`)
  - Related modals: In the same folder
  - Styles: Component-specific SCSS module
  - **Folders with index.tsx**: Must use CapitalLetters for the first letter (e.g., `pos/Customers/`, `pos/Products/`)

### File Naming
- Components: PascalCase (e.g., `AddCustomerModal.tsx`)
- Styles: `ComponentName.module.scss`
- Types: camelCase (e.g., `preferences.ts`, `category.ts`)
- Folders with index.tsx: CapitalLetters (e.g., `Customers/`, `Products/`)

### Code Patterns
- Use absolute imports with `baseUrl: "src"`
- All API calls use `fetchUtils` functions
- TypeScript strict typing for all props, state, and API responses
- Error handling with try-catch and Toast notifications
- State management with `useState`, `useCallback`, and `useMemo`

See `.cursorrules` for complete coding standards.

## Available Scripts

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:3000
```

## API Integration

The application uses a RESTful API. All API calls are made through utility functions in `src/utils/fetchUtils.ts`:

- `clientAuthorizedGet<T>(endpoint, queryParams?)`
- `clientAuthorizedPost<T>(endpoint, data?)`
- `clientAuthorizedPatch<T>(endpoint, data?)`
- `clientAuthorizedDelete<T>(endpoint, data?)`

API routes are defined in `src/utils/constants.ts` under `API_ROUTES`.

## Routing

All routes are defined in `src/utils/constants.ts` under `ROUTES`. The application uses React Router v6 with future flags for v7 compatibility.

## Styling

- CSS Modules (`.module.scss`) for component-specific styles
- HSL color format: `hsl(222.2 47.4% 11.2%)`
- Responsive design with media queries
- BEM-like naming conventions

## Testing

- Jest and React Testing Library
- Components wrapped in `MemoryRouter` for route testing
- Future flags used in test routers

## Learn More

- [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [React documentation](https://reactjs.org/)
- [React Router documentation](https://reactrouter.com/)
- [TypeScript documentation](https://www.typescriptlang.org/)
