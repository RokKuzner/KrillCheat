chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "analyze-question") return;

    try {
        const screenshot = await chrome.tabs.captureVisibleTab(
            null,
            { format: "png" }
        );

        console.log("Screenshot captured successfully!");

        await chrome.tabs.create({
            url: screenshot
        });

    } catch (error) {
        console.error("Screenshot capture failed:", error);
    }
});