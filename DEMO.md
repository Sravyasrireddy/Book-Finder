# 🚀 Book Finder App Demo Guide

## 🎯 Getting Started

1. **Start the app**: Run `npm run dev` and open `http://localhost:3000`
2. **Search for books**: Type any book title, author, or topic in the search bar
3. **Explore results**: Browse through the book cards displayed in a responsive grid

## ✨ Key Features to Try

### 🔍 Search & Discovery
- **Search by title**: Try searching for "Harry Potter", "The Hobbit", or "1984"
- **Wait for results**: The app uses debounced search (500ms delay) to optimize API calls
- **Browse results**: Scroll through the book grid to see covers, titles, and authors

### 🎛️ Advanced Filtering
- **Author filter**: Add an author name to narrow down results
- **Year filter**: Specify a publication year (e.g., "1997" for Harry Potter)
- **Language filter**: Filter by language code (e.g., "eng" for English)
- **Reset filters**: Use the reset button to clear all filters

### ❤️ Favorites System
- **Save books**: Click the heart icon (🤍) on any book card to add to favorites
- **View favorites**: Click the "❤️ Favorites Only" button in the header
- **Toggle back**: Click "📖 All Books" to return to full search results
- **Persistent storage**: Your favorites are saved in localStorage

### 📖 Book Details
- **Click any book**: Open the detailed modal view
- **Rich information**: View description, subjects, excerpts, and metadata
- **Favorite from modal**: Toggle favorites directly from the detail view
- **Close modal**: Click the X button or press Escape key

### 🎨 Theme Toggle
- **Switch themes**: Click the moon/sun icon (🌙/☀️) in the header
- **Dark mode**: Enjoy a dark theme for better reading experience
- **Light mode**: Switch back to the default light theme

### 📱 Responsive Design
- **Resize browser**: Try different window sizes to see responsive behavior
- **Mobile view**: Use browser dev tools to simulate mobile devices
- **Touch-friendly**: All interactions work on touch devices

## 🔧 Technical Features

### Performance
- **Debounced search**: Prevents excessive API calls while typing
- **Image optimization**: Book covers load with fallback placeholders
- **Efficient rendering**: React optimization for smooth scrolling

### User Experience
- **Loading states**: Visual feedback during searches
- **Error handling**: Graceful error messages for failed requests
- **Empty states**: Helpful guidance when no results found
- **Pagination**: Navigate through large result sets

### Accessibility
- **Keyboard navigation**: Use Tab, Enter, and Escape keys
- **ARIA labels**: Screen reader friendly interface
- **High contrast**: Accessible color schemes in both themes

## 🎯 Sample Searches to Try

1. **"Harry Potter"** - Popular series with many results
2. **"The Lord of the Rings"** - Classic fantasy literature
3. **"1984"** - Dystopian fiction
4. **"Pride and Prejudice"** - Classic literature
5. **"The Great Gatsby"** - American literature

## 🐛 Troubleshooting

### Common Issues
- **No results**: Try broader search terms or check filters
- **Slow loading**: Check internet connection, API might be slow
- **Images not loading**: Some books may not have cover images

### Browser Support
- **Modern browsers**: Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile browsers**: iOS Safari, Chrome Mobile
- **JavaScript required**: App won't work without JavaScript enabled

## 🎉 Enjoy Exploring!

The Book Finder app is designed to be intuitive and user-friendly. Experiment with different searches, save your favorite books, and enjoy discovering new literature!

---

**Built with ❤️ by Naukri0925 for Aganitha Cognitive Solutions**
