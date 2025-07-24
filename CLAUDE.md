# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Start development server:**
```bash
npm start
# or
ng serve
```
Server runs at http://localhost:4200 with hot reload

**Build for production:**
```bash
npm run build
# or
ng build
```
Outputs to `dist/` with stats, source maps, and named chunks enabled

**Run tests:**
```bash
npm test
# or
ng test
```
Uses Karma + Jasmine test runner

**Lint code:**
```bash
npm run lint
# or
ng lint
```
Uses Angular ESLint for TypeScript and HTML files

**Watch mode for development:**
```bash
npm run watch
```

## Project Architecture

This is an Angular 19 application built as a cryptocurrency dashboard with the following key architectural patterns:

### Core Structure
- **Standalone Components**: Uses Angular's standalone components pattern (no NgModules)
- **Dependency Injection**: Modern inject() function pattern throughout
- **Material Design**: Angular Material with cyan-orange theme
- **Chart Integration**: Uses Chart.js via ng2-charts for data visualization
- **Date Utilities**: date-fns library for timestamp/date conversions

### Key Directories
- `src/app/components/`: Feature components including dashboard, configuration, time-range-selector
- `src/app/services/`: CoinGecko API service for cryptocurrency data
- `src/app/dictinary/` (note spelling): TypeScript interfaces for API data structures
- `src/app/`: App configuration with providers for HTTP, Charts, and routing

### Data Flow
- **CoinGecoData Service**: Fetches live market data and historical price data from CoinGecko API
- **Dashboard Component**: Main view managing tiles and crypto selection via Material dialog
- **Dashboard Cards**: Individual crypto tiles with dynamic data binding
- **Time Range Selector**: Custom component for filtering historical data periods

### Key Services & APIs
- `CoinGecoData`: Primary service for cryptocurrency data (src/app/services/coin-geco-data.ts)
- Uses CoinGecko API endpoints for market data and historical charts
- Reactive programming with RxJS Observables and proper subscription management

### Component Architecture
- Dashboard uses Material grid layout for responsive tiles
- Dialog-based crypto selection with search/filter capabilities  
- Chart components integrate Chart.js with configurable time ranges
- Proper lifecycle management with OnDestroy for subscription cleanup

### Styling
- SCSS styling with Angular Material theming
- Responsive design using Material grid system
- Custom styling in component-specific .scss files

## TypeScript Configuration
- Uses strict TypeScript settings
- Interface definitions in `dictinary/` folder for API response types
- Modern Angular patterns with signals and standalone components