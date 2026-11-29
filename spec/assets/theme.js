(function themeScript() {
    const { document, localStorage, matchMedia } = globalThis;
    let stored;
    try {
        stored = localStorage.getItem("starlight-theme");
    }
    catch {
        stored = null;
    }
    const light = matchMedia("(prefers-color-scheme: light)").matches;
    document.documentElement.dataset["theme"] =
        stored === "light" || stored === "dark" ? stored : light ? "light" : "dark";
})();
