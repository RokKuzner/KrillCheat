const apiKey = document.getElementById("apiKey");
const model = document.getElementById("model");
const effort = document.getElementById("effort");
const status = document.getElementById("status");

async function loadSettings() {
    await chrome.storage.local.setAccessLevel({
        accessLevel: "TRUSTED_CONTEXTS"
    });

    const settings = await chrome.storage.local.get({
        apiKey: "",
        model: "gpt-5.4-mini",
        effort: "medium"
    });

    apiKey.value = settings.apiKey;
    model.value = settings.model;
    effort.value = settings.effort;
}

document.getElementById("save").addEventListener("click", async () => {
    await chrome.storage.local.set({
        apiKey: apiKey.value.trim(),
        model: model.value.trim(),
        effort: effort.value
    });

    status.textContent = "Settings saved!";
});

loadSettings();