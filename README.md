# 🌍 Translate Desktop App

A modern, lightweight, and secure desktop translation application built with **Electron.js**. The application supports both a **Free Translation Mode** using a public API and an **AI-Powered Translation Mode** using the Anthropic Claude API for high-quality, context-aware translations.

---

## ✨ Features

- 🌐 Translate text between multiple languages
- 🆓 Free translation using the MyMemory Translation API
- 🤖 AI-powered translation using Claude API
- 🔒 Secure API key storage using the operating system's credential manager
- ⚡ Fast and responsive Electron desktop application
- 🎨 Clean and user-friendly interface
- 🔄 Easily switch between translation modes
- 💻 Cross-platform support (Windows, macOS, Linux)

---

## 🛠️ Technologies Used

- Electron.js
- HTML5
- CSS3
- JavaScript (ES6)
- Node.js
- MyMemory Translation API
- Anthropic Claude API
- Electron Builder

---

## 📂 Project Structure

```
translate-app/
│
├── package.json          # Project configuration
├── src/
│   ├── main.js           # Electron main process
│   ├── preload.js        # Secure bridge
│   ├── renderer.js       # Frontend logic
│   ├── index.html        # User Interface
│   ├── styles.css        # Styling
│   └── assets/
│       └── icon.png      # Application icon
│
└── README.md
```

---

## 🚀 Installation

### Clone the Repository

```bash
git clone https://github.com/your-username/translate-desktop-app.git
cd translate-desktop-app
```

### Install Dependencies

```bash
npm install
```

### Run the Application

```bash
npm start
```

---

## 📦 Build the Application

Build an installable version of the application.

### Windows

```bash
npm run dist:win
```

### macOS

```bash
npm run dist:mac
```

### Linux

```bash
npm run dist:linux
```

Or build for the current operating system:

```bash
npm run dist
```

The generated installer will be available inside the **dist/** folder.

---

## 🔑 Claude API Setup

1. Visit https://console.anthropic.com
2. Sign in or create an account.
3. Generate a new API Key.
4. Open the application.
5. Go to **Settings**.
6. Select **Claude API Mode**.
7. Paste your API Key.

The API key is securely stored using your operating system's credential manager and is never stored as plain text.

---

## 🌐 Translation Modes

### Free Mode

- Uses MyMemory Translation API
- No API key required
- Instant setup
- Suitable for everyday translations

### Claude API Mode

- Uses Anthropic Claude AI
- Context-aware translations
- Higher translation quality
- Secure API key storage

---

## 📸 Screenshots

> Add screenshots of your application here.

```
Home Screen
Translation Interface
Settings Window
```

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Added new feature"
```

4. Push the branch

```bash
git push origin feature-name
```

5. Create a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Your Name**

GitHub: https://github.com/your-username

---

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub.
