chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "analyze-question") return;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => alert("Kirllion Assistant activated!")
    });
});