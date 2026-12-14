# Numerology Calculator

### Overview
Numerology Calculator is a small website which gives the user an objective introduction to Numerology, fetched dynamically from Wikipedia, and provides a Pythagorean Numerology reading based on their name and date of birth.

### Screenshots
![Numerology Calculator screenshot](images/Numerology-calc.png)
![Numerology About screenshot](images/Numerology-about.png)

### Features
#### JavaScript
This project consists of three JavaScript files and one inline JavaScript block on the index page.
The purpose of the inline JavaScript is to detect a mobile or desktop viewport by checking the display width,
inserting a particular CSS class using innerHTML in order to format an image appropriately.

#### `calculator.js`
Takes a name and date of birth as input, calculating a series of numerological numbers; *destiny*, *personality*, *soul urge*, and *life path*; based on a conversion chart, and a recursive summing function. For each number, the placeholder for a reading is fetched from a JSON file and injected as HTML with the number.
#### `navigation.js`
This file provides a navigation system by injecting innerHTML buttons/links onto each of the site's four pages.
The button of the current page is shown as a different colour (green). This is achieved by detecting the page,
then changing the class for the corresponding button.
#### `fetchWiki.js` 
This file fetches Wikipedia's entry on Numerology using the Wikimedia API which is displayed on the `about.html` page.

### Technologies
- HTML
- CSS
- JavaScript
- Bootstrap
- JSON
- Wikimedia API
### Project Structure
```text
Numerology Calculator/
├── index.html
├── calculator.html
├── about.html
├── references.html
├── css/
│   └── styles.css
├── js/
│   ├── calculator.js
│   ├── navigation.js
│   └── fetchWiki.js
├── data/
│   └── numerology.json
├── images/
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon.ico
│   ├── android-chrome-192x192.png
│   ├── apple-touch-icon.png
│   ├── numerology.png
│   └── site.webmanifest
├── .gitignore
└── TODO.txt
```
### Future Development
As per TODO.txt much of the data in the `numerology.json` file is incomplete, with placeholders standing in for readings. This is the main issue which needs to be addressed. Furthermore, the site could be optimised to display better on mobile browsers. 
### References
Numerology readings abridged from the following Cosmopolitan article:\
https://www.cosmopolitan.com/lifestyle/a39344504/name-numerology-destiny-number/
\
Image on home page from toppng.com; copyright: "Free for personal use".\
https://toppng.com/page/copyright-policy
