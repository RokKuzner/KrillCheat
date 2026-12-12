# KrillCheat

![License](https://img.shields.io/github/license/RokKuzner/KrillCheat)
![Version](https://img.shields.io/badge/version-0.1.0-blue)
![Platform](https://img.shields.io/badge/platform-Chromium-green)
![GitHub stars](https://img.shields.io/github/stars/RokKuzner/KrillCheat)

An AI-powered Chromium extension for **Krillion** that helps you discover rare, valid answers using OpenAI's vision-capable models.

**Don't just find the right answer. Find the rarest one.**

## Features

- AI-powered screenshot analysis
- Three ranked answer suggestions optimized for rarity
- Keyboard shortcut activation
- Lightweight, non-blocking in-game overlay
- Customizable OpenAI model
- Adjustable reasoning effort
- Persistent local settings
- No external dependencies
- No backend server required
- Bring your own OpenAI API key

## Installation

KrillCheat is currently distributed as an unpacked Chromium extension.

### 1. Download KrillCheat

[**⬇ Download KrillCheat (ZIP)**](https://github.com/RokKuzner/KrillCheat/archive/refs/heads/main.zip)

Extract the downloaded ZIP file to a location of your choice.

Alternatively, clone the repository:

```bash
git clone https://github.com/RokKuzner/KrillCheat.git
```

### 2. Install the extension

1. Open Chrome or another compatible Chromium-based browser.
2. Navigate to `chrome://extensions`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked**.
5. Select the extracted KrillCheat folder containing `manifest.json`.

KrillCheat should now appear in your installed extensions.

Do not delete or move the extension folder after installation.

### 3. Configure OpenAI

1. Obtain an OpenAI API key from the [OpenAI API platform](https://platform.openai.com/api-keys).
2. Right-click the KrillCheat extension icon.
3. Select **Options**.
4. Enter your OpenAI API key.
5. Enter your preferred model ID.
6. Select your preferred reasoning effort.
7. Click **Save settings**.

#### Default configuration

| Setting | Default |
|---------|---------|
| Model | `gpt-5.4-mini` |
| Reasoning effort | High |

Your selected model must support image inputs and the configured reasoning effort.

Higher reasoning effort may improve answer quality but can increase response latency and API costs.

## Usage

1. Open Krillion.
2. Start a game.
3. When a question appears, press the KrillCheat keyboard shortcut.
4. KrillCheat captures and analyzes the visible webpage.
5. Three recommended answers appear in a floating overlay.
6. Choose an answer and enter it manually.

### Keyboard shortcuts

| Platform | Default shortcut |
|----------|------------------|
| macOS | Control + Shift + Y |
| Windows | Ctrl + Shift + Y |
| Linux | Ctrl + Shift + Y |

You can customize the keyboard shortcut by navigating to:

`chrome://extensions/shortcuts`

## How it works

KrillCheat uses the Chromium Extensions API to capture a screenshot of the active webpage and sends it directly to the OpenAI Responses API alongside game-specific instructions.

The model identifies the question and generates candidate answers based on:

- Factual correctness
- Estimated rarity
- Likelihood of recognition by the game

Unlike conventional question-answering assistants, KrillCheat prioritizes uncommon answers rather than the most obvious ones.

Answer rarity is estimated by the model rather than obtained directly from the game's scoring database.

## Technology

KrillCheat is built using:

- Vanilla JavaScript
- HTML and CSS
- Chromium Manifest V3
- Chrome Extensions API
- OpenAI Responses API

No package manager, external libraries, build process or dedicated backend is required.

## Project structure

```text
KrillCheat/
├── manifest.json    # Extension configuration
├── background.js    # Screenshot capture and API communication
├── prompt.js        # AI instructions
├── overlay.js       # In-game response overlay
├── options.html     # Settings interface
├── options.js       # Settings management
├── README.md
├── LICENSE
└── .gitignore
```

## Privacy and API costs

- Your OpenAI API key is stored locally in your browser.
- Screenshots are transmitted directly to OpenAI when you activate the extension.
- KrillCheat does not operate a separate backend or collect analytics.
- Your API key is not encrypted by the extension.
- API usage may incur charges on your OpenAI account.
- A ChatGPT subscription does not automatically include API credits.

Never share your API key or commit it to a public repository.

For more information, see [OpenAI API pricing](https://openai.com/api/pricing/).

## Updating

### If you downloaded the ZIP

1. Download the latest version from GitHub.
2. Extract the archive.
3. Replace the existing extension files.
4. Open `chrome://extensions`.
5. Click the reload button on KrillCheat.

### If you cloned the repository

Navigate to the repository directory and run:

```bash
git pull
```

Then reload the extension in your browser.

## Troubleshooting

### The keyboard shortcut does not work

Check `chrome://extensions/shortcuts` and make sure the shortcut is assigned correctly and does not conflict with another extension.

### OpenAI returns an error

Verify that:

- Your API key is valid.
- Your OpenAI account has sufficient API credits or billing enabled.
- Your selected model supports image inputs.
- Your selected model supports the configured reasoning effort.

### Responses take too long

Try selecting a lower reasoning effort or a faster compatible model in the extension options.

### The extension does not reflect recent changes

Reload KrillCheat at `chrome://extensions`.

## Roadmap

- [x] Keyboard shortcut activation
- [x] Screenshot capture
- [x] OpenAI API integration
- [x] Persistent settings
- [x] Configurable model selection
- [x] Configurable reasoning effort
- [x] Non-blocking answer overlay
- [ ] Improved answer rarity estimation
- [ ] Response latency optimization
- [ ] Post-submission review mode
- [ ] Historical answer and score database
- [ ] Improved settings interface

Have an idea for another feature? Open a GitHub issue!

## Contributing

Contributions are welcome! Whether you are fixing bugs, improving the AI prompt, optimizing performance or developing new features, your help is appreciated.

### Getting started

1. [Fork this repository](https://github.com/RokKuzner/KrillCheat/fork).

2. Clone your fork:

   ```bash
   git clone https://github.com/YOUR_USERNAME/KrillCheat.git
   cd KrillCheat
   ```

3. Add the original repository as an upstream remote:

   ```bash
   git remote add upstream https://github.com/RokKuzner/KrillCheat.git
   ```

4. Create a new branch:

   ```bash
   git checkout -b feature/your-feature
   ```

5. Make your changes.

6. Load the repository as an unpacked Chromium extension and test your changes.

7. Stage and commit your changes:

   ```bash
   git add .
   git commit -m "Describe your changes"
   ```

8. Push your branch:

   ```bash
   git push origin feature/your-feature
   ```

9. Open a pull request against the original repository's `main` branch.

### Areas for contribution

- AI answer accuracy and rarity estimation
- Prompt engineering
- API response latency
- Token consumption optimization
- User interface and experience
- Browser compatibility
- New features and customization options
- Security and privacy
- Bug fixes
- Documentation

### Contribution guidelines

- Keep code clean, readable and maintainable.
- Follow the existing project structure and coding style.
- Test your changes before submitting a pull request.
- Never commit API keys, credentials or sensitive information.
- Avoid introducing unnecessary dependencies.
- Keep pull requests focused on a specific improvement.
- Provide a clear description of your changes and their purpose.

For significant architectural changes or major new features, consider opening an issue first to discuss your proposal.

### Reporting bugs

If you encounter a bug, open an [issue](https://github.com/RokKuzner/KrillCheat/issues) and include:

- A description of the problem
- Steps to reproduce it
- Expected and actual behavior
- Browser and operating system
- Relevant error messages or screenshots

Make sure to remove any sensitive information before submitting an issue.

### Requesting features

Have an idea for improving KrillCheat? Open a [feature request](https://github.com/RokKuzner/KrillCheat/issues) describing your idea, its purpose and how it could benefit users.

## Disclaimer

KrillCheat is an independent experimental project and is not affiliated with Krillion or OpenAI.

AI-generated answers are not guaranteed to be correct, accepted by the game or achieve a particular score.

Use responsibly, respect the game's rules and avoid using the extension in competitive environments where external assistance is prohibited.

## License

This project is open-source software licensed under the [MIT License](LICENSE).

---

Developed by [Rok Kuzner](https://github.com/RokKuzner).

If you find KrillCheat useful, consider giving the repository a ⭐!
