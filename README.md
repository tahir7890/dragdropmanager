# Drag & Drop Task Organizer

A modern, responsive task management application built with vanilla JavaScript, featuring drag-and-drop functionality similar to Trello. Organize your tasks into lists and cards with an intuitive interface.

## ✨ Features

### Core Functionality
- **Create Lists**: Organize tasks into customizable lists
- **Create Cards**: Add detailed task cards with titles and descriptions
- **Drag & Drop**: Move cards between lists with smooth drag-and-drop interactions
- **Persistent Storage**: All data is automatically saved to localStorage

### User Experience
- **Modern UI**: Beautiful gradient design with glassmorphism effects
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Editing**: Click to edit list titles and card content inline
- **Modal Dialogs**: Clean forms for adding and editing content
- **Visual Feedback**: Hover effects, animations, and drag indicators

### Advanced Features
- **Inline Editing**: Click on titles to edit them directly
- **Card Descriptions**: Add optional descriptions to your task cards
- **Delete Confirmation**: Safe deletion with confirmation dialogs
- **Keyboard Support**: Use Enter key to submit forms
- **Empty State**: Helpful guidance when starting fresh

## 🚀 Getting Started

### Prerequisites
- Modern web browser with JavaScript enabled
- No additional dependencies or build tools required

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. Start organizing your tasks!

### File Structure
```
task-organizer/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## 📱 How to Use

### Creating Lists
1. Click the "Add List" button in the header
2. Enter a list title
3. Press Enter or click "Create List"

### Adding Cards
1. Click "Add Card" at the bottom of any list
2. Enter a card title (required)
3. Optionally add a description
4. Press Enter or click "Add Card"

### Moving Cards
1. Click and drag any card
2. Drop it onto another list
3. The card will automatically move to the new location

### Editing Content
- **List Titles**: Click on the list title to edit inline
- **Card Titles**: Click on the card title to edit inline
- **Card Details**: Use the edit button to modify titles and descriptions

### Deleting Items
- **Lists**: Click the trash icon in the list header
- **Cards**: Click the trash icon on the card
- Confirmation dialogs prevent accidental deletions

## 🛠️ Technical Implementation

### Architecture
- **Class-based Design**: Uses ES6 classes for clean organization
- **Event Delegation**: Efficient event handling for dynamic content
- **Modular Functions**: Separated concerns for maintainability

### Drag & Drop
- **HTML5 Drag API**: Native browser drag-and-drop functionality
- **Visual Feedback**: Drag indicators and drop zone highlighting
- **State Management**: Proper handling of drag states and data transfer

### Data Persistence
- **localStorage**: Automatic saving of all changes
- **JSON Serialization**: Efficient data storage and retrieval
- **Error Handling**: Graceful fallbacks for storage issues

### Responsive Design
- **CSS Grid & Flexbox**: Modern layout techniques
- **Media Queries**: Mobile-first responsive design
- **Touch-Friendly**: Optimized for both mouse and touch interactions

## 🎨 Customization

### Styling
The application uses CSS custom properties and modern features:
- Gradient backgrounds
- Box shadows and borders
- Smooth transitions and animations
- Glassmorphism effects

### Adding Features
The modular JavaScript structure makes it easy to extend:
- Add new card types
- Implement user authentication
- Add due dates and priorities
- Integrate with external APIs

## 🌐 Browser Support

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the application.

## 🎯 Future Enhancements

- [ ] User accounts and cloud sync
- [ ] Due dates and reminders
- [ ] Card labels and colors
- [ ] List templates
- [ ] Export/import functionality
- [ ] Keyboard shortcuts
- [ ] Dark mode theme
- [ ] Mobile app version

---

**Built with ❤️ using vanilla JavaScript, HTML5, and CSS3**
