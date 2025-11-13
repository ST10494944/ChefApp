# 1 Chef Christoffel's Menu App

A mobile app built with React Native and TypeScript that allows guests to filter menu items by course and enables chefs to manage the menu by adding and removing items. The app includes dynamic price summaries, duplicate prevention, and a clean, responsive UI.

# 2 Features
- Add new menu items with name, course, and price
- Filter menu items by course (Starter, Main, Dessert)
- View full menu list
- Display average price per course
- Prevent duplicate entries
- Remove items from the menu
- Status bar feedback for actions
- Currency formatting for all prices

# 3 Tech Stack
- React Native
- TypeScript
- Expo
- @react-native-picker/picker

# 4 Installation
1. Clone the repo: `git clone <https://github.com/ST10494944/ChefApp
2. Run `npm install`
3. Start the app: `npm start` or `expo start`

# 5 Changelog
**Changes since Part 2:**
- Added filtering screen for guests to view items by course
- Moved "Add Menu Item" to a separate section
- Implemented average price summary per course
- Added duplicate entry prevention
- Styled price field in bold
- Fixed delete button reload bug
- Added status bar feedback messages
- Applied currency formatting using `Intl.NumberFormat`
- Improved spacing and visual separation in UI

**Refactoring:**
- Split logic into reusable functions
- Used TypeScript types for menu items
- Applied loops (`for`, `for in`, `while`) for calculations and rendering

# 6 Demo Video