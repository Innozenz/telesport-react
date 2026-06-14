# TéléSport - Olympic Games History

Interactive web application to visualize the historical performances of countries at the Olympic Games.

## 🚀 Features

- **Interactive Dashboard**: Medal visualization by country with a Pie chart
- **Country Detail**: Detailed statistics and medal evolution with a Line chart
- **Navigation**: Click on a country in the chart to access its details
- **404 Page**: Graceful handling of unknown routes
- **Responsive Design**: Optimized for desktop and mobile
- **Error Handling**: Dedicated loading states and error messages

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
│   └── chartjs.config.ts
├── models/              # TypeScript interfaces
│   └── olympic.model.ts
├── data/                # Static data (API mock)
│   └── olympics.data.ts
├── services/            # Business logic and data access
│   └── olympic.service.ts
├── hooks/               # Custom React Hooks
│   ├── useOlympicsData.ts
│   └── useCountryData.ts
├── components/          # Reusable UI components
│   ├── Indicator.tsx
│   ├── Loading.tsx
│   └── ErrorMessage.tsx
├── pages/               # Application pages
│   ├── Home.tsx
│   ├── CountryDetail.tsx
│   └── NotFound.tsx
├── router/              # Routing configuration
│   └── AppRouter.tsx
├── App.tsx              # Entry point
├── main.tsx             # React render
└── index.css            # Global styles
```

## 🔧 Tech Stack

- **React 19** — UI library with the latest features
- **TypeScript 5** — Strict static typing
- **Vite 7** — Fast build tool and development server
- **Tailwind CSS 4** — Utility-first CSS framework
- **React Router 6** — Client-side routing
- **Chart.js 4** — Interactive data visualization
- **ESLint** — Code quality and consistency

## 🏗️ Technical Choices

### Modular Architecture

The application follows the **Smart/Dumb Components** pattern:
- **Pages** (smart): orchestrate logic through hooks
- **Components** (dumb): purely presentational, reusable

### Custom Hooks

Custom hooks (`useOlympicsData`, `useCountryData`) centralize:
- Data fetching (simulating an API call)
- `loading` and `error` state management
- Data validation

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
