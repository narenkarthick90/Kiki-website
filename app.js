/* ResearchIQ v2 · app logic (router, avatar player, map, Q&A, compare, eval) */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ icons */
  var ICON = {
    check: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M2.5 6.2l2.3 2.3 4.7-5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    spark: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 .8l1.3 3.9L11.2 6 7.3 7.3 6 11.2 4.7 7.3.8 6l3.9-1.3z" fill="currentColor"/></svg>',
    alert: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1.2l5 9H1z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M6 4.6v2.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="6" cy="8.7" r=".8" fill="currentColor"/></svg>',
    shield: '<svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 .8l4.4 1.7v3.3c0 2.6-1.9 4.6-4.4 5.4C3.5 10.4 1.6 8.4 1.6 5.8V2.5z" fill="currentColor"/></svg>',
    upload: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 11V2.5M4.5 6L8 2.5 11.5 6M2.5 10.5v2a1 1 0 001 1h9a1 1 0 001-1v-2"/></svg>',
    send: '<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 7h9M7 2.5L11.5 7 7 11.5" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="6" cy="6" r="4.5"/><path d="M9.5 9.5L13 13" stroke-linecap="round"/></svg>',
    grid: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="1" y="1" width="5" height="5" rx="1"/><rect x="8" y="1" width="5" height="5" rx="1"/><rect x="1" y="8" width="5" height="5" rx="1"/><rect x="8" y="8" width="5" height="5" rx="2.5" fill="#F08A3C"/></svg>',
    fig: '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="1" y="1.5" width="8" height="7" rx="1"/><path d="M1.5 7l2.3-2.3L6 6.8 7.2 5.6 8.6 7"/></svg>',
    play: '<svg width="14" height="14" viewBox="0 0 14 14"><path d="M3.5 2l8 5-8 5z" fill="currentColor"/></svg>',
    pause: '<svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="3" y="2" width="3" height="10" rx="1"/><rect x="8" y="2" width="3" height="10" rx="1"/></svg>',
    playLg: '<svg width="28" height="28" viewBox="0 0 14 14"><path d="M4 2.2l7.4 4.8L4 11.8z" fill="#14241B"/></svg>',
    replay: '<svg width="28" height="28" viewBox="0 0 16 16" fill="none" stroke="#14241B" stroke-width="1.8" stroke-linecap="round"><path d="M3 8a5 5 0 1 0 1.5-3.5"/><path d="M3 2.5v2.8h2.8"/></svg>'
  };
  var LOGO = '<svg width="26" height="26" viewBox="0 0 26 26"><rect width="26" height="26" rx="7" fill="#F3EBD0"/><path d="M8.5 8.5L17.5 17.5M18 8L8.5 8.5M18 8l-.5 9.5" stroke="#2F4A3A" stroke-width="1.6"/><circle cx="8.5" cy="8.5" r="3" fill="#2F4A3A"/><circle cx="18" cy="8" r="2.2" fill="#2F4A3A"/><circle cx="17.5" cy="17.5" r="3.6" fill="#F08A3C"/></svg>';
  var LOGO_SM = '<svg width="20" height="20" viewBox="0 0 26 26"><rect width="26" height="26" rx="7" fill="#2F4A3A"/><path d="M8.5 8.5L17.5 17.5M18 8L8.5 8.5M18 8l-.5 9.5" stroke="#F3EBD0" stroke-width="1.6"/><circle cx="8.5" cy="8.5" r="3" fill="#F3EBD0"/><circle cx="18" cy="8" r="2.2" fill="#F3EBD0"/><circle cx="17.5" cy="17.5" r="3.6" fill="#F08A3C"/></svg>';
  var AVATAR = '<svg viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="sil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5E806B"/><stop offset="1" stop-color="#2F4A3A"/></linearGradient></defs>' +
    '<circle class="avatar-ring" cx="200" cy="150" r="80" fill="none" stroke="#F08A3C" stroke-width="2"/>' +
    '<circle class="avatar-ring r2" cx="200" cy="150" r="80" fill="none" stroke="#F08A3C" stroke-width="2"/>' +
    '<g class="avatar-head">' +
    '<path d="M62 400 C 72 292, 136 252, 200 252 C 264 252, 328 292, 338 400 Z" fill="url(#sil)" stroke="rgba(243,235,208,.24)" stroke-width="1.5"/>' +
    '<circle cx="200" cy="150" r="66" fill="url(#sil)" stroke="rgba(243,235,208,.26)" stroke-width="1.5"/>' +
    '<ellipse cx="200" cy="150" rx="66" ry="20" fill="none" stroke="rgba(243,235,208,.14)"/>' +
    '<ellipse cx="200" cy="150" rx="26" ry="66" fill="none" stroke="rgba(243,235,208,.14)"/>' +
    '<path d="M110 330 Q200 300 290 330" fill="none" stroke="rgba(243,235,208,.12)"/>' +
    '</g></svg>';

  function icons(root) {
    $$("[data-icon]", root).forEach(function (el) { if (!el.dataset.iconDone) { el.insertAdjacentHTML("afterbegin", ICON[el.dataset.icon] || ""); el.dataset.iconDone = 1; } });
    $$("[data-logo]", root).forEach(function (el) { el.innerHTML = LOGO + "<span>ResearchIQ</span>"; });
    $$("[data-logo-mark]", root).forEach(function (el) { el.outerHTML = LOGO_SM; });
    $$("[data-avatar]", root).forEach(function (el) { el.innerHTML = AVATAR; });
  }

  /* ------------------------------------------------------------------ data (demo) */
  var PAPERS = [
    { id: "P1", r: "A-MEM: Agentic Memory", t: "A-MEM: Agentic Memory for LLM Agents", s: "arXiv", y: 2025, p: 18, f: 5, tb: 6, g: "P1: A-MEM (Zettelkasten)", cl: "mem",
      problem: "LLM agents forget. Fixed memory stores can't reorganise themselves as new experiences arrive.",
      method: "Each interaction becomes an atomic note with context, keywords and tags. The agent links related notes and updates old ones, Zettelkasten-style.",
      fig: "Fig. 1", figCap: "Figure 1 follows a memory from note construction, to link generation, to memory evolution.",
      result: "Linked notes improved multi-hop recall on long-conversation QA compared with flat memory baselines.",
      metrics: [["Multi-hop F1", "2.1×"], ["Tokens / query", "−85%"], ["Benchmark", "LoCoMo"]],
      limits: ["Embedding and link generation add overhead on every write", "Evaluated mainly on conversational QA"], arch: "p1",
      flow: ["Interaction", "Atomic note", "Link related notes", "Evolve memory"] },
    { id: "P2", r: "Why Multi-Agent LLMs Fail", t: "Why Do Multi-Agent LLM Systems Fail? (MAST)", s: "arXiv", y: 2025, p: 26, f: 7, tb: 3, g: "P2: MAST Taxonomy", cl: "fail",
      problem: "Multi-agent LLM systems fail often, but there was no shared vocabulary for why.",
      method: "The authors annotate execution traces from popular frameworks into a taxonomy of failure modes, grouped into three categories.",
      fig: "FC1–FC3", figCap: "The three failure categories, with specification issues and inter-agent misalignment the largest.",
      result: "Most failures come from specification and inter-agent misalignment, not raw model capability.",
      metrics: [["Failure modes", "14"], ["Categories", "3"], ["Traces", "150+"]],
      limits: ["The taxonomy depends on annotator agreement", "Few fixes are evaluated end to end"],
      bars: [["FC1 · Specification", 41], ["FC2 · Inter-agent misalignment", 37, 1], ["FC3 · Verification", 22]],
      flow: ["Collect traces", "Annotate failures", "Cluster modes", "Taxonomy"] },
    { id: "P3", r: "Resilience with Faulty Agents", t: "Resilience of Multi-Agent Collaboration with Faulty Agents", s: "PMLR", y: 2025, p: 16, f: 6, tb: 5, g: "P3: Faulty Agent Resilience", cl: "fail",
      problem: "One faulty or adversarial agent can derail a whole team.",
      method: "The authors inject faulty agents into different collaboration structures and measure how performance drops and recovers.",
      fig: "Fig. 2", figCap: "Accuracy drop by collaboration structure when faulty agents are added.",
      result: "Hierarchical structures degrade least, and adding challenger or inspector roles recovers much of the loss.",
      metrics: [["Hierarchical drop", "−5%"], ["Flat drop", "−24%"], ["Inspector recovery", "+15%"]],
      limits: ["Faults are injected synthetically", "Teams are small"],
      bars: [["Hierarchical", 5], ["Linear chain", 14], ["Flat / all-to-all", 24, 1]],
      flow: ["Team structure", "Inject faulty agent", "Measure drop", "Add inspector"] },
    { id: "P4", r: "Intrinsic Memory Agents", t: "Intrinsic Memory Agents", s: "OpenReview", y: 2026, p: 12, f: 4, tb: 3, g: "P4: Intrinsic Memory", cl: "mem",
      problem: "In multi-agent runs a shared transcript drifts, and agents lose the state that matters to their own role.",
      method: "Each agent keeps its own structured memory, which it rewrites every turn from a role template.",
      fig: "Fig. 1", figCap: "Figure 1 shows the loop: context goes into the LLM, and the agent's output updates its own memory.",
      result: "Role-specific memory raised task success on planning benchmarks compared with shared-transcript agents.",
      metrics: [["PDDL success", "+38%"], ["Benchmarks", "3"], ["Extra tokens", "+12%"]],
      limits: ["Per-agent context can diverge on long runs", "Templates are hand-designed for each role"], arch: "p4",
      flow: ["Context", "LLM", "Intrinsic update", "Role memory"] },
    { id: "P5", r: "MATPO: Tool-Integrated RL", t: "MATPO: Multi-Agent Tool-Integrated Policy Optimization", s: "arXiv", y: 2025, p: 20, f: 5, tb: 4, g: "P5: MATPO (Planner-Worker)", cl: "orch",
      problem: "Multi-agent RL usually trains a separate model for each role, which is costly and hard to coordinate.",
      method: "One LLM plays both planner and worker. Role masks let a single policy learn both roles, with MCP tool calls inside the rollouts.",
      fig: "Fig. 1", figCap: "Figure 1 shows a planner–worker rollout inside one shared policy.",
      result: "Training one model on several roles beat single-agent GRPO on deep-research style tasks.",
      metrics: [["Avg. gain", "+18.4%"], ["Benchmarks", "3"], ["Models trained", "1"]],
      limits: ["One model's capacity is shared across all roles", "Gains aren't directly comparable with the memory papers"], arch: "p5",
      flow: ["Query", "Planner role", "Worker role", "MCP tools"] },
    { id: "P6", r: "Multi-Agent Benchmark, Fin. Docs", t: "Benchmarking Multi-Agent LLM Architectures for Financial Docs", s: "arXiv", y: 2026, p: 14, f: 6, tb: 4, g: "P6: Orchestration Benchmark", cl: "orch",
      problem: "Teams choosing an orchestration pattern have no cost-versus-accuracy evidence on real documents.",
      method: "The paper benchmarks sequential, parallel, hierarchical and reflexive orchestration on financial document extraction, scored per field.",
      fig: "Fig. 3", figCap: "Hierarchical sits at the knee of the curve. Reflexive gains only 0.022 F1 for 0.9× more cost.",
      result: "Hierarchical reaches 0.921 F1 at 1.4× cost. Reflexive peaks at 0.943 F1 but costs 2.3×.",
      metrics: [["Hierarchical F1", "0.921"], ["Reflexive F1", "0.943"], ["Reflexive cost", "2.3×"]],
      limits: ["Single domain: financial documents", "Cost is measured as API spend only"], pareto: true,
      flow: ["Sequential", "Parallel", "Hierarchical", "Reflexive"] },
    { id: "P7", r: "Agentic CLEAR Evaluation", t: "Agentic CLEAR: Multi-Level Evaluation of LLM Agents", s: "ACL", y: 2026, p: 11, f: 3, tb: 5, g: "P7: Agentic CLEAR", cl: "eval",
      problem: "Agent evaluation stops at final-answer accuracy, which hides where runs actually go wrong.",
      method: "Agents are scored at three levels (step, trajectory and outcome) using an LLM judge with a rubric.",
      fig: "Fig. 1", figCap: "Figure 1 shows the multi-level pipeline, from individual steps up to the final outcome.",
      result: "Step-level scores expose failures that outcome-only metrics miss.",
      metrics: [["Levels", "3"], ["Judge agreement", "0.81"], ["Agents tested", "6"]],
      limits: ["LLM judges carry their own bias", "Rubrics need tuning for each domain"],
      flow: ["Step score", "Trajectory score", "Outcome score", "Report"] },
    { id: "P8", r: "MASPO: Joint Prompt Opt.", t: "MASPO: Joint Prompt Optimization for Multi-Agent Systems", s: "PMLR", y: 2026, p: 15, f: 4, tb: 6, g: "P8: MASPO", cl: "orch",
      problem: "Tuning each agent's prompt separately ignores how agents interact.",
      method: "Prompts for all agents are searched jointly, scoring the whole system's outcome rather than each agent's.",
      fig: "Alg. 1", figCap: "Algorithm 1 is the joint search loop: propose prompts, run the team, score, keep the best.",
      result: "Joint optimisation beat per-agent prompt tuning on reasoning benchmarks.",
      metrics: [["vs. per-agent", "+6.2 pts"], ["Agents tuned", "3–5"], ["Search rounds", "20"]],
      limits: ["Search cost grows with team size", "Prompts may overfit the benchmark"],
      flow: ["Propose prompts", "Run team", "Score system", "Keep best"] },
    { id: "P9", r: "Multi-Agent Evolve", t: "Multi-Agent Evolve: Co-evolution Self-Improvement", s: "ACL", y: 2026, p: 13, f: 5, tb: 3, g: "P9: Multi-Agent Evolve", cl: "orch",
      problem: "Self-improvement usually needs human-labelled data.",
      method: "Proposer, solver and judge agents drawn from one LLM co-evolve: the proposer writes tasks, the solver answers and the judge scores.",
      fig: "Fig. 1", figCap: "Figure 1 shows the proposer → solver → judge loop feeding back into training.",
      result: "Co-evolution improved reasoning without any extra labelled data.",
      metrics: [["Avg. gain", "+4.5%"], ["Human labels", "0"], ["Roles", "3"]],
      limits: ["Judge errors can reinforce themselves", "Training is compute-heavy"],
      flow: ["Proposer", "Solver", "Judge", "Update policy"] }
  ];
  var byId = {}; PAPERS.forEach(function (p) { byId[p.id] = p; });
  var CLUSTERS = [
    { id: "mem", name: "Memory architectures", papers: ["P1", "P4"] },
    { id: "orch", name: "Orchestration & RL", papers: ["P5", "P6", "P8", "P9"] },
    { id: "fail", name: "Failure & resilience", papers: ["P2", "P3"] },
    { id: "eval", name: "Agent evaluation", papers: ["P7"] }
  ];

  var state = { view: "explain", paper: "P6", depth: "Technical", rt: "5m", speed: 1, playing: false, step: 0, elapsed: 0, done: false, captions: true, started: false };

  /* ------------------------------------------------------------------ segmented controls */
  function makeSeg(el, values, current, onChange, labels) {
    el.innerHTML = '<span class="seg-thumb"></span>' + values.map(function (v, i) {
      return '<button type="button" data-v="' + v + '" aria-pressed="' + (v === current) + '">' + (labels ? labels[i] : v) + '</button>';
    }).join("");
    el.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", el).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      syncSeg(el); onChange(b.dataset.v);
    });
    requestAnimationFrame(function () { syncSeg(el); });
  }
  function syncSeg(el) {
    var on = $('button[aria-pressed="true"]', el), th = $(".seg-thumb", el);
    if (!on || !th || !on.offsetWidth) return;
    th.style.left = on.offsetLeft + "px"; th.style.width = on.offsetWidth + "px";
  }
  function syncAllSegs() { $$(".seg").forEach(syncSeg); }

  /* ------------------------------------------------------------------ router */
  var ROUTES = ["explain", "map", "qa", "compare", "eval", "design-system"];
  var enterHooks = {};
  function route() {
    var v = (location.hash || "").replace(/^#\/?/, "") || "explain";
    if (ROUTES.indexOf(v) < 0) v = "explain";
    state.view = v;
    $$(".view").forEach(function (el) { el.classList.toggle("is-active", el.dataset.view === v); });
    $$(".tab[data-route]").forEach(function (t) { var on = t.dataset.route === v; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    moveInk();
    $("#dock").hidden = (v === "explain" || v === "design-system");
    closeDock();
    if (v !== "explain") pause();
    setTimeout(function () { syncAllSegs(); if (enterHooks[v]) enterHooks[v](); }, 0);
  }
  function moveInk() {
    var ink = $(".tab-ink"), on = $('.tab[aria-selected="true"]');
    if (!on) { ink.style.width = 0; return; }
    ink.style.left = (on.offsetLeft + 10) + "px"; ink.style.width = (on.offsetWidth - 20) + "px";
  }
  function go(v) { if (location.hash === "#/" + v) route(); else location.hash = "#/" + v; }

  // tabs: click + arrow keys
  $(".tabs").addEventListener("click", function (e) { var t = e.target.closest(".tab[data-route]"); if (t) go(t.dataset.route); });
  $(".tabs").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var tabs = $$(".tab[data-route]"), i = tabs.indexOf(document.activeElement); if (i < 0) return;
    var n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); go(n.dataset.route); e.preventDefault();
  });

  /* ================================================================== EXPLAIN */
  var CH_ALL = [
    { k: "problem", name: "Problem" }, { k: "method", name: "Method" }, { k: "figure", name: "Key figure" },
    { k: "results", name: "Results" }, { k: "limits", name: "Limitations" }
  ];
  function chapters() {
    return state.depth === "Executive" ? CH_ALL.filter(function (c) { return c.k === "problem" || c.k === "figure" || c.k === "results"; }) : CH_ALL;
  }
  function caption(p, k) {
    var deep = state.depth === "Deep Dive";
    switch (k) {
      case "problem": return p.problem + (deep ? " This is " + p.t + " (" + p.s + ", " + p.y + ")." : "");
      case "method": return p.method + (deep ? " Step by step: " + p.flow.join(" → ") + "." : "");
      case "figure": return p.figCap;
      case "results": return p.result + (deep ? " Headline numbers: " + p.metrics.map(function (m) { return m[0] + " " + m[1]; }).join(", ") + "." : "");
      case "limits": return "Keep in mind: " + p.limits.join("; ").toLowerCase() + ".";
    }
    return "";
  }
  function stepDur() {
    var base = { "2m": 6000, "5m": 9000, "10m": 13000 }[state.rt];
    return base * (state.depth === "Deep Dive" ? 1.3 : 1);
  }
  function estimate() {
    var secs = Math.round(chapters().length * stepDur() / 1000);
    return chapters().length + " chapters · demo " + secs + "s · ~" + state.rt + " read";
  }

  // picker
  function renderPicker() {
    var q = ($("#paperSearch").value || "").toLowerCase();
    $("#picker").innerHTML = CLUSTERS.map(function (c) {
      var items = c.papers.map(function (id) { return byId[id]; }).filter(function (p) { return !q || (p.t + " " + p.id).toLowerCase().indexOf(q) >= 0; });
      if (!items.length) return "";
      return '<div class="group-label">' + c.name + '</div>' + items.map(function (p) {
        return '<button class="paper-btn" data-paper="' + p.id + '" aria-current="' + (p.id === state.paper) + '"><span class="pid">' + p.id + '</span><span class="grow"><span class="ptitle" style="display:block">' + p.r + '</span><span class="pmeta"><span class="src-tag">' + p.s + '</span>' + p.y + ' · ' + p.p + 'p · ' + p.f + ' figs</span></span></button>';
      }).join("");
    }).join("") || '<p class="small muted" style="padding:12px">No papers match.</p>';
  }
  $("#paperSearch").addEventListener("input", renderPicker);
  $("#picker").addEventListener("click", function (e) { var b = e.target.closest("[data-paper]"); if (b) loadPaper(b.dataset.paper, null, true); });

  function loadPaper(id, chKey, autoplay) {
    pause();
    state.paper = id; state.done = false; state.started = false;
    var chs = chapters(), i = 0;
    if (chKey) chs.forEach(function (c, j) { if (c.k === chKey) i = j; });
    renderPicker(); renderHeader(); renderTimeline();
    setStep(i, 0);
    showBigPlay(true, "Press play to start the walkthrough");
    if (autoplay) setTimeout(play, 350);
  }
  function renderHeader() {
    var p = byId[state.paper];
    $("#stageTitle").textContent = p.t;
    $("#stageEyebrow").textContent = "Now explaining · " + p.id;
    $("#stageMeta").textContent = p.s + " " + p.y + " · " + p.p + " pages · " + p.f + " figures · " + p.tb + " tables";
    $("#sideEyebrow").textContent = p.id + " · " + p.s + " " + p.y;
    $("#sideTitle").textContent = p.t;
    $("#sideMeta").innerHTML = '<span class="pill-g">' + p.p + ' pages</span><span class="pill-g">' + p.f + ' figs</span><span class="pill-g">' + p.tb + ' tables</span><span class="pill-g solid">Indexed</span>';
    $("#labText").innerHTML = "Tweak the ideas from <b>" + p.id + "</b> yourself, e.g. " + labIdea(p) + ".";
    $("#estLabel").textContent = estimate();
  }
  function labIdea(p) {
    return { P1: "change how many links each note gets", P2: "toggle failure modes on a sample trace", P3: "add faulty agents to a team and watch accuracy", P4: "edit a role template and replay a run", P5: "switch role masks in a shared policy", P6: "drag the cost budget along the Pareto frontier", P7: "score a run at each evaluation level", P8: "tune several agents' prompts at once", P9: "run a proposer–solver–judge loop" }[p.id];
  }
  function renderTimeline() {
    $("#timeline").innerHTML = chapters().map(function (c, i) {
      return '<button class="chapter" role="listitem" data-i="' + i + '" aria-label="Chapter ' + (i + 1) + ': ' + c.name + '"><span class="bar"><span class="fill"></span></span><span class="clabel"><span class="num">0' + (i + 1) + '</span>' + c.name + '</span></button>';
    }).join("");
  }
  $("#timeline").addEventListener("click", function (e) {
    var b = e.target.closest(".chapter"); if (!b) return;
    var r = b.getBoundingClientRect(), frac = e.detail ? Math.max(0, Math.min(.98, (e.clientX - r.left) / r.width)) : 0;
    setStep(+b.dataset.i, frac < .12 ? 0 : frac);
    state.done = false; state.started = true;
    if (!state.playing) { showBigPlay(false); renderCaption(); }
  });

  function setStep(i, frac) {
    state.step = i; state.elapsed = (frac || 0) * stepDur();
    renderScene(); renderNotes(); renderProgress();
  }
  function renderProgress() {
    var d = stepDur(), f = Math.min(1, state.elapsed / d);
    $$("#timeline .chapter").forEach(function (el, j) {
      el.classList.toggle("done", j < state.step);
      el.classList.toggle("current", j === state.step);
      $(".fill", el).style.width = (j < state.step ? 100 : j === state.step ? f * 100 : 0) + "%";
    });
    renderCaption();
  }
  function renderCaption() {
    var p = byId[state.paper], c = chapters()[state.step], text = caption(p, c.k);
    var f = Math.min(1, (state.elapsed / stepDur()) * 1.7);
    var shown = (state.playing || state.elapsed > 0) ? text.slice(0, Math.ceil(text.length * f)) : (state.started ? text : "");
    var el = $("#captionText");
    el.textContent = shown; el.style.display = shown ? "" : "none";
  }

  // player
  var timer = null;
  function play() {
    if (state.done) { state.done = false; setStep(0, 0); }
    state.playing = true; state.started = true;
    $("#avatarFrame").classList.add("speaking");
    showBigPlay(false); updatePlayBtn();
    if (!timer) timer = setInterval(tick, 80);
  }
  function pause() {
    state.playing = false;
    var fr = $("#avatarFrame"); if (fr) fr.classList.remove("speaking");
    clearInterval(timer); timer = null; updatePlayBtn();
  }
  function tick() {
    state.elapsed += 80 * state.speed;
    if (state.elapsed >= stepDur()) {
      if (state.step < chapters().length - 1) { setStep(state.step + 1, 0); }
      else { state.elapsed = stepDur(); renderProgress(); pause(); state.done = true; showBigPlay(true, "Replay the walkthrough", true); }
      return;
    }
    renderProgress();
  }
  function updatePlayBtn() {
    var b = $("#playBtn"); b.innerHTML = state.playing ? ICON.pause : ICON.play;
    b.setAttribute("aria-label", state.playing ? "Pause" : "Play");
  }
  function showBigPlay(show, hint, replay) {
    var bp = $("#bigPlay"); bp.classList.toggle("hidden", !show);
    if (hint) $("#bigPlayHint").textContent = hint;
    $(".disc", bp).innerHTML = replay ? ICON.replay : ICON.playLg;
  }
  $("#playBtn").addEventListener("click", function () { state.playing ? pause() : play(); });
  $("#bigPlay").addEventListener("click", play);
  var SPEEDS = [1, 1.25, 1.5, 0.75];
  $("#speedBtn").addEventListener("click", function () {
    state.speed = SPEEDS[(SPEEDS.indexOf(state.speed) + 1) % SPEEDS.length];
    this.textContent = state.speed + "×";
  });
  $("#ccBtn").addEventListener("click", function () {
    state.captions = !state.captions; this.setAttribute("aria-pressed", state.captions);
    this.style.opacity = state.captions ? 1 : .55;
    $("#captions").classList.toggle("off", !state.captions);
  });
  document.addEventListener("keydown", function (e) {
    if (state.view !== "explain" || /INPUT|TEXTAREA|BUTTON/.test(document.activeElement.tagName)) return;
    if (e.key === " ") { e.preventDefault(); state.playing ? pause() : play(); }
    if (e.key === "ArrowRight" && state.step < chapters().length - 1) setStep(state.step + 1, 0);
    if (e.key === "ArrowLeft" && state.step > 0) setStep(state.step - 1, 0);
  });

  // scene visuals
  function renderScene() {
    var p = byId[state.paper], c = chapters()[state.step], body = $("#sceneBody"), html = "";
    $("#sceneLabel").textContent = "Chapter " + (state.step + 1) + " of " + chapters().length + " · " + c.name;
    $("#sceneCite").innerHTML = '<span class="cite">[' + p.id + " · " + (c.k === "figure" ? p.fig : c.k === "method" ? "§3" : c.k === "results" ? "Table 1" : c.k === "limits" ? "§6" : "p.1") + "]</span>";
    if (c.k === "problem") {
      html = '<div class="col gap4" style="align-items:flex-start;max-width:680px"><span class="eyebrow orange">The question this paper asks</span><p class="problem-quote">“' + p.problem + '”</p><div class="row gap2"><span class="pill-g solid">' + p.s + " " + p.y + '</span><span class="pill-g">' + byClusterName(p.cl) + "</span></div></div>";
    } else if (c.k === "method") {
      html = p.arch ? '<div class="col gap3" style="width:100%;align-items:center"><svg viewBox="0 0 340 80" style="width:100%;max-width:720px;max-height:180px">' + ARCH[p.arch]() + '</svg><span class="xs muted">How it works · ' + p.flow.join(" → ") + "</span></div>" : flowHtml(p.flow);
    } else if (c.k === "figure") {
      if (p.pareto) html = '<div class="col gap2" style="width:100%;height:100%;align-items:center"><svg viewBox="0 0 530 318" style="height:100%;max-height:300px;width:auto;max-width:100%">' + pareto(true) + "</svg></div>";
      else if (p.bars) html = '<div class="bars">' + p.bars.map(function (b) { return '<div class="b"><span>' + b[0] + '</span><span class="track"><span class="fillb' + (b[2] ? " o" : "") + '" data-w="' + Math.min(100, b[1] * 2.2) + '"></span></span><span class="mono" style="color:' + (b[2] ? "var(--o700)" : "var(--g800)") + '">' + b[1] + "%</span></div>"; }).join("") + '<span class="xs muted">' + p.fig + " · " + p.figCap + "</span></div>";
      else html = flowHtml(p.flow, true) ;
    } else if (c.k === "results") {
      html = '<div class="col gap3" style="width:100%"><div class="metric-tiles">' + p.metrics.map(function (m) { return '<div class="metric-tile"><span class="eyebrow">' + m[0] + '</span><span class="v">' + m[1] + "</span></div>"; }).join("") + '</div><p class="small" style="line-height:1.55">' + p.result + "</p></div>";
    } else {
      html = '<div class="limits">' + p.limits.map(function (l) { return '<div class="l"><span class="dot-o" style="margin-top:6px"></span>' + l + "</div>"; }).join("") + '<div class="l" style="border-style:dashed;border-color:var(--o500);background:var(--o-tint)"><span class="badge badge-ai badge-mono" style="height:20px;font-size:10px">NEXT · LAB</span><span>Try it yourself: ' + labIdea(p) + ' (coming soon).</span></div></div>';
    }
    body.innerHTML = html;
    requestAnimationFrame(function () { $$(".fillb", body).forEach(function (f) { f.style.width = f.dataset.w + "%"; }); });
  }
  function flowHtml(steps, accentLast) {
    return '<div class="flow">' + steps.map(function (s, i) {
      return (i ? '<span class="arr">→</span>' : "") + '<span class="step' + (accentLast && i === steps.length - 1 ? " o" : "") + '" style="animation-delay:' + i * 90 + 'ms">' + s + "</span>";
    }).join("") + "</div>";
  }
  function byClusterName(id) { for (var i = 0; i < CLUSTERS.length; i++) if (CLUSTERS[i].id === id) return CLUSTERS[i].name; return ""; }
  function renderNotes() {
    var p = byId[state.paper], c = chapters()[state.step];
    var extra = { problem: "Why it matters: it sets up the " + byClusterName(p.cl).toLowerCase() + " cluster in this topic.", method: "Pipeline: " + p.flow.join(" → "), figure: "Open " + p.fig + " in Q&A to inspect the original figure and its caption.", results: p.metrics.map(function (m) { return m[0] + " " + m[1]; }).join(" · "), limits: "Open question for the next lab: " + labIdea(p) + "." }[c.k];
    $("#notes").innerHTML = "<li>" + caption(p, c.k) + "</li><li>" + extra + ' <span class="cite">' + p.id + " · " + p.fig + "</span></li>";
  }

  /* ------------------------------------------------------------------ Pareto chart (shared) */
  function pareto(animated) {
    var X0 = 56, X1 = 494, Y0 = 282, Y1 = 22;
    function xm(c) { return X0 + (c - 0.10) / 0.35 * (X1 - X0); }
    function ym(f) { return Y0 - (f - 0.85) / 0.11 * (Y0 - Y1); }
    var s = '<rect x="0" y="0" width="530" height="318" fill="#FFFFFF" rx="8"/>';
    for (var c = 0.10; c <= 0.4501; c += 0.05) {
      var x = xm(c);
      s += '<line x1="' + x + '" y1="' + Y1 + '" x2="' + x + '" y2="' + Y0 + '" stroke="#EFE8D2"/><text x="' + x + '" y="' + (Y0 + 16) + '" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="#4A5D52">$' + c.toFixed(2) + "</text>";
    }
    [0.85, 0.87, 0.89, 0.91, 0.93, 0.95].forEach(function (f) {
      var y = ym(f);
      s += '<line x1="' + X0 + '" y1="' + y + '" x2="' + X1 + '" y2="' + y + '" stroke="#EFE8D2"/><text x="' + (X0 - 8) + '" y="' + (y + 3.5) + '" text-anchor="end" font-family="JetBrains Mono" font-size="10" fill="#4A5D52">' + f.toFixed(2) + "</text>";
    });
    s += '<path d="M' + X0 + " " + Y1 + " V " + Y0 + " H " + X1 + '" stroke="#1E3226" stroke-width="1.2" fill="none"/>';
    s += '<text x="' + ((X0 + X1) / 2) + '" y="314" text-anchor="middle" font-family="Inter" font-size="11" font-weight="500" fill="#1E3226">Cost per document (USD)</text>';
    s += '<text transform="translate(14 ' + ((Y0 + Y1) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Inter" font-size="11" font-weight="500" fill="#1E3226">Field-level F1</text>';
    [[0.17, 0.862], [0.24, 0.881], [0.27, 0.905], [0.31, 0.914], [0.39, 0.927], [0.22, 0.869], [0.42, 0.936]].forEach(function (p) {
      s += '<circle cx="' + xm(p[0]) + '" cy="' + ym(p[1]) + '" r="4" fill="#D4C9A8"/>';
    });
    var pts = { Sequential: [0.14, 0.874], Parallel: [0.19, 0.889], Hierarchical: [0.21, 0.921], Reflexive: [0.345, 0.943] };
    var d = ["Sequential", "Parallel", "Hierarchical", "Reflexive"].map(function (k, i) { return (i ? "L" : "M") + xm(pts[k][0]) + " " + ym(pts[k][1]); }).join(" ");
    s += '<path d="' + d + " L " + xm(0.45) + " " + ym(0.943) + '" stroke="#2F4A3A" stroke-width="2.2" fill="none" stroke-linejoin="round"' + (animated ? ' pathLength="1" class="edge draw" style="stroke:#2F4A3A;stroke-width:2.2"' : "") + "/>";
    function pt(k, o) {
      var x = xm(pts[k][0]), y = ym(pts[k][1]), out = "";
      if (o.ring) out += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="rgba(47,74,58,.12)" stroke="#2F4A3A" stroke-width="1.5"/>';
      out += '<circle cx="' + x + '" cy="' + y + '" r="5.5" fill="' + (o.or ? "#F08A3C" : "#2F4A3A") + '" stroke="#fff" stroke-width="1.5"/>';
      out += '<text x="' + (x + o.dx) + '" y="' + (y + o.dy) + '" font-family="Inter" font-size="11" font-weight="600" fill="' + (o.or ? "#B4501C" : "#1E3226") + '" text-anchor="' + (o.a || "start") + '">' + k + "</text>";
      if (o.sub) out += '<text x="' + (x + o.dx) + '" y="' + (y + o.dy + 13) + '" font-family="JetBrains Mono" font-size="9.5" fill="#4A5D52" text-anchor="' + (o.a || "start") + '">' + o.sub + "</text>";
      return out;
    }
    s += pt("Sequential", { dx: 10, dy: 16, sub: "0.874 · 1.0×" });
    s += pt("Parallel", { dx: 12, dy: 10, sub: "0.889 · 1.3×" });
    s += pt("Hierarchical", { ring: 1, dx: -18, dy: -12, a: "end" });
    s += '<text x="' + (xm(0.21) - 18) + '" y="' + (ym(0.921) + 1) + '" font-family="JetBrains Mono" font-size="9.5" fill="#2F4A3A" text-anchor="end">0.921 · 1.4×</text>';
    s += pt("Reflexive", { or: 1, dx: 0, dy: 26, a: "middle", sub: "0.943 · 2.3×" });
    var rx = xm(0.345), ry = ym(0.943), gy = ym(0.903);
    s += '<path d="M' + xm(0.21) + " " + gy + " H " + rx + '" stroke="#F08A3C" stroke-width="1.2" stroke-dasharray="4 3"/>';
    s += '<path d="M' + xm(0.21) + " " + (gy - 4) + " v8 M" + rx + " " + (gy - 4) + ' v8" stroke="#F08A3C" stroke-width="1.2"/>';
    s += '<text x="' + ((xm(0.21) + rx) / 2) + '" y="' + (gy - 6) + '" text-anchor="middle" font-family="JetBrains Mono" font-size="9.5" fill="#B4501C">+0.022 F1 for +0.9× cost</text>';
    function pin(n, x, y, or, delay) {
      return '<g class="pin-g' + (animated ? " pin-pop" : "") + '" data-pin="' + n + '" style="animation-delay:' + delay + 'ms"><circle cx="' + x + '" cy="' + y + '" r="10" fill="' + (or ? "#B4501C" : "#1E3226") + '"/><text x="' + x + '" y="' + (y + 3.8) + '" text-anchor="middle" font-family="JetBrains Mono" font-size="11" font-weight="600" fill="#F3EBD0">' + n + "</text></g>";
    }
    s += pin(1, xm(0.21) + 20, ym(0.921) - 18, false, 500);
    s += pin(2, rx + 22, ry - 14, true, 800);
    s += pin(3, (xm(0.21) + rx) / 2, gy + 16, true, 1100);
    return s;
  }

  /* ------------------------------------------------------------------ mini architecture diagrams */
  function box(x, y, w, h, label, kind, sub) {
    var fill = kind === "dark" ? "#2F4A3A" : kind === "or" ? "rgba(240,138,60,.16)" : kind === "tint" ? "rgba(47,74,58,.10)" : "#FAF6E8";
    var stroke = kind === "or" ? "#F08A3C" : "#2F4A3A", tc = kind === "dark" ? "#F3EBD0" : kind === "or" ? "#B4501C" : "#1E3226";
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.2"/>';
    o += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + (sub ? -1 : 3.5)) + '" text-anchor="middle" font-family="Inter" font-size="10" font-weight="600" fill="' + tc + '">' + label + "</text>";
    if (sub) o += '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 10) + '" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="' + tc + '" opacity=".85">' + sub + "</text>";
    return o;
  }
  function arrow(x1, y1, x2, y2, or, dashed) {
    return '<path d="M' + x1 + " " + y1 + " L" + x2 + " " + y2 + '" stroke="' + (or ? "#F08A3C" : "#2F4A3A") + '" stroke-width="1.3"' + (dashed ? ' stroke-dasharray="3 2"' : "") + ' marker-end="url(#mk' + (or ? "o" : "g") + ')"/>';
  }
  var DEFS = '<defs><marker id="mkg" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7z" fill="#2F4A3A"/></marker><marker id="mko" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7z" fill="#F08A3C"/></marker></defs>';
  var ARCH = {
    p1: function () {
      var s = DEFS + box(2, 24, 64, 30, "Interaction", "", "new memory") + arrow(66, 39, 92, 39) + box(94, 20, 80, 38, "Note", "dark", "ctx·keys·tags") + arrow(174, 39, 200, 39);
      var n = [[226, 18], [262, 12], [300, 26], [236, 58], [276, 52], [318, 60]];
      [[0, 1], [1, 2], [0, 3], [3, 4], [4, 2], [4, 5], [1, 4]].forEach(function (e) { s += '<line x1="' + n[e[0]][0] + '" y1="' + n[e[0]][1] + '" x2="' + n[e[1]][0] + '" y2="' + n[e[1]][1] + '" stroke="#4A6B57"/>'; });
      n.forEach(function (q, i) { s += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="' + (i === 4 ? 6 : 4.5) + '" fill="' + (i === 4 ? "#F08A3C" : "#FAF6E8") + '" stroke="#2F4A3A" stroke-width="1.2"/>'; });
      return s + '<text x="272" y="76" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#4A5D52">link + evolve</text>';
    },
    p4: function () {
      var s = DEFS;
      ["Agent A", "Agent B", "Agent C"].forEach(function (a, i) { var y = 2 + i * 25; s += box(2, y, 64, 21, a, "tint") + arrow(66, y + 10.5, 92, y + 10.5) + box(94, y, 74, 21, "Mem " + "ABC"[i], "") + arrow(168, y + 10.5, 194, y + 10.5, false, true); });
      s += box(196, 10, 64, 56, "LLM", "dark", "per turn") + arrow(260, 38, 282, 38, true) + box(284, 14, 54, 48, "Update", "or", "template");
      return s + '<path d="M311 62 C311 78, 131 80, 131 74" stroke="#F08A3C" stroke-width="1.1" stroke-dasharray="3 2" fill="none"/>';
    },
    p5: function () {
      var s = DEFS + box(2, 22, 62, 32, "Query", "") + arrow(64, 38, 88, 38);
      s += '<rect x="90" y="4" width="150" height="68" rx="8" fill="rgba(47,74,58,.10)" stroke="#2F4A3A" stroke-width="1.2" stroke-dasharray="4 3"/><text x="165" y="16" text-anchor="middle" font-family="JetBrains Mono" font-size="8" fill="#2F4A3A">ONE SHARED POLICY</text>';
      s += box(98, 24, 62, 38, "Planner", "dark", "mask A") + box(172, 24, 62, 38, "Worker", "dark", "mask B") + arrow(160, 43, 170, 43);
      return s + arrow(240, 43, 266, 43, true) + box(268, 20, 70, 46, "MCP tools", "or", "search·code");
    }
  };

  enterHooks.explain = function () { syncAllSegs(); };

  /* ================================================================== KNOWLEDGE MAP */
  var N = {
    R: { x: 430, y: 360, cls: "n-root", html: "Agentic AI &amp; Multi-Agent Systems", cat: [] },
    M: { x: 190, y: 220, cls: "n-concept", html: "Memory architectures", cat: ["memory"], cluster: "mem" },
    O: { x: 610, y: 222, cls: "n-concept", html: "Orchestration &amp; RL", cat: ["orch"], cluster: "orch" },
    F: { x: 200, y: 545, cls: "n-concept", html: "Failure &amp; resilience", cat: ["fail"], cluster: "fail" },
    E: { x: 610, y: 545, cls: "n-concept", html: "Agent evaluation", cat: ["bench"], cluster: "eval" },
    P1: { x: 150, y: 104, p: "P1", cat: ["memory"] }, P4: { x: 360, y: 54, p: "P4", cat: ["memory", "gaps"] },
    P5: { x: 650, y: 54, p: "P5", cat: ["orch"] }, P8: { x: 700, y: 124, p: "P8", cat: ["orch"] },
    P9: { x: 470, y: 114, p: "P9", cat: ["orch"] }, P6: { x: 655, y: 300, p: "P6", cat: ["orch", "fail"] },
    P2: { x: 150, y: 655, p: "P2", cat: ["fail"] }, P3: { x: 340, y: 712, p: "P3", cat: ["fail", "gaps"] },
    P7: { x: 655, y: 655, p: "P7", cat: ["bench"] },
    ALF: { x: 470, y: 182, cls: "n-bench", html: "ALFWorld", cat: ["bench"] },
    GAIA: { x: 485, y: 634, cls: "n-bench", html: "GAIA-text", cat: ["bench"] },
    GAP: { x: 138, y: 392, gap: true, cat: ["gaps", "memory"] }
  };
  var EDGES = [
    ["R", "M", 2.2], ["R", "O", 2.2], ["R", "F", 2.2], ["R", "E", 2.2],
    ["M", "P1", 1.5], ["M", "P4", 1.5], ["O", "P5", 1.5], ["O", "P8", 1.5], ["O", "P9", 1.5], ["O", "P6", 1.5],
    ["F", "P2", 1.5], ["F", "P3", 1.5], ["E", "P7", 1.5],
    ["P4", "ALF", 1.2, "soft"], ["P9", "ALF", 1.2, "soft"], ["P7", "GAIA", 1.2, "soft"], ["P3", "GAIA", 1.2, "soft"],
    ["P6", "P2", 2, "conflict", "M655 300 C 600 470, 330 540, 150 655"], ["GAP", "P4", 1.6, "conflict"], ["GAP", "P3", 1.6, "conflict"]
  ];
  var map = { k: 1, x: 0, y: 0, filter: "all", selected: "P6", drawn: false, hover: null };
  function curve(a, b) { var my = (a.y + b.y) / 2; return "M" + a.x + " " + a.y + " C " + a.x + " " + my + ", " + b.x + " " + my + ", " + b.x + " " + b.y; }
  function paperNodeHtml(p) { return '<span class="src">' + (p.s === "OpenReview" ? "OpenRev" : p.s) + "</span>" + p.g + '<span class="figs">' + ICON.fig + p.f + "</span>"; }
  function buildMap() {
    var svg = '<svg width="820" height="780" viewBox="0 0 820 780" style="position:absolute;inset:0;overflow:visible">';
    EDGES.forEach(function (e, i) {
      var d = e[4] || curve(N[e[0]], N[e[1]]), conflict = e[3] === "conflict";
      svg += '<path class="edge ' + (e[3] || "") + (!conflict ? " draw" : "") + '" data-a="' + e[0] + '" data-b="' + e[1] + '" d="' + d + '" stroke-width="' + e[2] + '"' + (!conflict ? ' pathLength="1" style="animation-delay:' + (i * 40) + 'ms"' : "") + "/>";
    });
    svg += "</svg>";
    var html = svg, i = 0;
    Object.keys(N).forEach(function (k) {
      var n = N[k], inner, cls = "gnode pop ";
      if (n.p) { cls += "n-paper"; inner = paperNodeHtml(byId[n.p]); }
      else if (n.gap) { cls += "n-gap"; inner = ICON.spark + '<span class="col" style="gap:3px"><span class="mono" style="font-size:9px;letter-spacing:.08em">RESEARCH GAP</span><span>Fault-tolerant intrinsic memory</span></span>'; }
      else { cls += n.cls; inner = n.html; }
      html += '<button class="' + cls + '" data-node="' + k + '" style="left:' + n.x + "px;top:" + n.y + "px;animation-delay:" + (200 + i++ * 35) + 'ms">' + inner + "</button>";
    });
    html += '<div class="tradeoff-tag" id="tradeoffTag" style="left:432px;top:478px">⇄ P6 reflexive loop: high F1 vs. 2.3× cost ↔ P2 verification failures</div>';
    $("#world").innerHTML = html;
  }
  function neighbors(id) {
    var s = {}; s[id] = 1;
    EDGES.forEach(function (e) { if (e[0] === id) s[e[1]] = 1; if (e[1] === id) s[e[0]] = 1; });
    return s;
  }
  function visibleSet() {
    var s = {};
    Object.keys(N).forEach(function (k) { if (map.filter === "all" || k === "R" || N[k].cat.indexOf(map.filter) >= 0) s[k] = 1; });
    if (map.hover) { var nb = neighbors(map.hover), t = {}; Object.keys(s).forEach(function (k) { if (nb[k]) t[k] = 1; }); t[map.hover] = 1; return t; }
    return s;
  }
  function applyDims() {
    var vis = visibleSet();
    $$("#world .gnode").forEach(function (el) { el.classList.toggle("dim", !vis[el.dataset.node]); el.classList.toggle("selected", el.dataset.node === map.selected); });
    $$("#world .edge").forEach(function (el) {
      var a = el.dataset.a, b = el.dataset.b;
      el.classList.toggle("dim", !(vis[a] && vis[b]));
      el.classList.toggle("hl", !!map.hover && (a === map.hover || b === map.hover));
    });
    $("#tradeoffTag").classList.toggle("dim", !(vis.P6 && vis.P2));
  }
  function setView() {
    $("#world").style.transform = "translate(" + map.x + "px," + map.y + "px) scale(" + map.k + ")";
    $("#zoomLabel").textContent = Math.round(map.k * 100) + "%";
  }
  function fit() {
    var c = $("#mapCanvas"), W = c.clientWidth, H = c.clientHeight - 70;
    map.k = Math.min(1.1, (W - 40) / 820, (H - 20) / 780);
    map.x = (W - 820 * map.k) / 2; map.y = (H - 780 * map.k) / 2 + 8; setView();
  }
  function zoom(f) {
    var c = $("#mapCanvas"), cx = c.clientWidth / 2, cy = c.clientHeight / 2, nk = Math.max(.4, Math.min(2, map.k * f));
    map.x = cx - (cx - map.x) * (nk / map.k); map.y = cy - (cy - map.y) * (nk / map.k); map.k = nk; setView();
  }
  $("#zoomIn").addEventListener("click", function () { zoom(1.2); });
  $("#zoomOut").addEventListener("click", function () { zoom(1 / 1.2); });
  $("#zoomFit").addEventListener("click", fit);
  (function drag() {
    var c = $("#mapCanvas"), start = null;
    c.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".gnode, .toolbar")) return;
      start = { x: e.clientX, y: e.clientY, mx: map.x, my: map.y }; c.classList.add("dragging"); c.setPointerCapture(e.pointerId);
    });
    c.addEventListener("pointermove", function (e) { if (!start) return; map.x = start.mx + e.clientX - start.x; map.y = start.my + e.clientY - start.y; setView(); });
    function end() { start = null; c.classList.remove("dragging"); }
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
    c.addEventListener("wheel", function (e) { e.preventDefault(); zoom(e.deltaY < 0 ? 1.08 : 1 / 1.08); }, { passive: false });
  })();
  $("#world").addEventListener("mouseover", function (e) { var n = e.target.closest(".gnode"); if (n && map.hover !== n.dataset.node) { map.hover = n.dataset.node; applyDims(); } });
  $("#world").addEventListener("mouseout", function (e) { var n = e.target.closest(".gnode"); if (n && !n.contains(e.relatedTarget)) { map.hover = null; applyDims(); } });
  $("#world").addEventListener("focusin", function (e) { var n = e.target.closest(".gnode"); if (n) { map.hover = n.dataset.node; applyDims(); } });
  $("#world").addEventListener("focusout", function () { map.hover = null; applyDims(); });
  $("#world").addEventListener("click", function (e) { var n = e.target.closest(".gnode"); if (n) selectNode(n.dataset.node); });

  var FILTERS = [["all", "All"], ["memory", "Memory"], ["orch", "Orchestration"], ["fail", "Failures"], ["bench", "Benchmarks"], ["gaps", "Gaps"]];
  $("#mapFilters").innerHTML = FILTERS.map(function (f) { return '<button class="chip' + (f[0] === "gaps" ? " orange" : "") + '" data-f="' + f[0] + '" aria-pressed="' + (f[0] === "all") + '">' + f[1] + "</button>"; }).join("");
  $("#mapFilters").addEventListener("click", function (e) {
    var b = e.target.closest("[data-f]"); if (!b) return;
    map.filter = b.dataset.f; $$("#mapFilters .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); }); applyDims();
  });

  function selectNode(id) { map.selected = id; applyDims(); renderDrawer(); renderMapList(); }
  function renderMapList() {
    $("#mapList").innerHTML = PAPERS.map(function (p) {
      return '<button class="paper-btn" data-sel="' + p.id + '" aria-current="' + (map.selected === p.id) + '"><span class="pid">' + p.id + '</span><span class="grow"><span class="ptitle" style="display:block">' + p.r + '</span><span class="pmeta"><span class="src-tag">' + p.s + "</span>" + p.p + "p · " + p.f + " figs · " + p.tb + " tables</span></span></button>";
    }).join("");
  }
  $("#mapList").addEventListener("click", function (e) { var b = e.target.closest("[data-sel]"); if (b) selectNode(b.dataset.sel); });
  $("#mapList").addEventListener("mouseover", function (e) { var b = e.target.closest("[data-sel]"); if (b) { map.hover = b.dataset.sel; applyDims(); } });
  $("#mapList").addEventListener("mouseleave", function () { map.hover = null; applyDims(); });

  function renderDrawer() {
    var id = map.selected, n = N[id], d = $("#mapDrawer"), html;
    if (n.p) {
      var p = byId[n.p];
      html = '<section class="fade-in"><span class="eyebrow">' + p.id + " · " + p.s + " " + p.y + "</span><h3>" + p.t + '</h3><div class="row gap2" style="flex-wrap:wrap"><span class="pill-g">' + p.p + ' pages</span><span class="pill-g">' + p.f + ' figs</span><span class="pill-g">' + p.tb + ' tables</span></div></section>' +
        '<section class="fade-in"><span class="eyebrow">Key finding</span><p style="font-size:13px;line-height:1.55">' + p.result + ' <span class="cite">' + p.id + " · " + p.fig + '</span></p><div class="metric-tiles" style="grid-template-columns:repeat(3,1fr);gap:8px">' + p.metrics.map(function (m) { return '<div class="metric-tile" style="padding:8px 10px"><span class="eyebrow" style="font-size:9px">' + m[0] + '</span><span class="v" style="font-size:17px">' + m[1] + "</span></div>"; }).join("") + "</div></section>" +
        '<section class="fade-in"><span class="eyebrow">Connected to</span><div class="row gap2" style="flex-wrap:wrap">' + Object.keys(neighbors(id)).filter(function (k) { return k !== id; }).map(function (k) { return '<button class="pill-g" data-jump="' + k + '" style="cursor:pointer">' + nodeLabel(k) + "</button>"; }).join("") + "</div></section>" +
        '<section class="fade-in" style="border-bottom:0"><button class="btn btn-orange" data-explain="' + p.id + '">Explain this paper ▶</button><button class="btn btn-ghost btn-sm" aria-disabled="true" title="Research Labs are coming soon" style="align-self:flex-start">Open lab · soon</button></section>';
    } else if (n.gap) {
      html = '<section class="fade-in"><span class="badge badge-ai badge-mono" data-icon="spark" style="align-self:flex-start">AI-GENERATED SUGGESTION · NOT A PAPER FACT</span><h3>Research gap: fault-tolerant intrinsic memory</h3><p style="font-size:13px;line-height:1.55">No paper tests role-specific memory <span class="cite">P4</span> under the faulty-agent injection in <span class="cite">P3</span>. Would per-agent memory contain a faulty agent, or spread its errors?</p></section><section class="fade-in" style="border-bottom:0"><button class="btn btn-orange" data-explain="P4" data-ch="limits">Explain P4\'s limitations ▶</button></section>';
    } else {
      var members = n.cluster ? CLUSTERS.filter(function (c) { return c.id === n.cluster; })[0].papers : Object.keys(neighbors(id)).filter(function (k) { return N[k].p; });
      if (id === "R") members = PAPERS.map(function (p) { return p.id; });
      html = '<section class="fade-in"><span class="eyebrow">' + (id === "R" ? "Topic" : n.cls === "n-bench" ? "Shared benchmark" : "Cluster") + "</span><h3>" + n.html + '</h3><p class="small muted">' + members.length + " paper" + (members.length > 1 ? "s" : "") + " · click one to inspect, or have the avatar explain it.</p></section>" +
        '<section class="fade-in" style="border-bottom:0">' + members.map(function (pid) { var p = byId[pid]; return '<div class="row gap2" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--c300)"><button class="small" data-jump="' + pid + '" style="text-align:left"><b class="mono" style="color:var(--g800)">' + pid + "</b> " + p.r + '</button><button class="btn btn-ghost btn-sm" data-explain="' + pid + '">▶</button></div>'; }).join("") + "</section>";
    }
    d.innerHTML = html; icons(d);
  }
  function nodeLabel(k) { var n = N[k]; return n.p ? n.p : n.gap ? "Research gap" : n.html.replace(/&amp;/g, "&"); }
  $("#mapDrawer").addEventListener("click", function (e) {
    var j = e.target.closest("[data-jump]"); if (j) { selectNode(j.dataset.jump); return; }
    var x = e.target.closest("[data-explain]"); if (x) goExplain(x.dataset.explain, x.dataset.ch || null);
  });

  enterHooks.map = function () {
    if (!map.drawn) { buildMap(); map.drawn = true; renderMapList(); renderDrawer(); }
    fit(); applyDims();
  };
  window.addEventListener("resize", function () { moveInk(); syncAllSegs(); if (state.view === "map") fit(); });

  /* ================================================================== Q&A */
  $("#quickPrompts").addEventListener("click", function (e) {
    var b = e.target.closest(".qp"); if (!b) return;
    var map2 = { "Test missing evidence": "Does any paper benchmark these loops on edge devices under 100ms?" };
    $("#composerInput").value = map2[b.textContent] || b.textContent; $("#composerInput").focus();
  });
  $("#newThread").addEventListener("click", function () { $("#chatStream").innerHTML = '<p class="small muted fade-in" style="align-self:center;margin-top:30%">New thread · ask anything about the 9 papers.</p>'; $("#composerInput").focus(); });
  $("#composerInput").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("#composer").requestSubmit(); } });
  $("#composer").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = $("#composerInput").value.trim(); if (!q) return;
    $("#composerInput").value = "";
    var s = $("#chatStream"), u = document.createElement("div");
    u.className = "msg user"; u.textContent = q; s.appendChild(u);
    var t = document.createElement("div"); t.className = "typing"; t.innerHTML = "<i></i><i></i><i></i>"; s.appendChild(t);
    s.scrollTop = s.scrollHeight;
    setTimeout(function () { t.remove(); answer(q); }, REDUCE ? 50 : 900);
  });
  var ANSWERS = {
    pareto: [["In P6's Fig. 3, the frontier rises steeply from sequential to hierarchical orchestration, then flattens. Hierarchical reaches 0.921 F1 at 1.4× cost "], ["P6 · Fig. 3", 1], [". Reflexive tops out at 0.943 F1 but costs 2.3× "], ["P6 · Table 1", 2], [", so the last 0.022 F1 costs 0.9× more "], ["P6 · Fig. 3", 3], [". For most pipelines, hierarchical is the knee to aim for."]],
    memory: [["P1 stores each experience as a linked atomic note and evolves old notes as new ones arrive "], ["P1 · Fig. 1"], [". P4 gives every agent its own memory, rewritten each turn from a role template "], ["P4 · p.3 · Fig. 1", 1], [". P1 optimises recall across a long history; P4 keeps each role's state clean in a team."]],
    matpo: [["P5's Fig. 1 shows one LLM switching between planner and worker roles via role masks. The worker calls MCP tools inside the rollout, and both roles update the same policy "], ["P5 · Fig. 1"], [". That avoids training separate models, but shares one model's capacity across roles "], ["P5 · §6"], ["."]],
    generic: [["Across the corpus, the recurring theme is reducing inter-agent context noise: structured memory "], ["P1"], [" "], ["P4"], [", shared-policy role training "], ["P5"], [", and cost-aware orchestration "], ["P6 · Fig. 3", 2], [". Failures mostly stem from misalignment rather than model capability "], ["P2 · FC2", 3], ["."]]
  };
  function answer(q) {
    var s = $("#chatStream"), ql = q.toLowerCase(), card = document.createElement("div");
    if (/edge|latency|mobile|device|100 ?ms/.test(ql)) {
      card.className = "msg callout-o col gap2"; card.style.padding = "12px 16px"; card.style.color = "var(--on)";
      card.innerHTML = '<span class="badge" style="align-self:flex-start;height:22px;border:1.5px solid var(--o500);color:var(--o-on-green)">' + ICON.alert + ' Insufficient evidence</span><p class="small" style="line-height:1.55">The 9-paper corpus doesn\'t contain enough evidence on sub-100ms edge-device deployment of multi-agent loops. <b style="color:var(--o-on-green)">Missing:</b> mobile/embedded hardware latency benchmarks.</p>';
      s.appendChild(card); s.scrollTop = s.scrollHeight; return;
    }
    var key = /pareto|p6|cost/.test(ql) ? "pareto" : /p1|p4|memory/.test(ql) ? "memory" : /p5|matpo|flow/.test(ql) ? "matpo" : "generic";
    card.className = "msg ai card col gap2";
    card.innerHTML = '<div class="row gap2">' + LOGO_SM + '<b class="small">ResearchIQ</b><span class="badge badge-verified" style="height:20px;font-size:10px;margin-left:auto">' + ICON.check + ' Grounded</span></div><p style="font-size:13px;line-height:1.6" class="ans"></p>';
    s.appendChild(card);
    var para = $(".ans", card), queue = [];
    ANSWERS[key].forEach(function (seg) {
      if (seg.length === 1 || typeof seg[1] === "undefined") {
        if (/^P\d|§|Fig|Table|FC/.test(seg[0]) && seg[0].length < 22 && seg.length === 1 && /^P\d/.test(seg[0])) queue.push({ cite: seg[0] });
        else seg[0].split(/(\s+)/).forEach(function (w) { if (w) queue.push(w); });
      } else queue.push({ cite: seg[0], pin: seg[1] });
    });
    var i = 0, iv = setInterval(function () {
      for (var n = 0; n < 3 && i < queue.length; n++, i++) {
        var it = queue[i];
        if (typeof it === "string") para.appendChild(document.createTextNode(it));
        else { var c = document.createElement("span"); c.className = "cite"; if (it.pin) c.dataset.pin = it.pin; c.textContent = "[" + it.cite + "]"; para.appendChild(c); }
      }
      s.scrollTop = s.scrollHeight;
      if (i >= queue.length) clearInterval(iv);
    }, REDUCE ? 1 : 40);
  }
  document.addEventListener("mouseover", function (e) { var c = e.target.closest && e.target.closest(".cite[data-pin]"); if (c) $$('.pin-g[data-pin="' + c.dataset.pin + '"]').forEach(function (g) { g.classList.add("hot"); }); });
  document.addEventListener("mouseout", function (e) { var c = e.target.closest && e.target.closest(".cite[data-pin]"); if (c) $$(".pin-g.hot").forEach(function (g) { g.classList.remove("hot"); }); });
  $('[data-chart="qa"]').innerHTML = pareto(false);
  makeSeg($("#segInspector"), ["visual", "source", "caption"], "visual", function (v) {
    $$(".inspector [data-pane]").forEach(function (p) { p.hidden = p.dataset.pane !== v; if (!p.hidden) { p.classList.remove("fade-in"); void p.offsetWidth; p.classList.add("fade-in"); } });
  }, ["Visual element", "Source text", "Linked caption"]);
  $("#segInspector").classList.add("mono"); $("#segInspector").style.alignSelf = "flex-start";

  /* ================================================================== COMPARE */
  var CMP = {
    P1: { objective: "Dynamic Zettelkasten-style memory that organises itself as agents learn", arch: "p1", mech: "Atomic notes + dynamic links", bench: ["LoCoMo"], gains: ["2.1× multi-hop F1", "vs. MemGPT baseline"], limits: "Embedding and link-generation overhead per write", code: "Yes · public repo", eval: "Benchmark accuracy" },
    P4: { objective: "Role-specific memory kept separately for each agent", arch: "p4", mech: "Intrinsic turn-by-turn templates", bench: ["PDDL", "FEVER", "ALFWorld"], gains: ["+38% PDDL success", "vs. shared-transcript agents"], limits: "Per-agent context divergence on long runs", code: "Yes · public repo", eval: "Benchmark accuracy" },
    P5: { objective: "Train one LLM to play planner and worker roles with RL", arch: "p5", mech: "Shared policy masking + MCP tools", bench: ["MuSiQue", "GAIA-text", "FRAMES"], gains: ["+18.4% avg.", "vs. single-agent GRPO"], limits: "Single-model capacity ceiling across roles", code: "Yes · public repo", eval: "Benchmark accuracy" }
  };
  var ROWS = [
    ["Research objective", function (d) { return d.objective; }, function (d) { return d.objective; }],
    ["Core architecture", function (d) { return '<svg viewBox="0 0 340 80" style="width:100%;max-height:84px">' + ARCH[d.arch]() + "</svg>"; }, function (d) { return d.arch; }],
    ["Memory / coordination", function (d) { return '<span class="pill-g">' + d.mech + "</span>"; }, function (d) { return d.mech; }],
    ["Benchmarks evaluated", function (d) { return '<span class="row gap1" style="flex-wrap:wrap">' + d.bench.map(function (b) { return '<span class="pill-g">' + b + "</span>"; }).join("") + "</span>"; }, function (d) { return d.bench.join(); }],
    ["Key reported gains", function (d) { return '<span class="col gap1"><span class="metric">' + d.gains[0] + '</span><span class="xs muted">' + d.gains[1] + "</span></span>"; }, function (d) { return d.gains[0]; }],
    ["Explicit limitations", function (d) { return '<span class="row gap2"><span class="dot-o"></span>' + d.limits + "</span>"; }, function (d) { return d.limits; }],
    ["Code released", function (d) { return d.code; }, function (d) { return d.code; }],
    ["Evaluation style", function (d) { return d.eval; }, function (d) { return d.eval; }]
  ];
  var cmp = { sel: ["P1", "P4", "P5"], diffs: false };
  function renderCompare() {
    var cols = "180px repeat(" + cmp.sel.length + ", minmax(0,1fr))";
    $("#selPills").innerHTML = cmp.sel.map(function (id) { return '<span class="sel-pill">' + id + ": " + byId[id].r.split(":")[0] + '<button aria-label="Remove ' + id + '" data-rm="' + id + '">×</button></span>'; }).join("");
    var html = '<div class="mx mx-head" style="grid-template-columns:' + cols + '"><div class="mx-label"><span class="eyebrow">Dimension</span></div>' + cmp.sel.map(function (id) { var p = byId[id]; return '<div><span class="mono xs" style="color:var(--g800)">' + id + " · " + p.s + " " + p.y + "</span><b>" + p.t.split(":")[0] + "</b></div>"; }).join("") + "</div>";
    ROWS.forEach(function (r) {
      var keys = cmp.sel.map(function (id) { return r[2](CMP[id]); }), same = cmp.sel.length > 1 && keys.every(function (k) { return k === keys[0]; });
      html += '<div class="mx ' + (same ? "same" : "diff") + (same && cmp.diffs ? " collapsed" : "") + '" style="grid-template-columns:' + cols + '"><div class="mx-label">' + r[0] + "</div>" + cmp.sel.map(function (id) { return "<div>" + r[1](CMP[id]) + "</div>"; }).join("") + "</div>";
    });
    var m = $("#matrix"); m.innerHTML = html; m.classList.toggle("diffs-on", cmp.diffs); icons(m);
  }
  $("#selPills").addEventListener("click", function (e) { var b = e.target.closest("[data-rm]"); if (b && cmp.sel.length > 1) { cmp.sel = cmp.sel.filter(function (x) { return x !== b.dataset.rm; }); renderCompare(); } });
  $("#diffToggle").addEventListener("click", function () { cmp.diffs = !cmp.diffs; this.setAttribute("aria-checked", cmp.diffs); renderCompare(); });
  $("#addPaper").addEventListener("click", function (e) {
    e.stopPropagation();
    var old = $("#addMenu"); if (old) { old.remove(); return; }
    var menu = document.createElement("div"); menu.className = "menu"; menu.id = "addMenu"; menu.setAttribute("role", "menu");
    menu.innerHTML = PAPERS.map(function (p) {
      var avail = CMP[p.id] && cmp.sel.indexOf(p.id) < 0, inSel = cmp.sel.indexOf(p.id) >= 0;
      return '<button role="menuitem" data-add="' + p.id + '"' + (avail ? "" : " disabled") + '><b class="mono" style="color:var(--g800)">' + p.id + "</b> " + p.r + (inSel ? ' <span class="xs muted">· added</span>' : !CMP[p.id] ? ' <span class="xs muted">· soon</span>' : "") + "</button>";
    }).join("");
    var bar = $("#compareBar"), r = this.getBoundingClientRect(), br = bar.getBoundingClientRect();
    menu.style.left = (r.left - br.left) + "px"; menu.style.top = (r.bottom - br.top + 6) + "px";
    bar.appendChild(menu);
    menu.addEventListener("click", function (ev) { var b = ev.target.closest("[data-add]"); if (b && !b.disabled) { cmp.sel.push(b.dataset.add); menu.remove(); renderCompare(); } });
  });
  document.addEventListener("click", function (e) { var m = $("#addMenu"); if (m && !m.contains(e.target)) m.remove(); });

  /* ================================================================== EVAL */
  $("#catalogue").innerHTML = PAPERS.map(function (p) {
    return '<tr><td class="mono" style="color:var(--g800);font-weight:600">' + p.id + '</td><td style="max-width:280px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + p.t + '</td><td class="mono xs">' + p.y + '</td><td><span class="pill-g" style="height:20px;font-size:10px">' + p.s + '</span></td><td class="mono xs">' + p.f + " / " + p.tb + '</td><td><span class="status">' + ICON.check + "Parsed + OCR + indexed</span></td></tr>";
  }).join("");
  var EVF = [["all", "All"], ["single", "Single-paper"], ["cross", "Cross-paper"], ["visual", "Visual"], ["none", "No-evidence"], ["inject", "Injection"]];
  $("#evalFilters").innerHTML = EVF.map(function (f) { return '<button class="chip" data-ef="' + f[0] + '" aria-pressed="' + (f[0] === "all") + '">' + f[1] + "</button>"; }).join("");
  $("#evalFilters").addEventListener("click", function (e) {
    var b = e.target.closest("[data-ef]"); if (!b) return;
    $$("#evalFilters .chip").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    $$("#evalRows tr").forEach(function (tr) { var show = b.dataset.ef === "all" || tr.dataset.cat === b.dataset.ef; tr.hidden = !show; if (show) { tr.classList.remove("fade-in"); void tr.offsetWidth; tr.classList.add("fade-in"); } });
  });
  function countUp(el, to) {
    var fmt = el.dataset.fmt, from = 0, t0 = performance.now(), dur = REDUCE ? 1 : 900;
    (function step(now) {
      var k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3), v = from + (to - from) * e;
      el.textContent = fmt === "%" ? Math.round(v) + "%" : v.toFixed(2);
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }
  function runKpis() { $$("#kpis .kpi-v").forEach(function (el) { countUp(el, parseFloat(el.dataset.target)); }); }
  function runScan() {
    var sn = $("#snippet"), st = $("#stamp");
    sn.classList.remove("scanning", "caught"); st.classList.remove("on"); void sn.offsetWidth;
    sn.classList.add("scanning");
    setTimeout(function () { sn.classList.add("caught"); st.classList.add("on"); }, REDUCE ? 10 : 1000);
  }
  $("#replayScan").addEventListener("click", runScan);
  $("#rerun").addEventListener("click", function () {
    var btn = this, pr = $("#runProgress"), bar = $("i", pr), n = 0;
    btn.disabled = true; pr.hidden = false; bar.style.width = "0";
    var iv = setInterval(function () {
      n++; bar.style.width = (n / 18 * 100) + "%"; $("#lastRun").textContent = "running query " + n + " / 18…";
      if (n >= 18) {
        clearInterval(iv);
        var jitter = function (v, d) { return +(v + (Math.random() - .5) * d).toFixed(2); };
        var tg = [jitter(.89, .02), jitter(.78, .03), jitter(.85, .02), Math.round(94 + (Math.random() - .5) * 2), Math.round(92 + (Math.random() - .5) * 2)];
        $$("#kpis .kpi-v").forEach(function (el, i) { el.dataset.target = tg[i]; });
        runKpis();
        var d = new Date(); $("#lastRun").textContent = "last run " + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0") + " · 18/18";
        setTimeout(function () { pr.hidden = true; btn.disabled = false; }, 500);
      }
    }, REDUCE ? 5 : 130);
  });
  $("#dropzone").addEventListener("click", function (e) { e.preventDefault(); });
  enterHooks.eval = function () { runKpis(); runScan(); };

  /* ================================================================== DOCK */
  var DOCK = {
    map: { hint: "I can walk you through anything on the map.", prompts: [["Explain the P6 ↔ P2 trade-off", "P6", "figure"], ["What's the research gap here?", "P4", "limits"], ["Give me the big picture of memory papers", "P1", "problem"]] },
    qa: { hint: "Want a narrated walkthrough instead of text?", prompts: [["Walk me through P6's Pareto chart", "P6", "figure"], ["Explain P4's memory loop", "P4", "method"], ["How does MATPO train one model for two roles?", "P5", "method"]] },
    compare: { hint: "I can explain each of the compared papers.", prompts: [["How does A-MEM link notes?", "P1", "method"], ["Why does P4 keep memory per agent?", "P4", "problem"], ["What limits MATPO?", "P5", "limits"]] },
    eval: { hint: "Curious how the evaluation works?", prompts: [["How does P7 score agents at several levels?", "P7", "method"], ["Which failures does MAST find most?", "P2", "figure"]] }
  };
  function openDock() {
    var cfg = DOCK[state.view] || DOCK.map;
    $("#dockHint").textContent = cfg.hint;
    $("#dockPrompts").innerHTML = cfg.prompts.map(function (p) { return '<button class="dock-prompt" data-p="' + p[1] + '" data-ch="' + p[2] + '">' + p[0] + ' <span class="mono xs" style="color:var(--o700)">' + p[1] + "</span></button>"; }).join("");
    $("#dockPanel").hidden = false; $("#dockBubble").setAttribute("aria-expanded", "true");
    var f = $(".dock-prompt"); if (f) f.focus();
  }
  function closeDock() { var p = $("#dockPanel"); if (p) p.hidden = true; var b = $("#dockBubble"); if (b) b.setAttribute("aria-expanded", "false"); }
  $("#dockBubble").addEventListener("click", function () { $("#dockPanel").hidden ? openDock() : closeDock(); });
  $("#dockClose").addEventListener("click", closeDock);
  $("#dockPrompts").addEventListener("click", function (e) { var b = e.target.closest("[data-p]"); if (b) goExplain(b.dataset.p, b.dataset.ch); });
  $("#dockOpen").addEventListener("click", function () { goExplain(state.view === "map" && N[map.selected] && N[map.selected].p ? N[map.selected].p : state.paper, null); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDock(); var m = $("#addMenu"); if (m) m.remove(); } });

  function goExplain(paper, ch) {
    if (ch && state.depth === "Executive" && ["method", "limits"].indexOf(ch) >= 0) {
      state.depth = "Technical"; $$("#segDepth button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.v === "Technical"); });
    }
    go("explain");
    loadPaper(paper, ch, true);
  }

  /* ================================================================== design system */
  $("#swatches").innerHTML = [
    ["--g950", "#14241B", "App background"], ["--g900", "#1E3226", "Nav, rails, canvases"], ["--g800", "#2F4A3A", "Surfaces, active"], ["--g700", "#3F5E4B", "Borders on green"], ["--g600", "#4A6B57", "Muted icons"], ["--on-2", "#B7C7BD", "Muted text on green"],
    ["--c50", "#FAF6E8", "Cards, drawers"], ["--c100", "#F3EBD0", "Recessed, text on green"], ["--c200", "#E8DEC0", "Headers, tracks"], ["--c300", "#D4C9A8", "Borders on cream"], ["--o500", "#F08A3C", "CTAs, focus, alerts"], ["--o700", "#B4501C", "Small orange text on cream"]
  ].map(function (s) { return '<div class="swatch"><div class="chip-c" style="background:' + s[1] + '"></div><div class="lbl"><b>' + s[0] + "</b><i>" + s[1] + '</i><span class="xs muted">' + s[2] + "</span></div></div>"; }).join("");
  makeSeg($("#dsSeg"), ["2m", "5m", "10m"], "5m", function () {});

  /* ================================================================== boot */
  icons(document);
  $("#wave").innerHTML = Array.apply(null, Array(22)).map(function (_, i) { return '<i style="animation-delay:' + ((i * 137) % 900) + 'ms"></i>'; }).join("");
  makeSeg($("#segRt"), ["2m", "5m", "10m"], state.rt, function (v) { state.rt = v; $("#estLabel").textContent = estimate(); renderProgress(); });
  makeSeg($("#segDepth"), ["Executive", "Technical", "Deep Dive"], state.depth, function (v) {
    var cur = chapters()[state.step].k; state.depth = v; renderTimeline();
    var i = 0; chapters().forEach(function (c, j) { if (c.k === cur) i = j; });
    setStep(i, 0); $("#estLabel").textContent = estimate();
  });
  renderCompare();
  loadPaper(state.paper, null, false);
  updatePlayBtn();
  window.addEventListener("hashchange", route);
  route();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { moveInk(); syncAllSegs(); });
})();
