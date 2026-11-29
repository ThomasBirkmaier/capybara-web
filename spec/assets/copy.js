(function copyScript() {
    const { document, navigator, getSelection, setTimeout } = globalThis;
    let last = Promise.resolve();
    for (const button of document.querySelectorAll("button.rq-copy")) {
        button.hidden = false;
    }
    const select = (button) => {
        const value = button.parentElement?.querySelector(".rq-value");
        const selection = getSelection();
        if (value === null || value === undefined || selection === null) {
            return;
        }
        const range = document.createRange();
        range.selectNodeContents(value);
        selection.removeAllRanges();
        selection.addRange(range);
    };
    const copied = (button) => {
        const title = button.title;
        button.classList.add("rq-copied");
        button.title = "Copied";
        setTimeout(() => {
            button.classList.remove("rq-copied");
            button.title = title;
        }, 1200);
    };
    document.addEventListener("click", (event) => {
        const target = event.target;
        const button = typeof target?.closest === "function" ? target.closest("button.rq-copy") : null;
        if (button === null) {
            return;
        }
        const clipboard = navigator.clipboard;
        if (clipboard === undefined) {
            select(button);
            return;
        }
        last = clipboard.writeText(String(button.dataset["copy"])).then(() => {
            copied(button);
        }, () => {
            select(button);
        });
    });
    return { clicked: () => last };
})();
