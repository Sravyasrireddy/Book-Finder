# 📚 Book Finder Web App

A modern, responsive React web application for discovering and managing your favorite books using the OpenLibrary API.

**Candidate ID: Naukri0925**

## ✨ Features

### 🔍 Search & Filters
- **Search by title**: Find books by entering any search term
- **Advanced filters**: Filter by author, publication year, and language
- **Reset functionality**: Clear all filters with one click
- **Debounced search**: API calls are optimized to prevent excessive requests

### 📱 Responsive Design
- **Mobile-first approach**: Optimized for all device sizes
- **3+ breakpoints**: Mobile, tablet, and desktop layouts
- **Touch-friendly**: Optimized for mobile interactions

### ❤️ Favorites System
- **Save books**: Add books to your personal favorites
- **Local storage**: Favorites persist between sessions
- **Toggle view**: Switch between all books and favorites only
- **Saved count**: See how many books you've saved in the header

### 📖 Book Details
- **Rich information**: View comprehensive book details
- **Modal interface**: Clean, accessible detail view
- **Cover images**: High-quality book covers from OpenLibrary
- **Subjects & descriptions**: Explore book content and themes

### 🎨 User Experience
- **Dark/Light theme**: Toggle between themes
- **Loading states**: Visual feedback during searches
- **Error handling**: Graceful error messages
- **Empty states**: Helpful guidance when no results found
- **Pagination**: Navigate through search results

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd book-finder
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
# or
pnpm build
```

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # App header with navigation
│   ├── SearchBar.tsx   # Search input component
│   ├── Filters.tsx     # Filter controls
│   ├── BookGrid.tsx    # Book results grid
│   ├── BookCard.tsx    # Individual book card
│   ├── BookModal.tsx   # Book details modal
│   └── Pagination.tsx  # Navigation controls
├── hooks/              # Custom React hooks
│   ├── useFavorites.ts # Favorites management
│   └── useDebouncedSearch.ts # Search optimization
├── services/           # API services
│   └── openLibraryService.ts # OpenLibrary API integration
├── types/              # TypeScript type definitions
│   └── index.ts       # App interfaces
├── App.tsx            # Main application component
├── main.tsx           # React entry point
└── index.css          # Global styles
```

## 🔧 Technologies Used

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **CSS Variables** - Dynamic theming system
- **OpenLibrary API** - Free book data and covers
- **Local Storage** - Client-side data persistence

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (4+ columns)
- **Tablet**: 768px - 1199px (2-3 columns)
- **Mobile**: 480px - 767px (1-2 columns)
- **Small Mobile**: <480px (1 column)

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#3b82f6)
- **Secondary**: Gray (#64748b)
- **Success**: Green (#10b981)
- **Error**: Red (#ef4444)
- **Accent**: Orange (#f59e0b)

### Typography
- **System fonts** for optimal performance
- **Responsive sizing** across breakpoints
- **Accessible contrast** ratios

### Components
- **Consistent spacing** using CSS variables
- **Smooth transitions** for interactions
- **Shadow system** for depth
- **Border radius** for modern aesthetics

## 🔌 API Integration

### OpenLibrary Search API
- **Endpoint**: `https://openlibrary.org/search.json`
- **Rate limiting**: No strict limits
- **Response format**: JSON with book metadata
- **Cover images**: Available via cover ID

### Book Details API
- **Endpoint**: `https://openlibrary.org/works/{workId}.json`
- **Rich data**: Descriptions, subjects, excerpts
- **Author information**: Detailed author data
- **Publication details**: Publisher, format, pages

## 🧪 Testing & Quality

- **TypeScript**: Compile-time error checking
- **ESLint**: Code quality and consistency
- **Responsive testing**: Cross-device compatibility
- **Accessibility**: ARIA labels and keyboard navigation

## 🚀 Performance Features

- **Debounced search**: Prevents excessive API calls
- **Image optimization**: Lazy loading and fallbacks
- **Efficient rendering**: React optimization patterns
- **Minimal bundle**: Tree-shaking and code splitting

## 📋 Browser Support

- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **Mobile browsers**: iOS Safari, Chrome Mobile
- **Progressive enhancement**: Graceful degradation

## 🤝 Contributing

This is an internship assignment for Aganitha Cognitive Solutions.

**Candidate**: Naukri0925

## 📄 License

This project is created for educational and internship purposes.

## 🙏 Acknowledgments

- **OpenLibrary** for providing free book data
- **React team** for the amazing framework
- **Vite team** for the fast build tool
- **Aganitha Cognitive Solutions** for the assignment opportunity

---

**Built with ❤️ by Naukri0925**
