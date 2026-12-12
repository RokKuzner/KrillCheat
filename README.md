# KrillCheat

![License](https://img.shields.io/github/license/RokKuzner/KrillCheat)
![Version](https://img.shields.io/badge/version-0.2.0-blue)
![Platform](https://img.shields.io/badge/platform-Chromium-green)
![GitHub stars](https://img.shields.io/github/stars/RokKuzner/KrillCheat)

An AI-powered Chromium extension for **Krillion** that helps you discover rare, valid answers using OpenAI's language models.

**Don't just find the right answer. Find the rarest one.**

## Features

- Direct question extraction from the game's HTML
- Lightweight, text-only API requests
- Three ranked answer suggestions optimized for rarity
- Keyboard shortcut activation
- Non-blocking in-game overlay
- Customizable OpenAI model
- Adjustable reasoning effort
- Persistent local settings
- Optimized instructions for answer rarity and validity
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
| Reasoning effort | Medium |

Your selected model must support the OpenAI Responses API and the configured reasoning effort.

Vision capabilities are no longer required.

#### Reasoning effort

| Effort | Characteristics |
|--------|-----------------|
| Low | Prioritizes response speed |
| Medium | Recommended balance between speed and answer quality |
| High | More extensive reasoning, potentially slower responses |

Krillion is a timed game. Higher reasoning effort may produce better suggestions but can also consume too much of the available time.

## Usage

1. Open Krillion.
2. Start a game.
3. When a question appears, press the KrillCheat keyboard shortcut.
4. KrillCheat extracts the question directly from the webpage.
5. The AI generates three recommended answers.
6. The answers appear in a floating overlay.
7. Choose an answer and enter it manually.

### Keyboard shortcuts

| Platform | Default shortcut |
|----------|------------------|
| macOS | Control + Shift + Y |
| Windows | Ctrl + Shift + Y |
| Linux | Ctrl + Shift + Y |

You can customize the keyboard shortcut by navigating to:

`chrome://extensions/shortcuts`

## How it works

KrillCheat extracts the current question directly from the game's Document Object Model (DOM) using the Chromium Extensions API.

The extracted question is sent as plain text to the OpenAI Responses API alongside specialized instructions.

The model generates candidate answers based on:

- Factual correctness
- Estimated rarity
- Likelihood of recognition by the game
- Natural and recognizable wording

The results are displayed in a lightweight overlay without interrupting gameplay.

### Answer optimization

Unlike conventional question-answering assistants, KrillCheat prioritizes uncommon answers rather than the most obvious ones.

The objective is to maximize the expected in-game score by balancing answer rarity against the probability of acceptance.

For example:

| Question | Common answer | Potentially rarer answer |
|----------|---------------|--------------------------|
| Name a country entirely south of the equator | Australia | Eswatini |
| Name a kind of suit you can wear | Tuxedo | Ghillie suit |
| Name something designed to be swung by hand | Sword | Flail |

Answer rarity is estimated by the model rather than obtained directly from the game's scoring database.

### Performance optimization

Earlier versions relied on screenshot capture and AI-powered image recognition.

KrillCheat now extracts questions directly from the game's HTML, eliminating:

- Screenshot capture
- Base64 image encoding
- Image transmission
- Visual question recognition

This reduces input token consumption, removes image-processing overhead and allows the use of text-only language models.

Actual response times depend on the selected model, reasoning effort, network connection and API availability.

## Technology

KrillCheat is built using:

- Vanilla JavaScript
- HTML and CSS
- Chromium Manifest V3
- Chrome Extensions API
- DOM extraction
- OpenAI Responses API

No package manager, external libraries, build process or dedicated backend is required.

## Project structure

```text
KrillCheat/
├── manifest.json    # Extension configuration
├── background.js    # Question extraction and API communication
├── prompt.js        # AI instructions and answer strategy
├── overlay.js       # In-game response overlay
├── options.html     # Settings interface
├── options.js       # Settings management
├── README.md
├── LICENSE
└── .gitignore
```

## Privacy and API costs

- Your OpenAI API key is stored locally in your browser.
- Only the extracted question and predefined AI instructions are sent to OpenAI when you activate the extension.
- Screenshots are no longer captured or transmitted.
- KrillCheat does not operate a separate backend or collect analytics.
- Your API key is not encrypted by the extension.
- API requests are configured with `store: false`.
- OpenAI's own API data-handling policies still apply.
- API usage may incur charges on your OpenAI account.
- A ChatGPT subscription does not automatically include API credits.

Never share your API key or commit it to a public repository.

For more information, see:

- [OpenAI API pricing](https://openai.com/api/pricing/)
- [OpenAI API documentation](https://platform.openai.com/docs)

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

Your existing settings should remain saved when updating the same extension installation.

## Troubleshooting

### The keyboard shortcut does not work

Check `chrome://extensions/shortcuts` and make sure the shortcut is assigned correctly and does not conflict with another extension.

### No active question found

Make sure:

- You are on the Krillion webpage.
- A question is currently visible.
- You are not on the results screen or main menu.
- You are using the latest version of KrillCheat.

Changes to the game's HTML structure may temporarily break question extraction.

If this happens, please open a GitHub issue.

### OpenAI returns an error

Verify that:

- Your API key is valid.
- Your OpenAI account has sufficient API credits or billing enabled.
- Your selected model is available to your API account.
- Your selected model supports the Responses API.
- Your selected model supports the configured reasoning effort.

### Responses take too long

Try selecting a lower reasoning effort or a faster compatible model in the extension options.

Medium is the recommended starting point, but Low may be more suitable for latency-sensitive gameplay.

### The answers are too common or unusual

AI-generated rarity estimates are not always accurate.

If you consistently encounter poor suggestions, consider adjusting the model or reasoning effort.

You can also report examples through GitHub issues to help improve the project's instructions.

### The extension does not reflect recent changes

Reload KrillCheat at `chrome://extensions`.

Note that changing default settings in the source code does not override previously saved user preferences.

## Roadmap

### Completed

- [x] Keyboard shortcut activation
- [x] Initial screenshot-based question recognition
- [x] OpenAI API integration
- [x] Persistent settings
- [x] Configurable model selection
- [x] Configurable reasoning effort
- [x] Non-blocking answer overlay
- [x] Direct DOM-based question extraction
- [x] Text-only API requests
- [x] Improved answer rarity instructions

### Planned

- [ ] Further answer rarity optimization
- [ ] Model and reasoning effort benchmarking
- [ ] Further response latency optimization
- [ ] Streaming AI responses
- [ ] Post-submission review mode
- [ ] Historical answer and score database
- [ ] Improved settings interface
- [ ] Improved error handling
- [ ] Automated tests
- [ ] Official GitHub releases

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
- Model benchmarking
- API response latency
- Token consumption optimization
- DOM extraction reliability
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
- Include performance measurements when proposing performance optimizations.

For significant architectural changes or major new features, consider opening an issue first to discuss your proposal.

### Reporting bugs

If you encounter a bug, open an [issue](https://github.com/RokKuzner/KrillCheat/issues) and include:

- A description of the problem
- Steps to reproduce it
- Expected and actual behavior
- Browser and operating system
- Selected AI model and reasoning effort
- Relevant error messages or screenshots

Make sure to remove any sensitive information before submitting an issue.

### Reporting poor AI answers

Examples of poor AI suggestions are particularly useful for improving KrillCheat.

When reporting one, consider including:

- The original question
- The suggested answers
- Whether the answers were accepted
- The resulting scores, if available
- The selected model and reasoning effort

### Requesting features

Have an idea for improving KrillCheat?

Open a [feature request](https://github.com/RokKuzner/KrillCheat/issues) describing your idea, its purpose and how it could benefit users.

## Disclaimer

KrillCheat is an independent experimental project and is not affiliated with Krillion or OpenAI.

AI-generated answers are not guaranteed to be correct, accepted by the game or achieve a particular score.

Use responsibly, respect the game's rules and avoid using the extension in competitive environments where external assistance is prohibited.

## License

This project is open-source software licensed under the [MIT License](LICENSE).

---

Developed by [Rok Kuzner](https://github.com/RokKuzner).

If you find KrillCheat useful, consider giving the repository a ⭐!
