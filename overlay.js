export function renderOverlay(message) {
    document.getElementById("krillcheat-overlay")?.remove();

    const panel = document.createElement("div");
    panel.id = "krillcheat-overlay";

    Object.assign(panel.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        width: "260px",
        padding: "16px",
        background: "#071522",
        color: "#55d9ec",
        border: "1px solid #55d9ec",
        borderRadius: "12px",
        fontFamily: "system-ui, sans-serif",
        fontSize: "16px",
        boxShadow: "0 8px 30px #0006",
        zIndex: "2147483647"
    });

    const header = document.createElement("div");
    header.textContent = "KRILLCHEAT";

    Object.assign(header.style, {
        fontSize: "12px",
        fontWeight: "bold",
        fontStyle: "italic",
        letterSpacing: "2px",
        marginBottom: "12px",
        opacity: "0.5",
    });

    const close = document.createElement("button");
    close.textContent = "×";

    Object.assign(close.style, {
        position: "absolute",
        top: "8px",
        right: "10px",
        background: "transparent",
        border: "none",
        color: "#ffffff",
        fontSize: "22px",
        cursor: "pointer"
    });

    close.onclick = () => panel.remove();

    const content = document.createElement("div");
    content.textContent = message;
    content.style.whiteSpace = "pre-wrap";
    content.style.lineHeight = "1.8";

    panel.append(header, close, content);
    document.body.appendChild(panel);
}