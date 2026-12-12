chrome.commands.onCommand.addListener(async (command, tab) => {
    if (command !== "analyze-question") return;

    try {
        const screenshot = await chrome.tabs.captureVisibleTab(
            tab.windowId,
            { format: "png" }
        );

        console.log("Screenshot size:", screenshot.length);

        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            args: [screenshot],
            func: (imageData) => {
                const img = document.createElement("img");

                img.src = imageData;

                Object.assign(img.style, {
                    position: "fixed",
                    top: "10px",
                    right: "10px",
                    width: "500px",
                    zIndex: "2147483647",
                    border: "2px solid red",
                    cursor: "pointer"
                });

                img.onclick = () => img.remove();

                document.body.appendChild(img);
            }
        });

    } catch (error) {
        console.error("Screenshot capture failed:", error);
    }
});