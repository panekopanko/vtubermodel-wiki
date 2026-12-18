// vtubermodel.wiki: small progressive enhancements. Every page works without JS.
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
  };
  const money = (n) => "$" + n.toLocaleString("en-US");

  // ── Mobile sidebar toggle ────────────────────────────────────────────────
  const toggle = $(".wiki__navtoggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      $("#wiki-nav-panel").classList.toggle("is-open", open);
    });
  }
  // Keep the active sidebar link in view
  const active = $(".wiki-nav .is-active");
  const panel = $(".wiki__navpanel");
  if (active && panel && panel.scrollHeight > panel.clientHeight) {
    panel.scrollTop = active.offsetTop - panel.clientHeight / 3;
  }

  // ── "/" opens search ─────────────────────────────────────────────────────
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || /input|textarea|select/i.test(document.activeElement.tagName)) return;
    const btn = document.getElementById("search-button");
    if (btn) { e.preventDefault(); btn.click(); }
  });

  // ── YouTube: load the player only when clicked ──────────────────────────
  $$("[data-yt]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = btn.dataset.yt;
      f.title = btn.getAttribute("aria-label").replace(/^Play /, "");
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      f.className = "wiki-video__frame";
      btn.replaceWith(f);
    })
  );

  // ── Checklist ────────────────────────────────────────────────────────────
  $$("[data-checklist]").forEach((box) => {
    const key = box.dataset.checklist;
    const inputs = $$("input[type=checkbox]", box);
    const done = new Set(store.get(key, []));
    const render = () => {
      const n = inputs.filter((i) => i.checked).length;
      $("[data-done]", box).textContent = n;
      $(".wiki-checklist__fill", box).style.width = (n / inputs.length) * 100 + "%";
    };
    inputs.forEach((i) => {
      i.checked = done.has(i.value);
      i.addEventListener("change", () => {
        store.set(key, inputs.filter((x) => x.checked).map((x) => x.value));
        render();
      });
    });
    $("[data-reset]", box).addEventListener("click", () => {
      inputs.forEach((i) => (i.checked = false));
      store.set(key, []);
      render();
    });
    render();
  });

  // ── Tag filter (resources) ───────────────────────────────────────────────
  $$("[data-filter]").forEach((box) => {
    const cards = $$("[data-tags]", box);
    $$("[data-tag]", box).forEach((btn) =>
      btn.addEventListener("click", () => {
        const tag = btn.dataset.tag;
        $$("[data-tag]", box).forEach((b) => b.classList.toggle("is-on", b === btn));
        let n = 0;
        cards.forEach((c) => {
          const show = !tag || c.dataset.tags.split(" ").includes(tag);
          c.hidden = !show;
          if (show) n++;
        });
        $("[data-count]", box).textContent = n;
      })
    );
  });

  // ── Tabs ─────────────────────────────────────────────────────────────────
  $$("[data-tabs]").forEach((box) => {
    const tabs = $$("[data-tab]", box);
    tabs.forEach((t) =>
      t.addEventListener("click", () => {
        tabs.forEach((x) => x.setAttribute("aria-selected", String(x === t)));
        $$("[data-panel]", box).forEach((p) => (p.hidden = p.dataset.panel !== t.dataset.tab));
      })
    );
  });

  // ── Physics presets: copy as text ───────────────────────────────────────
  $$("[data-pp-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = $(".wiki-pp__text", btn.closest(".wiki-pp__card")).textContent;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied";
      } catch {
        btn.textContent = "Copy failed";
      }
      setTimeout(() => (btn.textContent = "Copy settings"), 1500);
    });
  });

  // ── Blueprints: copy / download ──────────────────────────────────────────
  $$(".wiki-bp").forEach((bp) => {
    const json = () => $("code", bp).textContent;
    const copy = $("[data-copy]", bp);
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(json());
        copy.textContent = "Copied!";
      } catch {
        copy.textContent = "Copy failed";
      }
      setTimeout(() => (copy.textContent = "Copy JSON"), 1600);
    });
    const dl = $("[data-download]", bp);
    dl.addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([json()], { type: "application/json" }));
      a.download = dl.dataset.download;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  });

  // ── Pipeline: highlight connected nodes ──────────────────────────────────
  $$("[data-pipeline]").forEach((box) => {
    const edges = JSON.parse($("[data-edges]", box).textContent);
    const nodes = $$("[data-node]", box);
    const linked = (id) => {
      // walk both directions so the whole chain lights up
      const seen = new Set([id]);
      const walk = (dir) => {
        let frontier = [id];
        while (frontier.length) {
          const next = [];
          edges.forEach((e) => {
            const [a, b] = dir ? [e.from, e.to] : [e.to, e.from];
            if (frontier.includes(a) && !seen.has(b)) { seen.add(b); next.push(b); }
          });
          frontier = next;
        }
      };
      walk(true); walk(false);
      return seen;
    };
    const on = (id) => {
      const s = linked(id);
      box.classList.add("is-focus");
      nodes.forEach((n) => n.classList.toggle("is-lit", s.has(n.dataset.node)));
    };
    const off = () => { box.classList.remove("is-focus"); nodes.forEach((n) => n.classList.remove("is-lit")); };
    nodes.forEach((n) => {
      n.addEventListener("mouseenter", () => on(n.dataset.node));
      n.addEventListener("focus", () => on(n.dataset.node));
      n.addEventListener("mouseleave", off);
      n.addEventListener("blur", off);
    });
  });

  // ── Cost estimator ───────────────────────────────────────────────────────
  $$("[data-estimator]").forEach((box) => {
    const d = JSON.parse($("[data-est-data]", box).textContent);
    const KEY = "vtw-estimator";
    const inputs = $$("input", box);
    const saved = store.get(KEY, {});
    inputs.forEach((i) => {
      if (i.type === "radio" && saved[i.name] !== undefined) i.checked = saved[i.name] === i.value;
      if (i.type === "checkbox") i.checked = !!saved[i.name];
    });
    const val = (name) => ($(`input[name="${name}"]:checked`, box) || {}).value;
    const render = () => {
      const lines = [];
      const type = val("est-type");
      $("[data-est-tiers]", box).hidden = type !== "live2d";
      if (type === "live2d") {
        lines.push(["Live2D art", d.live2dRig.low, d.live2dRig.high]);
        const t = d.rigTiers.find((x) => x.id === val("est-tier")) || d.rigTiers[1];
        lines.push([`${t.label} rig`, t.low, t.high]);
      } else if (type === "3d") {
        lines.push(["3D model", d.model3d.low, d.model3d.high]);
      } else if (type) {
        const t = d.modelTypes.find((x) => x.id === type);
        lines.push([t.label, t.low, t.high]);
      }
      ["extras", "hardware", "software"].forEach((g) =>
        d[g].forEach((x) => { if ($(`input[name="est-${x.id}"]`, box).checked) lines.push([x.label, x.low, x.high]); })
      );
      const lo = lines.reduce((a, l) => a + l[1], 0);
      const hi = lines.reduce((a, l) => a + l[2], 0);
      $("[data-est-sum]", box).textContent = lines.length ? (hi ? `${money(lo)} – ${money(hi)}` : "Free") : "$0";
      $("[data-est-lines]", box).innerHTML = lines.length
        ? lines.map((l) => `<li><span>${l[0]}</span><span>${l[2] ? money(l[1]) + "–" + money(l[2]) : "Free"}</span></li>`).join("")
        : '<li class="cs-muted">Pick a model type to start.</li>';
      const state = {};
      inputs.forEach((i) => {
        if (i.type === "radio" && i.checked) state[i.name] = i.value;
        if (i.type === "checkbox") state[i.name] = i.checked;
      });
      store.set(KEY, state);
    };
    inputs.forEach((i) => i.addEventListener("change", render));
    $("[data-est-reset]", box).addEventListener("click", () => {
      inputs.forEach((i) => (i.checked = i.name === "est-tier" && i.value === "standard"));
      render();
    });
    render();
  });

  // ── Scope document ───────────────────────────────────────────────────────
  $$("[data-scope]").forEach((form) => {
    const KEY = "vtw-scope";
    const saved = store.get(KEY, {});
    const fields = $$("input[name], textarea[name], select[name]", form);
    const multis = $$("[data-multi]", form);
    fields.forEach((f) => { if (saved[f.name] !== undefined) f.value = saved[f.name]; });
    const date = $('input[name="commissionDate"]', form);
    if (!date.value) date.value = new Date().toISOString().slice(0, 10);
    multis.forEach((m) => {
      const vals = saved[m.dataset.multi] || [];
      $$("input", m).forEach((i) => (i.checked = vals.includes(i.value)));
    });
    const save = () => {
      const s = {};
      fields.forEach((f) => (s[f.name] = f.value));
      multis.forEach((m) => (s[m.dataset.multi] = $$("input:checked", m).map((i) => i.value)));
      store.set(KEY, s);
    };
    form.addEventListener("input", save);
    form.addEventListener("change", save);
    $("[data-scope-print]", form).addEventListener("click", () => window.print());
    $("[data-scope-reset]", form).addEventListener("click", () => {
      if (!confirm("Clear the whole form?")) return;
      form.reset();
      date.value = new Date().toISOString().slice(0, 10);
      store.set(KEY, {});
    });
  });
})();
