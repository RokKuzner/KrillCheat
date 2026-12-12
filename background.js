import { SYSTEM_PROMPT } from "./prompt.js";
import { renderOverlay } from "./overlay.js";

async function analyzeQuestion(question) {
    const settings = await chrome.storage.local.get({
        apiKey: "",
        model: "gpt-5.4-mini",
        effort: "medium"
    });

    if (!settings.apiKey) {
        throw new Error("Please configure your OpenAI API key.");
    }

    const response = await fetch(
        "https://api.openai.com/v1/responses",
        {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${settings.apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: settings.model,
                reasoning: {
                    effort: settings.effort
                },
                store: false,
                instructions: SYSTEM_PROMPT,
                input: question
            })
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.error?.message || "OpenAI request failed."
        );
    }

    return data.output
        .filter(item => item.type === "message")
        .flatMap(item => item.content)
        .filter(item => item.type === "output_text")
        .map(item => item.text)
        .join("\n");
}

chrome.commands.onCommand.addListener(async (command, tab) => {
    if (command !== "analyze-question") return;

    try {
        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => {
                document.getElementById("krillcheat-overlay")?.remove();
            }
        });

        const [{ result: question }] =
            await chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: () => {
                    return document.querySelector(".ds-card .prompt")
                        ?.textContent.trim();
                }
            });

        if (!question) {
            throw new Error("No active question found.");
        }

        console.log("Question:", question);

        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            args: ["Analyzing question..."],
            func: renderOverlay
        });

        console.log("Analyzing the question...");

        const start = performance.now();
        const answer = await analyzeQuestion(question);

        console.log("Answer:", answer);
        console.log("Response time:", 
            (performance.now() - start) / 1000, "seconds"
        );

        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            args: [answer],
            func: renderOverlay
        });

    } catch (error) {
        console.error(error);

        await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            args: [error.message],
            func: renderOverlay
        });
    }
});