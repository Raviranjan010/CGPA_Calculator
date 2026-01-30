# 🎓 CGPA Calculator Pro

A high-performance CGPA calculator featuring a professional dashboard design, interactive analytics, and real-time grade tracking.

![CGPA Calculator](https://img.shields.io/badge/version-3.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## ✨ Features

### 📊 Core Features
- **Multiple Semester Management** - Add, edit, and delete semesters with ease
- **Automatic CGPA Calculation** - Real-time calculation based on credits and grades
- **Smart Course Management** - Dynamic inputs with instant validation
- **Performance Tracking** - Visual dashboard showing current CGPA, total credits, and performance level
- **Interactive Analytics** - Beautiful SVG charts for GPA trends and grade distribution

### 💎 Pro Features
- **Glassmorphism UI** - A modern, frosted-glass aesthetic with dynamic gradients
- **CGPA Predictor** - Calculate required GPA to achieve your target CGPA
- **Data Export/Import** - Backup and restore your data in JSON format
- **Local Storage** - Your data is saved automatically in your browser
- **Dark/Light Theme** - Toggle between beautiful dark and light themes
- **Grade Scale Reference** - Quick reference for grade points

### 🎨 Design Features
- **Modern UI/UX** - Clean, intuitive interface with smooth animations
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Smooth Animations** - Delightful micro-interactions and transitions
- **Accessibility** - Keyboard shortcuts and accessible components

## 🚀 Quick Start

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cgpa-calculator.git
cd cgpa-calculator
```

2. **Open in browser**
```bash
# Simply open index.html in your web browser
# Or use a local server (recommended)
python -m http.server 8000
# Then visit http://localhost:8000
```

That's it! No build process or dependencies required.

## 📖 How to Use

### Adding a Semester

1. Click the **"Add Semester"** button in the top right
2. Enter a semester name (e.g., "Fall 2024")
3. Click **"Add Course"** to add courses
4. Fill in course details:
   - Course name
   - Credits
   - Grade (A+, A, B+, etc.)
5. Add more courses as needed
6. Click **"Save Semester"**

### Editing a Semester

1. Click the edit icon (pencil) on any semester card
2. Modify courses or semester details
3. Click **"Save Semester"**

### Using the CGPA Predictor

1. Enter your **Target CGPA**
2. Enter **Upcoming Credits** you'll be taking
3. Click **"Calculate Required GPA"**
4. The tool will tell you what GPA you need in upcoming courses

### Managing Your Data

#### Export Data
- Click **"Export Data"** to download your data as a JSON file
- Use this for backup or to transfer between devices

#### Import Data
- Click **"Import Data"** and select a previously exported JSON file
- Your data will be restored

#### Clear All Data
- Click **"Clear All"** to delete all semesters
- You'll be asked to confirm twice (be careful!)

## ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + K` - Open "Add Semester" modal
- `Escape` - Close any open modal

## 🎨 Customization

### Changing the Grade Scale

Edit the grade values in `script.js`:

```javascript
// In the addCourseInput function
<option value="10">A+ (10)</option>
<option value="9">A (9)</option>
// Modify these values as needed
```

### Changing Colors

Edit CSS variables in `style.css`:

```css
:root {
    --accent-primary: #667eea;
    --accent-secondary: #764ba2;
    /* Modify these for different color schemes */
}
```

## 🏗️ Project Structure

```
cgpa-calculator/
│
├── index.html          # Main HTML file
├── style.css           # Styles and animations
├── script.js           # Application logic
├── README.md           # Documentation
└── LICENSE             # License file
```

## 💾 Data Format

Exported data follows this JSON structure:

```json
{
  "version": "1.0",
  "exportDate": "2024-01-30T12:00:00.000Z",
  "cgpa": "8.50",
  "semesters": [
    {
      "name": "Fall 2024",
      "gpa": "8.75",
      "credits": 18,
      "courses": [
        {
          "name": "Data Structures",
          "credits": 4,
          "grade": 9
        }
      ]
    }
  ]
}
```

## 🌟 Features in Detail

### Performance Levels
- **Excellent**: CGPA ≥ 9.0
- **Very Good**: CGPA ≥ 8.0
- **Good**: CGPA ≥ 7.0
- **Average**: CGPA ≥ 6.0
- **Below Average**: CGPA ≥ 5.0
- **Poor**: CGPA < 5.0

### Grade Scale
| Grade | Points |
|-------|--------|
| A+    | 10.0   |
| A     | 9.0    |
| B+    | 8.0    |
| B     | 7.0    |
| C+    | 6.0    |
| C     | 5.0    |
| D     | 4.0    |
| F     | 0.0    |

## 🔧 Browser Support

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📱 Mobile Support

Fully responsive design works on:
- 📱 Mobile phones
- 📱 Tablets
- 💻 Laptops
- 🖥️ Desktops

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions
- [ ] Add semester-wise graphs
- [ ] Add PDF export functionality
- [ ] Add different grading systems (4.0 scale, percentage, etc.)
- [ ] Add course recommendations based on performance
- [ ] Add goal setting features
- [ ] Add comparison with class average

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Made with ❤️ by students, for students

## 🙏 Acknowledgments

- Design inspired by modern web applications
- Icons and UI patterns from contemporary design systems
- Font families: Outfit & JetBrains Mono from Google Fonts

## 📧 Support

If you have any questions or need help:
- Open an issue on GitHub
- Star ⭐ the repository if you find it useful!

## 🗺️ Roadmap

- [x] v3.0: Complete UI Redesign (Professional Dashboard)
- [ ] v1.2: Add semester comparison
- [ ] v1.3: Add GPA trends over time
- [ ] v2.0: Add cloud sync functionality
- [ ] v2.1: Add collaborative features
- [ ] v3.0: Mobile app version

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/cgpa-calculator?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/cgpa-calculator?style=social)

---

**⭐ Star this repository if it helped you!**
