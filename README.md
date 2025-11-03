# Movie Explorer 🎬

A modern movie exploration application built with Next.js 16, Material UI, and TMDB API. Browse, search, and discover movies with a responsive and user-friendly interface.

## 🚀 Features

- **Movie Browsing**: Browse through a vast collection of movies with infinite scrolling
- **Search Functionality**: Real-time search for movies by title
- **Filtering & Sorting**: Advanced filtering options and multiple sort criteria
- **Movie Details**: Detailed view for each movie with comprehensive information
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Server-Side Generation**: Optimized performance with SSG (Static Site Generation) and ISR (Incremental Static Regeneration)

## 🛠️ Tech Stack

- **Frontend Framework**: Next.js 16
- **UI Library**: Material UI v7
- **State Management**: React Context API
- **Data Fetching**: TanStack React Query
- **HTTP Client**: Axios
- **Language**: TypeScript
- **API**: TMDB (The Movie Database)

## 📁 Feature based(Modular based) project architecture

```
src/
├── app/                   # Next.js App Router components
│   ├── components/        # UI components
│   │   ├── Filter/
│   │   │   ├── Filters.tsx     # Movie filtering component
│   │   │   ├── SearchBar.tsx   # Search functionality
│   │   │   └── SortSelect.tsx  # Sorting options
│   │   ├── Movie/
│   │   │   ├──  MovieContent.tsx  # Manage movie list with filters and sorting UI
│   │   │   └──  MovieCard.tsx     # Individual movie card
│   ├── layout.tsx         # Root layout to manage application design and theme
│   └── page.tsx/          # Movie list page
├── constant/              # Constants and API configurations
├── customHooks/
│   ├── useMovie.ts        # Fetch movies with infinite scrolling and client-side search filtering
├── lib/                   # API client and utilities
├── providers/             # React Context providers
├── theme/                 # MUI theme customization
└── types/                 # TypeScript type definitions
```

## 🎯 Core Components

### MovieCard Component
- Displays movie poster, title, and basic information
- Responsive grid layout
- Click through to detailed view

### Filters Component
- Filter movies by various criteria
- Real-time filter application
- Clear filter options

### SearchBar Component
- Real-time search functionality
- Debounced search implementation
- Integration with TMDB API

## 🔄 State Management

The application uses React Context API for managing:
- Search queries
- Filter states
- Sorting preferences
- Global UI state

## 📡 API Integration

- Uses TMDB API for movie data
- Implemented with React Query for:
  - Caching
  - Auto-revalidation
  - Optimistic updates
  - Error handling

## ⚡ Performance Optimizations

- Static Site Generation (SSG) for movie details pages
- Incremental Static Regeneration (ISR) with 60s revalidation
- Client-side data caching with React Query
- Infinite scrolling for movie lists
- Image optimization with Next.js Image component
- Debounced search to minimize API calls

## 🔧 Setup & Installation

1. Clone the repository:
```bash
git clone https://github.com/pramod28121996/movie-explorer.git
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with your TMDB API key:
```env
NEXT_PUBLIC_TMDB_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🛡️ Error Handling

- Global error boundary for React components
- Next.js error pages for server-side errors
- Graceful fallbacks for API failures
- Loading states for better UX

## 🎨 Theming

- Customizable Material UI theme
- Dark/Light mode support
- Responsive breakpoints
- Consistent styling across components

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile devices (< 600px)
- Tablets (600px - 960px)
- Desktop (> 960px)

---

Built with ❤️ by Pramod Variya

