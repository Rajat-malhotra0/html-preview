document.addEventListener("DOMContentLoaded", () => {
    const htmlInput = document.getElementById("html-input");
    const previewFrame = document.getElementById("preview-frame");
    const themeToggle = document.getElementById("theme-toggle");
    const newTabBtn = document.getElementById("new-tab-btn");
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector("i");

    // Default content
    const defaultContent = `<!DOCTYPE html>
<html>
<head>
<style>
    body {
        font-family: sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        margin: 0;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
    }
    .card {
        background: rgba(255, 255, 255, 0.2);
        padding: 2rem;
        border-radius: 1rem;
        backdrop-filter: blur(10px);
        box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        text-align: center;
    }
    h1 { margin-top: 0; }
</style>
</head>
<body>
    <div class="card">
        <h1>Hello World!</h1>
        <p>Edit the HTML on the left to see changes here.</p>
    </div>
</body>
</html>`;

    // Initialize editor with default content
    htmlInput.value = defaultContent;
    updatePreview();

    // Event Listeners
    htmlInput.addEventListener("input", updatePreview);
    themeToggle.addEventListener("click", toggleTheme);
    newTabBtn.addEventListener("click", openInNewTab);

    // Functions
    function updatePreview() {
        const content = htmlInput.value;
        const frameDoc =
            previewFrame.contentDocument || previewFrame.contentWindow.document;

        frameDoc.open();
        frameDoc.write(content);
        frameDoc.close();
    }

    function toggleTheme() {
        const currentTheme = htmlElement.getAttribute("data-theme");
        const newTheme = currentTheme === "light" ? "dark" : "light";

        htmlElement.setAttribute("data-theme", newTheme);

        // Update icon
        if (newTheme === "dark") {
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        } else {
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
        }
    }

    function openInNewTab() {
        const content = htmlInput.value;
        const newWindow = window.open();
        if (newWindow) {
            newWindow.document.open();
            newWindow.document.write(content);
            newWindow.document.close();
        } else {
            alert(
                "Please allow popups for this website to open the preview in a new tab."
            );
        }
    }
});
