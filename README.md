# TéléSport - Olympic Games History

Interactive web application to visualize the historical performances of countries at the Olympic Games.

## 🚀 Features

- **Interactive Dashboard**: Medal visualization by country with a Pie chart (click to navigate)
- **Country Detail Page**: Detailed statistics (participations, medals, athletes) with a Line/Area chart showing medal evolution
- **Reusable HeaderComponent**: Shared header with title and dynamic indicators (KPIs)
- **SPA Navigation**: Seamless routing between Dashboard and Country Detail via React Router
- **404 Page**: Graceful handling of unknown routes
- **Error Handling**: Loading spinner, empty data message, error messages with back link, invalid country ID detection
- **Responsive Design**: 3 breakpoints — mobile (≤640px), tablet (640–1024px), desktop (≥1024px)
- **Accessibility**: `aria-label` on charts and navigation links, AA contrast, visible focus

## 📋 Prerequisites

- **Node.js** 22 LTS or higher
- **npm** (included with Node.js)

## 🛠️ Installation

Clone the repository:

```bash
git clone https://github.com/Innozenz/telesport-react.git
cd telesport-react
```

Install dependencies:

```bash
npm install
```

## 🎯 Usage

### Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:5173](http://localhost:5173)

### Production Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── config/              # Third-party library configuration
│   └── chartjs.config.ts    # Chart.js modules registration (+ Filler)
├── models/              # TypeScript interfaces
│   └── olympic.model.ts     # Country and Participation interfaces
├── data/                # Static data (API mock)
│   └── olympics.data.ts
├── services/            # Business logic and data access
│   └── olympic.service.ts   # Fetching, calculations
├── hooks/               # Custom React Hooks
│   ├── useOlympicsData.ts   # All countries data with loading/error
│   └── useCountryData.ts    # Single country data by ID
├── components/          # Reusable UI components (dumb)
│   ├── HeaderComponent.tsx  # Shared header with title + indicators
│   ├── Indicator.tsx        # KPI card (title + value)
│   ├── Loading.tsx          # Loading spinner
│   └── ErrorMessage.tsx     # Error display with back link
├── pages/               # Application pages (smart)
│   ├── Home.tsx             # Dashboard with Pie chart
│   ├── CountryDetail.tsx    # Country detail with Line/Area chart
│   └── NotFound.tsx         # 404 page
├── router/              # Routing configuration
│   └── AppRouter.tsx        # Route definitions
├── App.tsx              # Application entry point
├── main.tsx             # React render (createRoot)
└── index.css            # Global styles (Tailwind CSS)
```

## 🔧 Tech Stack

- **React 19** — UI library with the latest features
- **TypeScript 5** — Strict static typing (no `any`)
- **Vite 7** — Fast build tool and development server
- **Tailwind CSS 4** — Utility-first CSS framework
- **React Router 6** — Client-side SPA routing
- **Chart.js 4** + **react-chartjs-2** — Interactive data visualization (Pie, Line/Area)
- **ESLint** — Code quality and consistency

## 🏗️ Technical Choices

### Modular Architecture

The application follows the **Smart/Dumb Components** pattern:
- **Pages** (smart): orchestrate logic through hooks, compose the UI
- **Components** (dumb): purely presentational, reusable via props

### HeaderComponent (Reusable)

Both pages share the same header structure (title + KPI indicators). The `HeaderComponent` accepts a title, optional subtitle, and a list of `IndicatorData` objects, iterating over them to render `Indicator` cards with a responsive grid.

### Custom Hooks

Custom hooks (`useOlympicsData`, `useCountryData`) centralize:
- Data fetching (simulating an API call with Promises)
- `loading` and `error` state management
- Data validation (invalid IDs, country not found)

### Responsive Design

The UI adapts to 3 breakpoints using Tailwind CSS responsive utilities:
- **Mobile** (≤640px): vertical stack, reduced padding
- **Tablet** (640–1024px): 2-column grid for indicators, full-width chart
- **Desktop** (≥1024px): full grid, large charts

### REST API Ready

The architecture is designed for a future REST API connection:
- Data is isolated in `data/`
- Services simulate asynchronous calls with Promises
- Switching to `fetch`/`axios` will only require changes in `services/`

For more details, see the [ARCHITECTURE.md](./ARCHITECTURE.md) file.

## 📚 Documentation

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Router Documentation](https://reactrouter.com)
- [Chart.js Documentation](https://www.chartjs.org/docs/latest/)

## 📝 License

This project is available for educational and personal use.

---

**Built with React 19 + TypeScript + Vite + Tailwind CSS**
