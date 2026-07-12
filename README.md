<img width="1279" height="719" alt="Color-Changer" src="https://github.com/user-attachments/assets/https://github.com/ayaz300/Color-Changer/blob/main/Color-Changer.png" />
# 🎨 Color Changer

A simple and interactive **Color Changer Web Application** built using **HTML, CSS, and JavaScript**. This project allows users to change the webpage background color with a single click and also generate random colors dynamically.

This project is beginner-friendly and demonstrates the basics of:
- DOM manipulation
- JavaScript functions
- Event handling
- CSS styling and animations

---

## 🌟 Features

✅ Change background color instantly  
✅ Red, Blue, Green, and Yellow color buttons  
✅ Random color generator  
✅ Smooth background transition effect  
✅ Button hover animation  
✅ Clean and simple user interface  
✅ Lightweight and fast performance  

---

## 📸 Preview

https://github.com/ayaz300/Color-Changer/blob/main/Color-Changer.png

> Add your project screenshot by uploading an image named `https://github.com/ayaz300/Color-Changer/blob/main/Color-Changer.png` in your repository.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure of the webpage |
| CSS3 | Styling, animations, and layout |
| JavaScript | Adding functionality and interactivity |

---

## 📂 Project Structure

```
Color-Changer/
│
├── index.html        # Main HTML structure
├── style.css         # CSS styling
├── script.js         # JavaScript logic
└── README.md         # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/ayaz300/color-changer.git
```

### 2. Open the project folder

```bash
cd color-changer
```

### 3. Run the project

Open:

```
index.html
```

in any modern web browser.

No installation or dependencies are required.

---

## 🎮 How to Use

1. Open the website.
2. Click any color button:
   - 🔴 Red
   - 🔵 Blue
   - 🟢 Green
   - 🟡 Yellow
3. The background color will change instantly.
4. Click the 🌈 Random button to generate a random background color.

---

## 💻 Code Explanation

### Changing Background Color

JavaScript changes the page background using DOM manipulation:

```javascript
document.body.style.backgroundColor = "red";
```

### Random Color Generator

The random button selects a color from an array:

```javascript
let randomColor = colors[Math.floor(Math.random() * colors.length)];

document.body.style.backgroundColor = randomColor;
```

---

## 🎨 UI Features

### Button Animation

Buttons have hover effects using CSS:

```css
button:hover {
    transform: scale(1.1);
}
```

This creates a smooth zoom animation when the user moves the mouse over a button.

---

## 📱 Responsive Design

The project works on:

- 💻 Desktop
- 💻 Laptop
- 📱 Mobile devices
- 📱 Tablets

---

## 🔮 Future Improvements

Some features that can be added:

- 🎨 Custom color picker
- 🔢 Display HEX/RGB color codes
- 📋 Copy color code button
- 🌙 Dark mode support
- 💾 Save favorite colors
- 🎭 Add more animation effects
- 📱 Improve mobile UI

---

## 🤝 Contributing

Contributions are welcome!

If you want to improve this project:

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Make your changes
4. Commit your changes

```bash
git commit -m "Added new feature"
```

5. Push to your branch

```bash
git push origin feature-name
```

6. Open a Pull Request

---

## 🐛 Bug Reports

If you find any bugs or have suggestions, feel free to open an issue in the GitHub repository.

---

## 👨‍💻 Author

**Your Name**

GitHub:  [
https://github.com/ayaz300

---

## ⭐ Support

If you like this project, consider giving it a ⭐ star on GitHub.

Thank you for checking out this project! 🎨✨
