(function listScript() {
    const { document } = globalThis;
    const escape = (text) => text.replace(/[&<>"']/gu, (c) => `&#${String(c.charCodeAt(0))};`);
    const counted = (n) => `${String(n)} ${n === 1 ? "element" : "elements"}`;
    const caret = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M17 9.17a1 1 0 0 0-1.41 0L12 12.71 8.46 9.17a1 1 0 1 0-1.41 1.42l4.24 4.24a1 1 0 0 0 1.42 0L17 10.59a1 1 0 0 0 0-1.42Z"/></svg>';
    const magnifier = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M21.71 20.29 18 16.61A9 9 0 1 0 16.61 18l3.68 3.68a1 1 0 0 0 1.42 0 1 1 0 0 0 0-1.39ZM11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Z"/></svg>';
    /** A chip `data-chip="<id>"` with the menu `values`, labelled `label`. */
    const chipOf = (id, label, values, alt = false) => `<details class="rq-chip${alt ? " rq-chip-alt" : ""}" data-chip="${id}"><summary></summary><div class="rq-chip-values" role="group" aria-label="${escape(label)}">${values}</div></details>`;
    /** The face of a chip: its label, the number of its chosen values (none: empty) and the mark of its menu. */
    const face = (label, chosen) => `${escape(label)}${chosen === 0 ? "" : ` <span class="rq-n">${String(chosen)}</span>`}${caret}`;
    const setUp = (box) => {
        const settings = JSON.parse(String(box.dataset["rqList"]));
        const tbody = box.querySelector("tbody");
        const count = box.querySelector(".rq-list-count");
        const rows = [...tbody.querySelectorAll("tr")].map((tr, index) => ({
            tr,
            index,
            q: String(tr.dataset["q"]),
            f: JSON.parse(String(tr.dataset["f"])),
            s: JSON.parse(String(tr.dataset["s"])),
            b: JSON.parse(tr.dataset["b"] ?? "[]"),
        }));
        const comparing = settings.compare;
        const filters = [
            ...settings.filters,
            ...(comparing === undefined ? [] : [{ label: comparing.label, values: comparing.values }]),
        ].map((filter, f) => ({ ...filter, f, chosen: new Set() }));
        // The filter and the column of the change since the chosen baseline, the last of each.
        const change = comparing === undefined ? undefined : filters[filters.length - 1];
        const changeColumn = settings.columns.length - 1;
        for (const row of rows) {
            row.f.push([]);
        }
        const state = {
            q: "",
            sort: -1,
            dir: 1,
            group: undefined,
            baseline: -1,
        };
        const chips = filters.map(({ label, f }) => chipOf(String(f), label, "")).join("");
        const groups = [{ label: "No grouping", f: -1 }, ...filters.filter((filter) => filter !== change)]
            .map(({ label, f }) => `<label><input type="radio" name="rq-group" data-group="${String(f)}"${f === -1 ? " checked" : ""}>${escape(label)}</label>`)
            .join("");
        const choice = comparing === undefined
            ? ""
            : chipOf("compare", "Compare with baseline", ["No baseline", ...comparing.baselines]
                .map((name, b) => `<label><input type="radio" name="rq-baseline" data-baseline="${String(b - 1)}"${b === 0 ? " checked" : ""}>${escape(name)}</label>`)
                .join(""), true);
        count.insertAdjacentHTML("beforebegin", `<div class="rq-qbar not-content">${magnifier}<input type="search" class="rq-search" autocomplete="off" placeholder="Filter by identifier, short ID or title" aria-label="Filter by identifier, short ID or title"><button type="button" class="rq-clear" hidden>Clear</button></div><div class="rq-pills not-content"><span class="rq-pg">${chips}</span><span class="rq-pg rq-pg-r">${choice}${chipOf("group", "Group", groups, true)}</span></div><div class="rq-tokens not-content"></div>`);
        // The number of rows stands in the search bar, before "Clear".
        box.querySelector(".rq-clear").before(count);
        const heads = [...box.querySelectorAll("thead th")];
        heads.forEach((th, c) => {
            th.innerHTML = `<button type="button" data-sort="${String(c)}">${escape(th.textContent)}</button>`;
        });
        const search = box.querySelector(".rq-search");
        if (change !== undefined) {
            box.querySelector(`[data-chip="${String(change.f)}"]`).hidden = true;
        }
        /** Shows the change since baseline `b` (-1: none) in its column and the filter `filter` (see the file comment). */
        const setBaseline = (filter, b) => {
            filter.chosen.clear();
            state.baseline = b;
            for (const radio of box.querySelectorAll("[data-baseline]")) {
                radio.checked = Number(radio.dataset["baseline"]) === b;
            }
            const on = b >= 0;
            box.querySelector(`[data-chip="${String(filter.f)}"]`).hidden = !on;
            // The list has the column of the change as its last.
            box.querySelector("thead th:last-child").hidden = !on;
            if (!on && state.sort === changeColumn) {
                state.sort = -1;
            }
            for (const row of rows) {
                const value = on ? row.b[b] : undefined;
                row.f[filter.f] = value === undefined ? [] : [value];
                row.s[changeColumn] = value ?? null;
                const cell = row.tr.querySelector("td:last-child");
                cell.hidden = !on;
                cell.textContent = value === undefined ? "" : String(filter.values[value]);
            }
        };
        const unsetBaseline = () => {
            if (change !== undefined) {
                setBaseline(change, -1);
            }
        };
        const clear = box.querySelector(".rq-clear");
        const tokens = box.querySelector(".rq-tokens");
        /** Whether `row` passes the search and every filter but `skip`. */
        const passes = (row, skip) => row.q.includes(state.q) &&
            filters.every((filter) => filter === skip ||
                filter.chosen.size === 0 ||
                row.f[filter.f]?.some((v) => filter.chosen.has(v)) === true);
        /** How two rows compare under the chosen sort. */
        const compare = (a, b) => {
            const x = a.s[state.sort];
            const y = b.s[state.sort];
            if (settings.columns[state.sort]?.total !== true && (x === null || y === null)) {
                return x === y ? a.index - b.index : x === null ? 1 : -1;
            }
            return (Number(x) - Number(y)) * state.dir || a.index - b.index;
        };
        const drawFilters = () => {
            for (const filter of filters) {
                const { label, f, chosen } = filter;
                const chip = box.querySelector(`[data-chip="${String(f)}"]`);
                const hits = filter.values.map(() => 0);
                for (const row of rows) {
                    if (passes(row, filter)) {
                        row.f[f]?.forEach((v) => {
                            hits[v] = Number(hits[v]) + 1;
                        });
                    }
                }
                chip.classList.toggle("rq-on", chosen.size > 0);
                chip.querySelector("summary").innerHTML = face(label, chosen.size);
                chip.querySelector(".rq-chip-values").innerHTML = filter.values
                    .map((value, v) => hits[v] === 0 && !chosen.has(v)
                    ? ""
                    : `<label><input type="checkbox" data-filter="${String(f)}" data-value="${String(v)}"${chosen.has(v) ? " checked" : ""}><span>${escape(value)}</span><span class="rq-n">${String(hits[v])}</span></label>`)
                    .join("");
            }
        };
        const drawTokens = () => {
            const shown = filters.flatMap(({ label, f, values, chosen }) => values.flatMap((value, v) => chosen.has(v)
                ? [
                    `<button type="button" data-remove="${String(f)}" data-value="${String(v)}" aria-label="Remove ${escape(`${label}: ${value}`)}">${escape(`${label}: ${value}`)} \u00d7</button>`,
                ]
                : []));
            const token = (what, label) => `<button type="button" data-remove="${what}" aria-label="Remove ${escape(label)}">${escape(label)} \u00d7</button>`;
            if (state.group !== undefined) {
                shown.push(token("group", `Grouped by ${state.group.label}`));
            }
            const baseline = comparing?.baselines[state.baseline];
            if (baseline !== undefined) {
                shown.push(token("baseline", `Compared with ${baseline}`));
            }
            tokens.innerHTML = shown.length === 0 ? '<span class="rq-hint">No filters.</span>' : shown.join("");
            clear.hidden = shown.length === 0 && state.q === "";
            const group = box.querySelector('[data-chip="group"]');
            group.classList.toggle("rq-on", state.group !== undefined);
            group.querySelector("summary").innerHTML = face("Group", state.group === undefined ? 0 : 1);
            if (comparing !== undefined) {
                const compare = box.querySelector('[data-chip="compare"]');
                compare.classList.toggle("rq-on", baseline !== undefined);
                compare.querySelector("summary").innerHTML = face("Compare", baseline === undefined ? 0 : 1);
            }
        };
        const draw = () => {
            const visible = rows.filter((row) => passes(row, undefined));
            const ordered = state.sort < 0 ? visible : [...visible].sort(compare);
            const nodes = [];
            const group = state.group;
            if (group === undefined) {
                nodes.push(...ordered.map((row) => row.tr));
            }
            else {
                const used = new Set();
                group.values.forEach((value, v) => {
                    const members = ordered.filter((row) => row.f[group.f]?.includes(v) === true);
                    if (members.length > 0) {
                        const head = document.createElement("tr");
                        head.innerHTML = `<th scope="colgroup" colspan="${String(settings.columns.length)}">${escape(`${group.label}: ${value} \u00b7 ${String(members.length)}`)}</th>`;
                        head.setAttribute("class", "rq-group");
                        nodes.push(head);
                        for (const row of members) {
                            nodes.push(used.has(row) ? row.tr.cloneNode(true) : row.tr);
                            used.add(row);
                        }
                    }
                });
            }
            tbody.replaceChildren(...nodes);
            count.textContent =
                visible.length === rows.length
                    ? counted(rows.length)
                    : `${String(visible.length)} of ${counted(rows.length)}`;
            heads.forEach((th, c) => {
                if (c === state.sort) {
                    th.setAttribute("aria-sort", state.dir > 0 ? "ascending" : "descending");
                }
                else {
                    th.removeAttribute("aria-sort");
                }
            });
            drawFilters();
            drawTokens();
        };
        const setGroup = (group) => {
            state.group = filters[group];
            for (const radio of box.querySelectorAll("[data-group]")) {
                radio.checked = Number(radio.dataset["group"]) === group;
            }
        };
        search.addEventListener("input", () => {
            state.q = search.value.trim().normalize("NFC").toLowerCase();
            draw();
        });
        box.addEventListener("change", (event) => {
            const target = event.target;
            const filter = filters[Number(target.dataset["filter"])];
            if (filter !== undefined) {
                const value = Number(target.dataset["value"]);
                if (target.checked) {
                    filter.chosen.add(value);
                }
                else {
                    filter.chosen.delete(value);
                }
                draw();
                // The redraw replaced the box just toggled: focus its new one, which stays unless no row has its value.
                for (const input of box.querySelectorAll(`[data-filter="${String(filter.f)}"][data-value="${String(value)}"]`)) {
                    input.focus();
                }
            }
            else if (target.dataset["group"] !== undefined) {
                setGroup(Number(target.dataset["group"]));
                draw();
            }
            else if (change !== undefined && target.dataset["baseline"] !== undefined) {
                setBaseline(change, Number(target.dataset["baseline"]));
                draw();
            }
        });
        box.addEventListener("click", (event) => {
            const target = event.target;
            const sort = target.closest("[data-sort]");
            const remove = target.closest("[data-remove]");
            if (sort !== null) {
                const column = Number(sort.dataset["sort"]);
                state.dir = state.sort === column ? -state.dir : 1;
                state.sort = column;
            }
            else if (remove !== null) {
                const what = remove.dataset["remove"];
                if (what === "group") {
                    setGroup(-1);
                }
                else if (what === "baseline") {
                    unsetBaseline();
                }
                else {
                    filters[Number(what)]?.chosen.delete(Number(remove.dataset["value"]));
                }
            }
            else if (target.closest(".rq-clear") !== null) {
                state.q = "";
                search.value = "";
                for (const filter of filters) {
                    filter.chosen.clear();
                }
                setGroup(-1);
                unsetBaseline();
            }
            else {
                return;
            }
            draw();
        });
        draw();
    };
    /** Closes each open menu of a chip but `keep`; one that held `focus` puts the focus on its chip. */
    const close = (keep, focus = null) => {
        for (const chip of document.querySelectorAll(".rq-list details.rq-chip[open]")) {
            if (chip !== keep) {
                chip.removeAttribute("open");
                if (focus?.closest(".rq-chip") === chip) {
                    chip.querySelector("summary").focus();
                }
            }
        }
    };
    document.addEventListener("click", (event) => {
        const target = event.target;
        // A click on a value of a menu redraws the menu, so its target can have left the page: it was inside.
        if (target.isConnected) {
            close(target.closest(".rq-chip"));
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            close(null, document.activeElement);
        }
    });
    for (const box of document.querySelectorAll(".rq-list[data-rq-list]")) {
        setUp(box);
    }
})();
