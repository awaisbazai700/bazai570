# Random Joke Generator 😂

A fun and interactive web application that fetches random jokes from multiple external APIs!

## Features

### 🎯 Core Features
- **Random Jokes**: Get jokes from multiple reliable joke APIs
- **Multiple Categories**:
  - 🎲 Random - Mix of different joke types
  - 💻 Programming - Tech and developer jokes
  - 🚪 Knock-Knock - Classic knock-knock jokes
  - 😄 General - General humor

### 🎮 Interactions
- **Get New Joke** - Fetch a random joke with one click
- **Copy to Clipboard** - Easily copy jokes to share
- **Share** - Native sharing support (Twitter, social media, etc.)
- **Keyboard Shortcut** - Press 'J' to get a new joke instantly

### 📊 Tracking
- Displays total number of jokes loaded
- Real-time updates on interaction

### 🎨 Design
- Beautiful gradient backgrounds
- Smooth animations and transitions
- Fully responsive design (mobile & desktop)
- Modern UI with smooth interactions
- Loading states and error handling

## APIs Used

1. **JokeAPI** - https://v2.jokeapi.dev/joke/Any
   - Diverse joke collection
   - Safe mode available
   - Multiple categories

2. **Official Joke API** - https://official-joke-api.appspot.com/
   - Programming jokes
   - Knock-knock jokes
   - General jokes
   - Setup/punchline format

3. **Jokes.One API** - https://api.jokes.one/
   - Random jokes
   - Special categories
   - Reliable backup source

## How to Use

1. **Open the Application**
   - Open `index.html` in your web browser

2. **Get a Joke**
   - Click the "Get New Joke" button
   - Or press 'J' on your keyboard
   - Wait for the joke to load

3. **Change Category**
   - Use the dropdown menu to select a category
   - Click "Get New Joke" to fetch from that category

4. **Copy a Joke**
   - Click "Copy Joke" to copy to clipboard
   - Confirmation message will appear

5. **Share a Joke**
   - Click "Share" to open sharing options
   - Choose your preferred platform

## Technical Details

### Technologies Used
- **HTML5** - Structure
- **CSS3** - Styling with gradients and animations
- **Vanilla JavaScript** - Fetch API, DOM manipulation
- **External APIs** - Multiple joke sources

### Key Functions

```javascript
// Fetch joke based on category
fetchJoke()

// Get random joke from multiple sources
getRandomJoke()

// Get programming-specific jokes
getProgrammingJoke()

// Get knock-knock jokes
getKnockKnockJoke()

// Get general jokes
getGeneralJoke()

// Copy joke to clipboard
copyJoke()

// Share joke to social media
shareJoke()
```

### Error Handling
- Graceful fallbacks if one API fails
- User-friendly error messages
- Automatic retry mechanism
- Multiple API sources for redundancy

## Browser Compatibility

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Features Explained

### Loading States
- Shows "Loading..." message while fetching
- Pulse animation for visual feedback

### Error Handling
- Displays error messages if API fails
- Auto-dismisses after 4 seconds
- Suggests retry action

### Animations
- Smooth fade-in for new jokes
- Button hover effects
- Slide-in animation on page load

## API Response Formats

### JokeAPI Format
```json
{
  "error": false,
  "type": "single/twopart",
  "joke": "..."
}
```

### Official Joke API Format
```json
{
  "type": "general",
  "setup": "...",
  "punchline": "..."
}
```

## Troubleshooting

**Issue**: "Failed to load joke"
- **Solution**: Check your internet connection
- **Solution**: Try a different category
- **Solution**: Refresh the page

**Issue**: Jokes not loading
- **Solution**: APIs might be temporarily down
- **Solution**: Wait a moment and try again
- **Solution**: Use a different browser

**Issue**: Copy button not working
- **Solution**: Check browser permissions for clipboard
- **Solution**: Use a modern browser (Chrome, Firefox, Safari)

## Future Enhancements

- [ ] Add joke favorites/bookmarks
- [ ] Dark mode theme
- [ ] Joke history
- [ ] Rate jokes (funny/not funny)
- [ ] Filter by joke length
- [ ] Add sound effects
- [ ] Offline mode with cached jokes
- [ ] Language selection

## License

This project is open source and free to use.

## Credits

- Jokes provided by:
  - [JokeAPI](https://v2.jokeapi.dev/)
  - [Official Joke API](https://official-joke-api.appspot.com/)
  - [Jokes.One](https://api.jokes.one/)

Enjoy the laughs! 😂