# 🦹 Villain's Superhero Database - README

## Project Overview
A web-based database application for tracking and analyzing superheroes. Built with vanilla JavaScript, HTML, and CSS - no frameworks or libraries required.

## Features Implemented

### Core Requirements ✅

#### 1. Data Fetching
- Uses `fetch` API to retrieve superhero data from: `https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json`
- Implements Promise-based data loading with `.then()` chains
- Parses JSON response and loads data into the application

#### 2. Data Display
Displays the following fields in a table format:
- **Icon** - Small image (`.images.xs`)
- **Name** - Hero name (`.name`)
- **Full Name** - Real identity (`.biography.fullName`)
- **Powerstats** - All stats (`.powerstats` - intelligence, strength, speed, durability, power, combat)
- **Race** - Species/race (`.appearance.race`)
- **Gender** - Gender (`.appearance.gender`)
- **Height** - Height values (`.appearance.height`)
- **Weight** - Weight values (`.appearance.weight`)
- **Place Of Birth** - Birthplace (`.biography.placeOfBirth`)
- **Alignment** - Good/bad/neutral (`.biography.alignment`)

#### 3. Pagination
- **Page size selector** with options: 10, 20, 50, 100, or "all results"
- **Default page size**: 20 heroes per page
- Navigation buttons: Previous/Next page
- Page info display showing current range (e.g., "Showing 1-20 of 731 heroes")

#### 4. Search Functionality
- **Interactive search**: Results filter on every keystroke (no search button needed)
- **Case-insensitive matching**
- Searches the name field by default
- Instant feedback as you type

#### 5. Sorting
- **Click column headers** to sort by that column
- **Initial state**: Sorted by name in ascending order
- **Toggle behavior**: First click = ascending, subsequent clicks toggle between ascending/descending
- **Smart sorting**:
  - Alphabetical sorting for text fields
  - Numerical sorting for number fields
  - Extracts numbers from strings (e.g., "78 kg" < "100 kg")
  - Missing/null values always appear last, regardless of sort direction
- **Visual indicators**: Shows ▲ or ▼ on sorted column headers

### Bonus Features ⭐

#### 1. Field-Specific Search
- **Dropdown selector** to choose which field to search:
  - Name
  - Full Name
  - Race
  - Place of Birth
  - Alignment

#### 2. Advanced Search Operators
Four operator modes available:
- **Include**: Default - finds items containing the search term
- **Exclude**: Finds items NOT containing the search term
- **Equal**: Exact match only
- **Fuzzy**: Flexible matching (finds characters in order, but not necessarily consecutive)

#### 3. Detail View
- **Click any hero row** to open a detailed modal
- Displays:
  - Large hero image
  - Complete biography (alter egos, aliases, first appearance, publisher)
  - Full appearance details (eye color, hair color, etc.)
  - All powerstats
  - Work information (occupation, base)
  - Connections (group affiliations, relatives)
- **Close button** to return to table view
- Click outside modal to close

#### 4. URL State Management
All application state is stored in the URL:
- Search term
- Search field
- Search operator
- Current sort column and direction
- Current page number
- Page size
- Selected hero (in detail view)

**Benefits**:
- Share exact search results via URL
- Browser back/forward buttons work correctly
- Bookmark specific searches
- Reload page maintains state

#### 5. Custom Design
- **Villain theme**: Dark purple/black background with neon green text
- **Retro aesthetic**: Terminal/hacker-style interface
- **Visual effects**: Glowing borders, shadows, hover states
- **Responsive layout**: Flexbox-based controls, mobile-friendly
- **Color scheme**:
  - Background: Purple-to-black gradient
  - Primary text: Neon green (#00ff00)
  - Headers/accents: Red (#ff0000)
  - Borders: Green with glow effects

## Technical Implementation

### Performance Optimizations
- **Efficient filtering**: Filters array once, stores result
- **Smart sorting**: Sorts only after filtering
- **Minimal re-renders**: Only updates DOM when necessary
- **No unnecessary API calls**: Data fetched once and cached

### Code Structure
```
- Data Layer: allHeroes (original data), filteredHeroes (after search)
- State Management: currentPage, pageSize, sortColumn, sortDirection
- Pure Functions: filterData(), sortData(), renderTable()
- Event Handlers: Search input, column clicks, pagination buttons
```

### Browser Compatibility
- Uses modern JavaScript (ES6+)
- Fetch API (supported in all modern browsers)
- No polyfills required
- CSS Grid/Flexbox for layout

## How to Use

### Basic Usage
1. Open `index.html` in a web browser
2. Wait for hero data to load
3. Browse the table of superheroes

### Searching
1. Type in the search box - results filter instantly
2. Change "Search Field" to search different properties
3. Change "Operator" for different search modes

### Sorting
1. Click any column header to sort by that column
2. Click again to reverse the sort order
3. Look for ▲ or ▼ to see current sort

### Pagination
1. Use "Page Size" dropdown to change number of results
2. Click "Previous"/"Next" to navigate pages
3. Select "All" to see all results on one page

### Detail View
1. Click on any hero row in the table
2. View complete information
3. Click X or outside the modal to close

### Sharing
- Copy the URL to share your current search/filter state
- URL automatically updates as you interact with the app

## File Structure
```
project/
├── index.html          # Single-file application
│   ├── HTML structure
│   ├── CSS styles
│   └── JavaScript logic
└── README.md           # This file
```

## Requirements Met
- ✅ Vanilla JavaScript only (no React, Vue, Svelte, etc.)
- ✅ Single-page application
- ✅ Fetch API with Promises
- ✅ All specified data fields displayed
- ✅ Pagination with configurable page size
- ✅ Interactive search
- ✅ Sortable columns with smart sorting
- ✅ Fast performance
- ✅ All bonus features implemented

## Future Enhancements (Optional)
- Export filtered results to CSV
- Save favorite heroes to localStorage
- Compare multiple heroes side-by-side
- Dark/light theme toggle
- Keyboard shortcuts for navigation
- Advanced filtering with multiple criteria
- Charts/graphs for powerstats analysis

## Notes
- Data source: Superhero API (open source)
- No authentication required
- No backend needed - runs entirely in browser
- Works offline after initial data load (cached by browser)

---

**Created for**: Villain's lair operations  
**Purpose**: Know thy enemy (especially yoga-pant-wearing ones)  
**Motto**: "With great data comes great villainy!"