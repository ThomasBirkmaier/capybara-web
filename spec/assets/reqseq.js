(function pageScript(settings) {
    const browser = globalThis;
    const { document, localStorage, matchMedia, getComputedStyle } = browser;
    const root = document.documentElement;
    const read = () => {
        try {
            const stored = localStorage.getItem("starlight-theme");
            return stored === "light" || stored === "dark" ? stored : "auto";
        }
        catch {
            return "auto";
        }
    };
    const store = (choice) => {
        try {
            localStorage.setItem("starlight-theme", choice === "auto" ? "" : choice);
        }
        catch {
            // A browser that keeps nothing for `file://` pages: the choice holds for this page.
        }
    };
    const system = () => (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    const selects = [...document.querySelectorAll("starlight-theme-select select")];
    // Diagrams: drawn one after the other, again on each change of the theme.
    const mermaid = browser.mermaid;
    const blocks = [...document.querySelectorAll("pre[data-rq-diagram]")];
    let queue = Promise.resolve();
    const colourOf = (variable) => {
        const probe = document.createElement("span");
        probe.style.color = `var(${variable})`;
        document.body.append(probe);
        const colour = getComputedStyle(probe).color;
        probe.remove();
        return colour;
    };
    const message = (error) => {
        if (error instanceof Error) {
            return error.message.startsWith("Edge limit exceeded.")
                ? error.message.replace(/\n[^]*$/u, "")
                : error.message;
        }
        if (typeof error === "object" && error !== null && "str" in error) {
            return String(error.str);
        }
        return String(error);
    };
    const image = (svg, source) => {
        const head = /<svg\b[^>]*>/u.exec(svg)?.[0] ?? "<svg>";
        const box = (/\bviewBox="([^"]*)"/u.exec(head)?.[1] ?? "")
            .trim()
            .split(/[\s,]+/u)
            .map(Number);
        const [width = 0, height = 0] = box.slice(2).map((v) => (Number.isFinite(v) ? Math.ceil(v) : 0));
        const sized = head
            .replace(/\s(?:width|height)="[^"]*"/gu, "")
            .replace(/\sstyle="[^"]*"/u, "")
            .replace(/^<svg\b/u, `<svg width="${String(width)}" height="${String(height)}"`);
        const img = document.createElement("img");
        img.className = "rq-diagram-image";
        img.width = width;
        img.height = height;
        img.alt = (/^\s*accTitle\s*:\s*(.*)$/mu.exec(source)?.[1] ?? "").trim() || "Diagram";
        img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace(head, () => sized))}`;
        return img;
    };
    const draw = async (api) => {
        const dark = root.dataset["theme"] === "dark";
        const roles = Object.fromEntries(Object.entries(settings.tokens).map(([role, variable]) => [role, colourOf(variable)]));
        const fontFamily = getComputedStyle(root).fontFamily;
        api.initialize({
            ...settings.mermaid,
            darkMode: dark,
            fontFamily,
            themeVariables: {
                darkMode: dark,
                fontFamily,
                ...Object.fromEntries(Object.entries(settings.colours).map(([name, role]) => [name, roles[role]])),
            },
            secure: [...settings.secure],
        });
        // Out of view but laid out, so that Mermaid can measure the text.
        const into = document.createElement("div");
        into.setAttribute("aria-hidden", "true");
        Object.assign(into.style, { position: "fixed", left: "-10000px", top: "0", visibility: "hidden" });
        document.body.append(into);
        for (const [index, block] of blocks.entries()) {
            const previous = block.previousElementSibling;
            if (previous?.classList.contains("rq-diagram-image") === true) {
                previous.remove();
            }
            const next = block.nextElementSibling;
            if (next?.classList.contains("rq-render-error") === true) {
                next.remove();
            }
            const source = block.textContent;
            try {
                await api.parse(source);
                const { svg } = await api.render(`rq-diagram-${String(index)}`, source, into);
                block.before(image(svg, source));
                block.hidden = true;
            }
            catch (error) {
                block.hidden = false;
                const shown = document.createElement("div");
                shown.className = "rq-render-error";
                const label = document.createElement("span");
                label.className = "rq-render-error-label";
                label.textContent = "Error";
                shown.append(label, document.createTextNode(` ${message(error)}`));
                block.after(shown);
            }
            finally {
                into.replaceChildren();
            }
        }
        into.remove();
    };
    // The guard of the drawings (see the file comment), once for the page: a policy a script adds to the head counts
    // from then on, besides the page's own, and what the page has loaded stays.
    let guarded = false;
    const guard = async () => {
        if (guarded) {
            return;
        }
        if (document.readyState !== "complete") {
            await new Promise((resolve) => {
                browser.addEventListener("load", resolve);
            });
        }
        const policy = document.createElement("meta");
        policy.setAttribute("http-equiv", "Content-Security-Policy");
        policy.setAttribute("content", settings.policy);
        document.head.append(policy);
        guarded = true;
    };
    const redraw = () => {
        if (mermaid === undefined || blocks.length === 0) {
            return queue;
        }
        // Mermaid would look for diagrams of its own when the page has loaded, before `draw` configures it.
        mermaid.startOnLoad = false;
        // A failed drawing leaves the page as it is and never stops the drawings of later theme changes.
        queue = queue
            .then(guard)
            .then(() => draw(mermaid))
            .catch(() => undefined);
        return queue;
    };
    const apply = (choice) => {
        const theme = choice === "auto" ? system() : choice;
        const changed = root.dataset["theme"] !== theme;
        root.dataset["theme"] = theme;
        for (const select of selects) {
            select.value = choice;
        }
        if (changed) {
            void redraw();
        }
    };
    for (const select of selects) {
        select.value = read();
        select.addEventListener("change", () => {
            const choice = ["dark", "light"].includes(select.value) ? select.value : "auto";
            store(choice);
            apply(choice);
        });
    }
    matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
        if (read() === "auto") {
            apply("auto");
        }
    });
    // The sidebar pane: a popover only below 50em; while it is open, the rest of the page takes no input.
    const pane = document.getElementById("starlight__sidebar");
    if (pane !== null) {
        const wide = matchMedia("(min-width: 50em)");
        const fit = () => {
            if (wide.matches) {
                pane.removeAttribute("popover");
            }
            else {
                pane.setAttribute("popover", "auto");
            }
        };
        fit();
        wide.addEventListener("change", fit);
        pane.addEventListener("toggle", (event) => {
            const open = event.newState === "open";
            for (const element of document.querySelectorAll(".main-frame, .sl-skip-link")) {
                element.toggleAttribute("inert", open);
            }
        });
    }
    return redraw();
})({"mermaid":{"startOnLoad":false,"securityLevel":"strict","deterministicIds":true,"suppressErrorRendering":true,"htmlLabels":false,"maxTextSize":50000,"maxEdges":500,"theme":"base"},"secure":["secure","securityLevel","startOnLoad","maxTextSize","suppressErrorRendering","maxEdges","theme","themeVariables","themeCSS","htmlLabels","fontFamily","deterministicIds","darkMode"],"policy":"img-src data:; font-src data:; style-src 'unsafe-inline'","colours":{"background":"sheet","primaryColor":"raised","primaryTextColor":"text","primaryBorderColor":"edge","secondaryColor":"sheet","secondaryTextColor":"text","secondaryBorderColor":"edge","tertiaryColor":"sheet","tertiaryTextColor":"text","tertiaryBorderColor":"rule","mainBkg":"raised","nodeBorder":"edge","clusterBkg":"sheet","clusterBorder":"rule","lineColor":"muted","textColor":"text","titleColor":"text","edgeLabelBackground":"sheet","noteBkgColor":"sheet","noteTextColor":"text","noteBorderColor":"rule","actorBkg":"raised","actorBorder":"edge","actorTextColor":"text","actorLineColor":"muted","signalColor":"text","signalTextColor":"text","labelBoxBkgColor":"raised","labelBoxBorderColor":"edge","labelTextColor":"text","loopTextColor":"text","activationBkgColor":"rule","activationBorderColor":"edge","sequenceNumberColor":"sheet","labelColor":"text","altBackground":"rule","stateBkg":"raised","stateLabelColor":"text","compositeBackground":"sheet","compositeTitleBackground":"raised","transitionColor":"muted","transitionLabelColor":"text","specialStateColor":"muted","errorBkgColor":"raised","errorTextColor":"text"},"tokens":{"text":"--sl-color-white","muted":"--sl-color-gray-3","rule":"--sl-color-gray-5","edge":"--sl-color-gray-4","sheet":"--sl-color-black","raised":"--sl-color-gray-6"}});
(function searchScript(settings) {
    const browser = globalThis;
    const { document, navigator, location } = browser;
    const field = document.querySelector("reqseq-search");
    const script = document.currentScript;
    if (field === null || script === null) {
        return;
    }
    const parts = [
        "button[data-open]",
        "kbd",
        "dialog",
        "form",
        "input",
        ".status",
        "ul.hits",
        "button.close",
    ].map((selector) => field.querySelector(selector));
    if (parts.includes(null)) {
        return;
    }
    const [open, kbd, dialog, form, input, status, hits, close] = parts;
    const root = (script.getAttribute("src") ?? "").replace(/[^/]*\/[^/]*$/u, "");
    const PAGE = 50;
    const label = "Search elements";
    input.placeholder = label;
    input.setAttribute("aria-label", label);
    if (/Mac|iPhone|iPad/u.test(navigator.platform)) {
        kbd.textContent = "\u2318 K";
        open.setAttribute("aria-keyshortcuts", "Meta+K");
    }
    field.hidden = false;
    // Lower case, and \u00df as ss, so that the upper-case spelling SS finds it.
    const fold = (text) => text.toLowerCase().replaceAll("\u00df", "ss");
    // One load at a time; a failed one is forgotten, so the next search tries again.
    let loading;
    const load = () => {
        if (loading === undefined) {
            const tag = document.createElement("script");
            const pending = new Promise((resolve, reject) => {
                tag.addEventListener("load", () => {
                    const index = browser.reqseqSearchIndex;
                    if (index === undefined) {
                        reject(new Error("the search index is empty"));
                        return;
                    }
                    resolve(index.elements.map(([identifier, shortId, title, type, id]) => ({
                        hay: fold(`${identifier}\n${shortId}\n${title}`),
                        identifier,
                        shortId,
                        title,
                        type: String(index.types[type]),
                        id,
                    })));
                });
                tag.addEventListener("error", () => {
                    reject(new Error("the search index did not load"));
                });
            });
            pending.catch(() => {
                tag.remove();
                loading = undefined;
            });
            loading = pending;
            tag.src = `${root}${settings.index}`;
            document.head.append(tag);
        }
        return loading;
    };
    const wordsOf = (query) => fold(query.normalize("NFC"))
        .split(/\s+/u)
        .filter((word) => word !== "");
    const pageOf = (item) => `${root}elements/${item.id}.html`;
    const row = (item) => {
        const entry = document.createElement("li");
        const link = document.createElement("a");
        link.href = pageOf(item);
        const name = document.createElement("strong");
        name.textContent = [item.identifier || item.shortId, item.title].filter((t) => t !== "").join(" ");
        const facts = document.createElement("span");
        facts.textContent = [item.type, ...(item.identifier === "" ? [] : [item.shortId])].join(" \u00b7 ");
        link.append(name, facts);
        entry.append(link);
        return entry;
    };
    const more = document.createElement("button");
    more.type = "button";
    more.className = "rq-search-more";
    more.hidden = true;
    hits.after(more);
    let found = [];
    let shown = 0;
    const showMore = () => {
        const next = found.slice(shown, shown + PAGE).map(row);
        hits.append(...next);
        shown += next.length;
        const rest = Math.min(PAGE, found.length - shown);
        more.hidden = rest === 0;
        more.textContent = `Show ${String(rest)} more`;
        return next[0];
    };
    /** The hits of `query` in `items` (see the file comment). */
    const hitsOf = (items, query) => {
        const words = wordsOf(query);
        const whole = words.join(" ");
        const first = [];
        const rest = [];
        for (const item of words.length === 0 ? [] : items) {
            if (words.every((word) => item.hay.includes(word))) {
                const exact = fold(item.identifier) === whole || fold(item.shortId) === whole;
                (exact ? first : rest).push(item);
            }
        }
        return [...first, ...rest];
    };
    let run = 0;
    /** Shows the hits of the current query; a later call wins over an earlier one still loading. */
    const render = async () => {
        const query = input.value;
        const mine = ++run;
        let items = [];
        let message = "";
        if (wordsOf(query).length > 0) {
            try {
                items = await load();
            }
            catch {
                message = "Search unavailable";
            }
        }
        if (mine !== run) {
            return;
        }
        found = hitsOf(items, query);
        shown = 0;
        hits.replaceChildren();
        showMore();
        status.textContent =
            message !== "" || wordsOf(query).length === 0
                ? message
                : found.length === 0
                    ? "No elements found"
                    : `${String(found.length)} ${found.length === 1 ? "element" : "elements"} found`;
    };
    const show = () => {
        dialog.showModal();
        input.focus();
        input.select();
        void load().catch(() => undefined);
        void render();
    };
    open.addEventListener("click", show);
    browser.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            if (dialog.open) {
                dialog.close();
            }
            else {
                show();
            }
        }
    });
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    close.addEventListener("click", () => {
        dialog.close();
    });
    input.addEventListener("input", () => {
        void render();
    });
    more.addEventListener("click", () => {
        showMore()?.querySelector("a")?.focus();
    });
    // Enter in the box opens the first hit, also when the index is still loading.
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        void load().then((items) => {
            const first = hitsOf(items, input.value)[0];
            if (first !== undefined) {
                location.assign(pageOf(first));
            }
        }, () => undefined);
    });
    // Up and Down move from the box through the hits to Show more and back; elsewhere the keys keep their meaning.
    dialog.addEventListener("keydown", (event) => {
        const stops = [input, ...hits.querySelectorAll("a"), ...(more.hidden ? [] : [more])];
        const at = stops.indexOf(document.activeElement);
        if ((event.key !== "ArrowDown" && event.key !== "ArrowUp") || at < 0) {
            return;
        }
        const next = event.key === "ArrowDown" ? Math.min(at + 1, stops.length - 1) : Math.max(at - 1, 0);
        stops[next]?.focus();
        event.preventDefault();
    });
})({"index":"assets/search-index.js"});
