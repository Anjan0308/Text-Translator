# Translate — Desktop App

A simple desktop translation app with two modes:

- **Free mode** — uses a free public translation API (MyMemory). No setup, works immediately.
- **Claude API mode** — uses your own Anthropic API key for higher-quality, context-aware translation. Your key is stored encrypted on your machine (via the OS keychain / Windows Credential Manager / macOS Keychain / Linux libsecret) and is only ever sent to `api.anthropic.com`.

Switch between modes anytime from the Settings (gear icon) in the app.

## Running in development

```bash
npm install
npm start
```

## Building an installable app

This uses [electron-builder](https://www.electron.build/) to produce a real installer for your OS.

```bash
npm install

# Build for your current OS:
npm run dist

# Or target a specific platform:
npm run dist:win     # Windows .exe (NSIS installer)
npm run dist:mac     # macOS .dmg
npm run dist:linux   # Linux .AppImage
```

Output installers land in the `dist/` folder. Run the installer for your OS and the app will appear in your Start Menu / Applications / app launcher like any normal desktop app.

**Note:** building a Windows installer on macOS/Linux (or a macOS installer on Windows) generally requires extra setup (Wine, code signing, etc.) — it's most reliable to build on the OS you're targeting.

## Getting an Anthropic API key (for Claude API mode)

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Create an account / sign in, set up billing
3. Go to **API Keys** and create a new key
4. Paste it into Settings → Claude API mode in the app

Usage is billed per Anthropic's API pricing — each translation is a small number of tokens, so cost per translation is typically a small fraction of a cent.

## Project structure

```
translate-app/
  package.json        — app metadata + electron-builder config
  src/
    main.js            — Electron main process (window, secure key storage)
    preload.js         — secure bridge exposing limited APIs to the UI
    index.html         — app UI
    styles.css         — styling
    renderer.js         — app logic (both translation backends)
    assets/icon.png     — app icon
```
