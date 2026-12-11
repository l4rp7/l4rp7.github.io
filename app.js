(() => {
      "use strict";

      const MATH_RECORDS = [
        {
          idx: "01",
          title: "Erdős #301",
          sub: "Unit-fraction sum-free upper bound",
          metric: "f(N) ≤ (192041/244608)N",
          status: "ok",
          statusLabel: "Verified live · erdosproblemaday.com",
          summary: "Improved asymptotic upper bound on the maximum size of a subset of {1, …, N} containing no solution to 1/a = 1/b₁ + … + 1/bₖ, independently verified live on Erdős Problem a Day.",
          facts: [
            ["Bound", "f(N) ≤ (192041/244608 + o(1))N"],
            ["Verification", "Live · submission bt5932"],
            ["Archive", "formal-conjectures-proofs v1.7.0"]
          ],
          links: [
            { label: "Live Verification", url: "https://erdosproblemaday.com/submission/bt5932" },
            { label: "Zenodo v1.7.0", url: "https://zenodo.org/records/25091391" }
          ]
        },
        {
          idx: "02",
          title: "Erdős #1011 (r = 4)",
          sub: "Triangle-free 4-chromatic threshold",
          metric: "59 / 75 orders closed",
          status: "pending",
          statusLabel: "Submitted · erdosproblemaday.com",
          summary: "Closed 59 of the 75 open orders (15 ≤ n ≤ 89) for f₄(n) = ⌊(n−3)²/4⌋ + 6 by tightening the analytic threshold of Ren–Wang–Wang–Yang from n ≥ 90 down to n ≥ 33 and completing dual-solver exact enumeration at n = 15 and n = 16.",
          facts: [
            ["Analytic Reduction", "n ≥ 90 → n ≥ 33 (57 orders)"],
            ["Exact Finite Orders", "f₄(15) = 42, f₄(16) = 48 (gap [17, 32])"],
            ["Enumeration", "1,555,126 classes at n = 16, dual C++ verified"],
            ["Uniqueness", "G ∈ G(n) for n ≥ 34; stability n ≥ 38"]
          ],
          links: [
            { label: "Problem #1011", url: "https://erdosproblemaday.com/problem/1011" },
            { label: "Zenodo v1.7.0", url: "https://zenodo.org/records/25091391" }
          ]
        },
        {
          idx: "03",
          title: "Ramsey & Van der Waerden",
          sub: "7 combinatorial lower-bound records",
          metric: "W(3,8) ≥ 494,286",
          status: "ok",
          statusLabel: "leaps-in-bounds PR #241 & #242",
          summary: "Explicit verified colorings establishing 7 new lower bounds in Ramsey and Van der Waerden theory, including a +107.3% jump on W(3,8) over the 2007 benchmark.",
          facts: [
            ["W(3, 8)", "≥ 494,286 (+107.3% vs. 2007)"],
            ["W(3, 7)", "≥ 70,361 (+44.1% vs. 2011)"],
            ["Ramsey", "R(6,14) ≥ 339 · R(7,15) ≥ 589"],
            ["4-term APs", "W(8..10, 4) + Zenodo preprint"]
          ],
          links: [
            { label: "Witnesses", url: "https://github.com/l4rp7/formal-conjectures-proofs/tree/main/ramsey_vdw_dec2026" },
            { label: "PR #241", url: "https://github.com/daniel-munro/leaps-in-bounds/pull/241" },
            { label: "Preprint DOI", url: "https://doi.org/10.5281/zenodo.25018754" }
          ]
        },
        {
          idx: "04",
          title: "Fast Matrix Multiplication",
          sub: "19 exact bilinear rank records",
          metric: "⟨18,20,20⟩ : 3892",
          status: "ok",
          statusLabel: "3-prime CRT verified over Q",
          summary: "19 exact matrix multiplication schemes lowering known tensor rank bounds—including 6 LITA oblique-projection schemes over Q verified via 3-prime Chinese Remainder Theorem arithmetic.",
          facts: [
            ["⟨18, 20, 20⟩", "Rank 3892 over Q (−102)"],
            ["⟨19, 19, 20⟩", "Rank 3904 over Q (−90)"],
            ["⟨17, 17, 18⟩", "Rank 2950 over Q (−62)"],
            ["Full Catalog", "6 LITA Q schemes + 13 over Q, Z_T, Z[1/2], F2"]
          ],
          links: [
            { label: "fmm_dec2026/", url: "https://github.com/l4rp7/formal-conjectures-proofs/tree/main/fmm_dec2026" },
            { label: "CRT Verifier", url: "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/fmm_dec2026/verify_fmm_records_l4rp7.py" }
          ]
        },
        {
          idx: "05",
          title: "Sorting Networks",
          sub: "13 exact-verified comparator networks",
          metric: "N = 13..61",
          status: "pending",
          statusLabel: "bertdobbelaere/SorterHunter #25",
          summary: "13 improved sorting networks across channel widths N = 13 through 61 verified exhaustively by the zero-one principle and submitted upstream to SorterHunter.",
          facts: [
            ["Scope", "13 exact-verified networks (N = 13..61)"],
            ["Upstream Issue", "SorterHunter #25"],
            ["Archive", "formal-conjectures-proofs v1.7.0"]
          ],
          links: [
            { label: "SorterHunter #25", url: "https://github.com/bertdobbelaere/SorterHunter/issues/25" },
            { label: "Zenodo v1.7.0", url: "https://zenodo.org/records/25091391" }
          ]
        },
        {
          idx: "06",
          title: "Cubes in Cubes & Packomania",
          sub: "Discrete geometry & 6D sphere packing",
          metric: "n = 35–820 · hsp6",
          status: "ok",
          statusLabel: "Live on Erich Friedman's table",
          summary: "Quadratic-field Q(√2) cube packings live-credited on Erich Friedman's Cubes in Cubes alongside 4 Packomania records verified to 65 decimal digits.",
          facts: [
            ["Cubes in Cubes", "n = 748–751 at 4+4√2; n = 820 at 9+2√2/3"],
            ["Packomania 6D", "hsp6 N = 151 (r = 0.296553738962…, Δr = +2.47e−5)"],
            ["Packomania 2D", "crc_700 N = 50, 63, 67 (65-digit mpmath)"]
          ],
          links: [
            { label: "Erich Friedman Live", url: "https://erich-friedman.github.io/packing/cubincub/" },
            { label: "Preprint DOI", url: "https://doi.org/10.5281/zenodo.25019136" }
          ]
        },
        {
          idx: "07",
          title: "CodeTables F₅ & LJCR",
          sub: "Linear codes & covering designs",
          metric: "[80,9,52]₅ · C(28,13,4)",
          status: "ok",
          statusLabel: "Exhaustively verified",
          summary: "Quasi-cyclic F₅ linear codes breaking an 18.5-year-old minimum-distance bound—exhaustively checked over all 5⁹ codewords—paired with two La Jolla Covering Repository records.",
          facts: [
            ["CodeTables.de F₅", "[80,9,52]₅ (A₅₂=520), [84,9,55]₅, [83,9,54]₅"],
            ["LJCR Covering", "C(28,13,4) ≤ 53 (0 / 20,475 uncovered 4-tuples)"],
            ["LJCR Covering", "C(45,14,3) ≤ 58 (0 / 14,190 uncovered triples)"]
          ],
          links: [
            { label: "[80,9,52]₅ Verifier", url: "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/open_resolutions_dec2026/verify_80_9_52_F5.py" },
            { label: "C(28,13,4) Blocks", url: "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/open_resolutions_dec2026/C_28_13_4_B53_blocks.txt" }
          ]
        },
        {
          idx: "08",
          title: "OEIS & Written on the Wall II",
          sub: "Number theory & Graffiti.pc proofs",
          metric: "3 live · 3 proved",
          status: "ok",
          statusLabel: "OEIS live + WOW-II #241, #290, #432b",
          summary: "Proofs accepted and published live on OEIS (A212334, A189202, A086766) with Batch 2 in review and Batch 3 staged, alongside three Graffiti.pc Written on the Wall II graph conjectures proved.",
          facts: [
            ["OEIS Live", "A212334, A189202, A086766"],
            ["OEIS Queue", "Batch 2 in review; Batch 3 (A239455, A179929, A006531) staged"],
            ["WOW-II Proved", "Conjectures #241 (2007), #290 (2007), #432b (2010)"]
          ],
          links: [
            { label: "OEIS Entries", url: "https://oeis.org/search?q=Shlok+Bendkule" },
            { label: "#241 Proof", url: "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/open_resolutions_dec2026/WOWII_Conjecture_241_Proof_Shlok_l4rp7.md" }
          ]
        }
      ];

      const SYSTEMS = [
        {
          idx: "S·01",
          title: "Vexil",
          ver: "v1.0.0-rc1",
          sub: "AI-native programming language in 13 zero-dependency Rust crates with RFC 8259 MCP server, LSP 3.17, C99/WASM/WASI backends, and sub-millisecond oracle repair.",
          foot: "126/126 Rust · 36/36 E2E · 0 leaks",
          status: "ok",
          statusLabel: "PR #1 merged to main",
          summary: "Engineered from scratch for deterministic AI synthesis, effect-checked concurrency, and machine-verifiable codegen with zero sanitizer leaks and 11,500-input fuzz verification.",
          facts: [
            ["Rust & E2E", "126/126 Rust (-D warnings) · 36/36 E2E (13 suites)"],
            ["C99 & Sanitizers", "31/31 GCC/Clang -Werror · 0 ASan/UBSan/LSan leaks"],
            ["Oracle Eval", "95.2% Pass@1 across 60 cases @ 1.01 ms"],
            ["Fuzz & Protocols", "11,500 inputs (0 bugs) · MCP 10/10 · LSP 7/7"]
          ],
          code: `$ vexil check --oracle examples/selfhost.vxl\n@[async] fn parse(ch: Channel[Token]) -> Result[Ast] {\n  let tok = chan_recv(ch)?;\n  return eval_prec(tok, 0);\n}\nOK  126/126 rust · 36/36 e2e · 0 leaks · 1.01 ms`,
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/vexil" },
            { label: "Language Showcase", url: "https://l4rp7.github.io/vexil/" },
            { label: "PR #1", url: "https://github.com/l4rp7/vexil/pull/1" }
          ]
        },
        {
          idx: "S·02",
          title: "ternary-rust-lab",
          ver: "v0.2.1",
          sub: "CPU-scale 1.58-bit ternary neural inference and continual learning testbed with 4-trit-per-byte (.t158) packing and zero-multiply AVX2/FMA kernels.",
          foot: "11,098 tok/s peak · 6.05× STE",
          status: "ok",
          statusLabel: "Bit-exact .fp32 / .t158 parity",
          summary: "Zero-multiply AVX2/FMA BitLinear inference kernels achieving 0.00e0 numeric parity against FP32 reference weights and 6.05× straight-through estimator training speedup.",
          facts: [
            ["Throughput", "11,098 tok/s peak AVX2/FMA"],
            ["Training", "6.05× STE speedup"],
            ["Numeric Parity", "0.00e0 .fp32/.t158 max delta"]
          ],
          code: `1 byte (.t158) = 4 trits × 2 bits\n[01:+1 add] [00:0 skip] [11:-1 sub] [01:+1 add]\nw ∈ {-1, 0, +1} -> zero FP32 weight multiplies`,
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/ternary-rust-lab" },
            { label: "experiments.tsv", url: "https://github.com/l4rp7/ternary-rust-lab/blob/main/experiments.tsv" }
          ]
        },
        {
          idx: "S·03",
          title: "ns-rsi",
          ver: "v0.5.2",
          sub: "Neuro-symbolic recursive self-improvement lab exploring verified continual weight-rewriting loops, listed live on rsi.watch.",
          foot: "Live on rsi.watch · Zenodo DOI",
          status: "ok",
          statusLabel: "Concept DOI 10.5281/zenodo.25083205",
          summary: "Continual weight-rewriting recursive self-improvement testbed with permanent Zenodo archival and external tracking on rsi.watch.",
          facts: [
            ["Release", "v0.5.2"],
            ["Concept DOI", "10.5281/zenodo.25083205"],
            ["Listing", "Live on rsi.watch"]
          ],
          links: [{ label: "Repository", url: "https://github.com/l4rp7/ns-rsi" }]
        },
        {
          idx: "S·04",
          title: "pq-lattice-rs",
          ver: "v0.1.1",
          sub: "Zero-dependency AVX2 Rust implementation of NIST post-quantum lattice digital signatures (ML-DSA-65 and Falcon-512).",
          foot: "9/9 tests · ML-DSA-65 & Falcon-512",
          status: "ok",
          statusLabel: "Concept DOI 10.5281/zenodo.25083212",
          summary: "Hand-tuned AVX2 post-quantum signature kernels written in pure Rust with zero external crate dependencies.",
          facts: [
            ["Algorithms", "ML-DSA-65 & Falcon-512"],
            ["Tests", "9/9 passing"],
            ["Concept DOI", "10.5281/zenodo.25083212"]
          ],
          links: [{ label: "Repository", url: "https://github.com/l4rp7/pq-lattice-rs" }]
        },
        {
          idx: "S·05",
          title: "eidolyn",
          ver: "v0.1.1",
          sub: "Commercial-safe local Rust game NPC AI sidecar runtime with spatial 5W episodic memory and fully offline inference.",
          foot: "13/13 tests · Offline Sidecar",
          status: "ok",
          statusLabel: "Concept DOI 10.5281/zenodo.25083226",
          summary: "Local Rust sidecar engine for interactive game NPCs combining spatial 5W memory, local inference, and low-latency speech synthesis.",
          facts: [
            ["Release", "v0.1.1 (13/13 tests)"],
            ["Concept DOI", "10.5281/zenodo.25083226"],
            ["Runtime", "Pure Rust local sidecar"]
          ],
          links: [{ label: "Repository", url: "https://github.com/l4rp7/eidolyn" }]
        },
        {
          idx: "S·06",
          title: "crlem-v2",
          ver: "v0.3.1-alpha",
          sub: "Continual episodic memory architecture designed for long-horizon recall without catastrophic forgetting.",
          foot: "Prerelease · Colab T4 harness ready",
          status: "pending",
          statusLabel: "Benchmarking toward v0.4.0",
          summary: "Continual episodic memory prototype with a reproducible Colab T4 continual-learning evaluation pipeline.",
          facts: [
            ["Version", "v0.3.1-alpha"],
            ["Next Gate", "Colab T4 continual-learning benchmark → v0.4.0"]
          ],
          links: [{ label: "Repository", url: "https://github.com/l4rp7/crlem-v2" }]
        }
      ];

      const ARCHIVES = [
        { idx: "A·01", title: "VeriBound Preprint", sub: "Formal verification & combinatorial bound synthesis", meta: "aiXiv:2612.02722", url: "https://aixiv.online/abs/2612.02722" },
        { idx: "A·02", title: "formal-conjectures-proofs v1.7.0", sub: "Permanent Zenodo release archive", meta: "10.5281/zenodo.25091391", url: "https://zenodo.org/records/25091391" },
        { idx: "A·03", title: "Van der Waerden W(3,8) & W(3,7)", sub: "Lower-bound construction preprint", meta: "10.5281/zenodo.25018754", url: "https://doi.org/10.5281/zenodo.25018754" },
        { idx: "A·04", title: "Cubes in Cubes Q(√2) Packings", sub: "Quadratic-field cube packing preprint", meta: "10.5281/zenodo.25019136", url: "https://doi.org/10.5281/zenodo.25019136" },
        { idx: "A·05", title: "frontier-math-harness", sub: "Autonomous proof & verification harness", meta: "v1.0.1", url: "https://github.com/l4rp7/frontier-math-harness" }
      ];

      const ARCHIVE_BASE = "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/";
      const PR_BASE = "https://github.com/google-deepmind/formal-conjectures/pull/";
      const DEFAULT_VISIBLE = 6;

      const PULL_REQUESTS = [
        { pr: 8692, status: "merged", category: "arxiv-wiki", corpus: "arXiv 2607.27197", declaration: "maxwell_conjecture.variants.two_charges", summary: "Maxwell's electrostatic equilibrium conjecture for two point charges (merged Dec 1, 2026).", archivePath: "proofs/arxiv/2607.27197_MaxwellConjecture.lean" },
        { pr: 8598, status: "approved", category: "oeis", corpus: "OEIS A189409", declaration: "conjecture_1 (disproof)", summary: "Disproof of primorial-square-plus-one conjecture via explicit counterexample n = 9.", archivePath: "proofs/oeis/A189409.lean" },
        { pr: 8617, status: "approved", category: "arxiv-wiki", corpus: "arXiv 2607.05739", declaration: "x_eq_tan_sum_arctan", summary: "Trigonometric identity relating tangent of finite arctangent sums.", archivePath: "proofs/arxiv/2607.05739_TanArctanSum.lean" },
        { pr: 8618, status: "approved", category: "erdos", corpus: "Erdős #780", declaration: "erdos_780.variants.sharp", summary: "Sharpness bound for chromatic number of Kneser hypergraph colorings.", archivePath: "proofs/erdos/Erdos_780.lean" },
        { pr: 8620, status: "approved", category: "erdos", corpus: "Erdős #704", declaration: "erdos_704.variants.cube_colouring", summary: "Hypercube coloring upper bound for unit-distance graphs in Euclidean space.", archivePath: "proofs/erdos/Erdos_704.lean" },
        { pr: 8621, status: "approved", category: "erdos", corpus: "Erdős #1069", declaration: "erdos_1069.variants.lattice", summary: "Integer lattice construction for Szemerédi–Trotter rich-line incidence bounds.", archivePath: "proofs/erdos/Erdos_1069.lean" },
        { pr: 8622, status: "approved", category: "erdos", corpus: "Erdős #1070", declaration: "erdos_1070.variants.moser_spindle", summary: "Moser spindle construction bounding independence ratio of planar unit-distance graphs.", archivePath: "proofs/erdos/Erdos_1070.lean" },
        { pr: 8636, status: "approved", category: "arxiv-wiki", corpus: "Wikipedia", declaration: "three_square_packing_in_circle_bound", summary: "Minimal enclosing circle bound for packing three non-overlapping unit squares.", archivePath: "proofs/wikipedia/SquarePacking.lean" },
        { pr: 8637, status: "approved", category: "oeis", corpus: "OEIS A105751", declaration: "prime_divides_some_term", summary: "Prime divisibility theorem for integer sequence A105751.", archivePath: "proofs/oeis/A105751.lean" },
        { pr: 8639, status: "approved", category: "erdos", corpus: "Erdős #942", declaration: "erdos_942.variants.limsup", summary: "Limsup behavior of powerful numbers occurring in short intervals [n², (n+1)²).", archivePath: "proofs/erdos/Erdos_942.lean" },
        { pr: 8641, status: "approved", category: "arxiv-wiki", corpus: "Wikipedia", declaration: "sanity_check, BB_1", summary: "Busy Beaver function verification for 1-state, 2-symbol Turing machines.", archivePath: "proofs/wikipedia/BusyBeaver.lean" },
        { pr: 8642, status: "approved", category: "erdos", corpus: "Erdős #633", declaration: "IsCuttable.sq", summary: "Triangle dissection into square-number congruent similar sub-triangles.", archivePath: "proofs/erdos/Erdos_633.lean" },
        { pr: 8644, status: "approved", category: "erdos", corpus: "Erdős #340", declaration: "erdos_340.variants.third", summary: "Growth-rate bound for the greedy Sidon (Mian–Chowla) sequence.", archivePath: "proofs/erdos/Erdos_340.lean" },
        { pr: 8645, status: "approved", category: "arxiv-wiki", corpus: "Wikipedia", declaration: "pollock_tetrahedral.ncard_exceptions", summary: "Cardinality bound on exceptions in Pollock's tetrahedral numbers conjecture.", archivePath: "proofs/wikipedia/PollocksConjecture.lean" },
        { pr: 8655, status: "approved", category: "erdos", corpus: "Erdős #1088", declaration: "Erdos1088.f_isLeast", summary: "Minimality characterization for high-dimensional point sets avoiding equal distances.", archivePath: "proofs/erdos/Erdos_1088.lean" },
        { pr: 8656, status: "approved", category: "arxiv-wiki", corpus: "Paper", declaration: "SimpleGraph.lemma3", summary: "Degree sequences of triangle-free simple graphs (FormalConjectures/Paper).", archivePath: "proofs/papers" }
      ];

      function esc(s) {
        return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      }

      /* Toast + Copy */
      const toastRoot = document.getElementById("toast-root");
      function showToast(msg) {
        if (!toastRoot) return;
        const el = document.createElement("div");
        el.className = "toast";
        el.textContent = msg;
        toastRoot.appendChild(el);
        window.setTimeout(() => el.remove(), 2100);
      }

      async function copyText(text, label) {
        try {
          await navigator.clipboard.writeText(text);
        } catch (_e) {
          const t = document.createElement("textarea");
          t.value = text;
          t.style.position = "fixed";
          t.style.opacity = "0";
          document.body.appendChild(t);
          t.select();
          document.execCommand("copy");
          document.body.removeChild(t);
        }
        showToast(label);
      }

      /* Render Open Mathematics */
      const mathList = document.getElementById("math-list");
      if (mathList) {
        MATH_RECORDS.forEach((rec) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "mono-row reveal-row";
          btn.setAttribute("role", "listitem");
          btn.innerHTML = `
            <span class="row-idx">${esc(rec.idx)}</span>
            <span class="row-name">${esc(rec.title)}</span>
            <span class="row-desc">${esc(rec.sub)}</span>
            <span class="row-stat"><span class="status-dot ${rec.status === "ok" ? "ok" : "pending"}"></span>${esc(rec.metric)}</span>
            <span class="row-arrow" aria-hidden="true">↗</span>
          `;
          btn.addEventListener("click", () => openDrawer(rec, "Open Mathematics"));
          mathList.appendChild(btn);
        });
      }

      /* Render Systems Grid */
      const sysGrid = document.getElementById("systems-grid");
      if (sysGrid) {
        SYSTEMS.forEach((sys) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sys-cell reveal-item";
          btn.innerHTML = `
            <div>
              <div class="sys-cell-top">
                <span>${esc(sys.idx)}</span>
                <span>${esc(sys.ver)}</span>
              </div>
              <h3 class="sys-cell-title">${esc(sys.title)}</h3>
              <p class="sys-cell-desc">${esc(sys.sub)}</p>
            </div>
            <div class="sys-cell-foot">
              <span style="display:inline-flex;align-items:center;gap:8px;"><span class="status-dot ${sys.status === "ok" ? "ok" : "pending"}"></span>${esc(sys.foot)}</span>
              <span class="row-arrow">↗</span>
            </div>
          `;
          btn.addEventListener("click", () => openDrawer(sys, "Systems & Languages"));
          sysGrid.appendChild(btn);
        });
      }

      /* Render Archive List */
      const archiveList = document.getElementById("archive-list");
      if (archiveList) {
        ARCHIVES.forEach((item) => {
          const a = document.createElement("a");
          a.className = "mono-row reveal-row";
          a.style.textDecoration = "none";
          a.style.gridTemplateColumns = "44px minmax(0,1fr) auto 20px";
          a.href = item.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.innerHTML = `
            <span class="row-idx">${esc(item.idx)}</span>
            <span>
              <span class="row-name" style="display:block;font-size:1.35rem;">${esc(item.title)}</span>
              <span class="row-desc" style="display:block;font-size:12.5px;">${esc(item.sub)}</span>
            </span>
            <span class="row-stat">${esc(item.meta)}</span>
            <span class="row-arrow">↗</span>
          `;
          archiveList.appendChild(a);
        });
      }

      /* Detail Drawer */
      const drawer = document.getElementById("detail-drawer");
      const drawerBackdrop = document.getElementById("drawer-backdrop");
      const drawerClose = document.getElementById("drawer-close");
      const drawerKicker = document.getElementById("drawer-kicker");
      const drawerTitle = document.getElementById("drawer-title");
      const drawerMetric = document.getElementById("drawer-metric");
      const drawerSummary = document.getElementById("drawer-summary");
      const drawerFacts = document.getElementById("drawer-facts");
      const drawerCode = document.getElementById("drawer-code");
      const drawerLinks = document.getElementById("drawer-links");

      function openDrawer(item, group) {
        drawerKicker.textContent = `${group} · ${item.statusLabel}`;
        drawerTitle.textContent = item.title;
        drawerMetric.textContent = item.metric || item.ver || "";
        drawerSummary.textContent = item.summary;
        drawerFacts.innerHTML = (item.facts || [])
          .map(([k, v]) => `<li><span class="fk">${esc(k)}</span><span class="fv">${esc(v)}</span></li>`)
          .join("");
        if (item.code) {
          drawerCode.hidden = false;
          drawerCode.textContent = item.code;
        } else {
          drawerCode.hidden = true;
          drawerCode.textContent = "";
        }
        drawerLinks.innerHTML = "";
        (item.links || []).forEach((lnk) => {
          const a = document.createElement("a");
          a.className = "pill-btn";
          a.href = lnk.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `${lnk.label} ↗`;
          drawerLinks.appendChild(a);
        });
        if (item.links && item.links.length) {
          const cp = document.createElement("button");
          cp.type = "button";
          cp.className = "pill-btn pill-btn-quiet";
          cp.textContent = "Copy URL";
          cp.addEventListener("click", () => copyText(item.links[0].url, "Copied primary link"));
          drawerLinks.appendChild(cp);
        }
        drawerBackdrop.classList.add("is-open");
        drawer.classList.add("is-open");
        drawer.setAttribute("aria-hidden", "false");
        drawerClose.focus();
      }

      function closeDrawer() {
        drawerBackdrop.classList.remove("is-open");
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
      }

      drawerClose.addEventListener("click", closeDrawer);
      drawerBackdrop.addEventListener("click", closeDrawer);

      /* Lean 4 Registry */
      const prList = document.getElementById("pr-list");
      const prEmpty = document.getElementById("pr-empty");
      const prCount = document.getElementById("pr-count");
      const prToggle = document.getElementById("pr-toggle");
      const prSearch = document.getElementById("pr-search");
      const prTabs = Array.from(document.querySelectorAll("#pr-tabs .f-pill"));

      let activeFilter = "all";
      let searchQuery = "";
      let expanded = false;

      function renderPrs() {
        const filtered = PULL_REQUESTS.filter((it) => {
          if (activeFilter === "merged" && it.status !== "merged") return false;
          if (activeFilter !== "all" && activeFilter !== "merged" && it.category !== activeFilter) return false;
          if (!searchQuery) return true;
          return `#${it.pr} ${it.status} ${it.corpus} ${it.declaration} ${it.summary}`.toLowerCase().includes(searchQuery);
        });
        const isFiltering = activeFilter !== "all" || searchQuery.length > 0;
        const visible = isFiltering || expanded ? filtered : filtered.slice(0, DEFAULT_VISIBLE);

        prCount.textContent = `${visible.length} of ${filtered.length}` + (isFiltering ? ` (from ${PULL_REQUESTS.length})` : "");
        if (isFiltering || filtered.length <= DEFAULT_VISIBLE) {
          prToggle.hidden = true;
        } else {
          prToggle.hidden = false;
          prToggle.textContent = expanded ? "Show top 6" : `Show all ${filtered.length} proofs`;
          prToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
        }

        if (!visible.length) {
          prList.innerHTML = "";
          prEmpty.hidden = false;
          return;
        }
        prEmpty.hidden = true;
        prList.innerHTML = visible
          .map((it) => {
            const prUrl = `${PR_BASE}${it.pr}`;
            const leanUrl = it.archivePath.endsWith(".lean")
              ? `${ARCHIVE_BASE}${it.archivePath}`
              : `https://github.com/l4rp7/formal-conjectures-proofs/tree/main/${it.archivePath}`;
            const statusText = it.status === "merged" ? "Merged" : "Approved";
            const dotCls = it.status === "merged" ? "ok" : "pending";
            return `
              <div class="pr-row">
                <a class="pr-id" href="${prUrl}" target="_blank" rel="noopener noreferrer">#${it.pr}</a>
                <div>
                  <div>
                    <span class="pr-decl">${esc(it.declaration)}</span>
                    <span class="pr-corpus">${esc(it.corpus)}</span>
                  </div>
                  <div class="pr-sum">${esc(it.summary)}</div>
                </div>
                <div class="pr-links">
                  <span style="display:inline-flex;align-items:center;gap:6px;"><span class="status-dot ${dotCls}"></span>${statusText}</span>
                  <a href="${leanUrl}" target="_blank" rel="noopener noreferrer">Lean ↗</a>
                </div>
              </div>
            `;
          })
          .join("");
      }

      prTabs.forEach((btn) => {
        btn.addEventListener("click", () => {
          activeFilter = btn.dataset.filter || "all";
          prTabs.forEach((b) => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
          renderPrs();
        });
      });

      prSearch.addEventListener("input", (e) => {
        searchQuery = (e.target.value || "").trim().toLowerCase();
        renderPrs();
      });

      prToggle.addEventListener("click", () => {
        expanded = !expanded;
        renderPrs();
      });

      renderPrs();

      /* Corner Card Dismiss */
      const cornerCard = document.getElementById("corner-card");
      const cornerClose = document.getElementById("corner-close");
      if (cornerClose && cornerCard) {
        cornerClose.addEventListener("click", () => cornerCard.classList.add("is-hidden"));
      }

      /* Menu Overlay */
      const navOverlay = document.getElementById("nav-overlay");
      const menuOpen = document.getElementById("menu-open");
      const menuClose = document.getElementById("menu-close");

      function setMenu(open) {
        navOverlay.classList.toggle("is-open", open);
        navOverlay.setAttribute("aria-hidden", open ? "false" : "true");
      }

      menuOpen.addEventListener("click", () => setMenu(true));
      menuClose.addEventListener("click", () => setMenu(false));
      Array.from(document.querySelectorAll("[data-nav-close]")).forEach((a) => {
        a.addEventListener("click", () => setMenu(false));
      });

      /* Contact Modal & BibTeX Copy */
      const contactModal = document.getElementById("contact-modal");
      const contactOpen = document.getElementById("contact-open");
      const contactClose = document.getElementById("contact-close");
      const copyEmailModal = document.getElementById("copy-email-modal");
      const copyOrcidModal = document.getElementById("copy-orcid-modal");
      const copyBibBtn = document.getElementById("copy-bibtex");
      const bibCode = document.getElementById("bibtex-code");

      function setContact(open) {
        contactModal.classList.toggle("is-open", open);
        contactModal.setAttribute("aria-hidden", open ? "false" : "true");
      }

      contactOpen.addEventListener("click", () => setContact(true));
      contactClose.addEventListener("click", () => setContact(false));
      contactModal.addEventListener("click", (e) => { if (e.target === contactModal) setContact(false); });
      copyEmailModal.addEventListener("click", () => copyText("babajibendkule91@gmail.com", "Email copied"));
      copyOrcidModal.addEventListener("click", () => copyText("0009-0004-8376-4387", "ORCID copied"));
      copyBibBtn.addEventListener("click", () => {
        copyText(bibCode.textContent || "", "BibTeX v1.7.0 copied");
        copyBibBtn.textContent = "Copied";
        window.setTimeout(() => { copyBibBtn.textContent = "Copy"; }, 1800);
      });

      /* Command Palette (⌘K / /) */
      const cmdkModal = document.getElementById("cmdk-modal");
      const cmdkInput = document.getElementById("cmdk-input");
      const cmdkList = document.getElementById("cmdk-list");
      const openCmdkBtn = document.getElementById("open-cmdk");

      const CMD_ITEMS = [
        { g: "Actions", l: "Copy BibTeX (v1.7.0)", s: "Zenodo DOI", run: () => copyText(bibCode.textContent || "", "BibTeX copied") },
        { g: "Actions", l: "Copy ORCID", s: "0009-0004-8376-4387", run: () => copyText("0009-0004-8376-4387", "ORCID copied") },
        { g: "Actions", l: "Copy Email", s: "babajibendkule91@gmail.com", run: () => copyText("babajibendkule91@gmail.com", "Email copied") },
        ...MATH_RECORDS.map((m) => ({ g: "Open Mathematics", l: m.title, s: m.metric, kw: m.sub, run: () => openDrawer(m, "Open Mathematics") })),
        ...SYSTEMS.map((s) => ({ g: "Systems", l: s.title, s: s.ver, kw: s.sub, run: () => openDrawer(s, "Systems & Languages") })),
        ...ARCHIVES.map((a) => ({ g: "Archives", l: a.title, s: a.meta, kw: a.sub, run: () => window.open(a.url, "_blank", "noopener,noreferrer") }))
      ];

      let cmdkOpen = false;
      let cmdkSel = 0;
      let cmdkFiltered = CMD_ITEMS.slice();

      function renderCmdk() {
        const q = (cmdkInput.value || "").trim().toLowerCase();
        cmdkFiltered = !q
          ? CMD_ITEMS.slice()
          : CMD_ITEMS.filter((it) => `${it.g} ${it.l} ${it.s} ${it.kw || ""}`.toLowerCase().includes(q));
        if (cmdkSel >= cmdkFiltered.length) cmdkSel = 0;
        if (!cmdkFiltered.length) {
          cmdkList.innerHTML = `<div style="padding:18px 10px;color:var(--taupe);font-size:13px;">No matching entries.</div>`;
          return;
        }
        let html = "";
        let lastG = "";
        cmdkFiltered.forEach((it, idx) => {
          if (it.g !== lastG) {
            lastG = it.g;
            html += `<div class="cmdk-grp">${esc(it.g)}</div>`;
          }
          html += `<button type="button" class="cmdk-item${idx === cmdkSel ? " is-selected" : ""}" data-idx="${idx}"><span>${esc(it.l)}</span><span class="mono" style="font-size:11px;color:var(--taupe);">${esc(it.s)}</span></button>`;
        });
        cmdkList.innerHTML = html;
        Array.from(cmdkList.querySelectorAll(".cmdk-item")).forEach((el) => {
          el.addEventListener("pointerenter", () => {
            cmdkSel = Number(el.dataset.idx);
            Array.from(cmdkList.querySelectorAll(".cmdk-item")).forEach((b, i) => b.classList.toggle("is-selected", i === cmdkSel));
          });
          el.addEventListener("click", () => {
            const pick = cmdkFiltered[Number(el.dataset.idx)];
            closeCmdk();
            if (pick) pick.run();
          });
        });
      }

      function openCmdk() {
        closeDrawer();
        setMenu(false);
        setContact(false);
        cmdkOpen = true;
        cmdkSel = 0;
        cmdkInput.value = "";
        renderCmdk();
        cmdkModal.classList.add("is-open");
        cmdkModal.setAttribute("aria-hidden", "false");
        window.setTimeout(() => cmdkInput.focus(), 20);
      }

      function closeCmdk() {
        cmdkOpen = false;
        cmdkModal.classList.remove("is-open");
        cmdkModal.setAttribute("aria-hidden", "true");
      }

      openCmdkBtn.addEventListener("click", openCmdk);
      cmdkModal.addEventListener("click", (e) => { if (e.target === cmdkModal) closeCmdk(); });
      cmdkInput.addEventListener("input", () => { cmdkSel = 0; renderCmdk(); });

      document.addEventListener("keydown", (e) => {
        const tag = ((e.target && e.target.tagName) || "").toLowerCase();
        const typing = tag === "input" || tag === "textarea";

        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
          e.preventDefault();
          cmdkOpen ? closeCmdk() : openCmdk();
          return;
        }
        if (cmdkOpen) {
          if (e.key === "Escape") { e.preventDefault(); closeCmdk(); }
          else if (e.key === "ArrowDown" && cmdkFiltered.length) {
            e.preventDefault();
            cmdkSel = (cmdkSel + 1) % cmdkFiltered.length;
            renderCmdk();
          } else if (e.key === "ArrowUp" && cmdkFiltered.length) {
            e.preventDefault();
            cmdkSel = (cmdkSel - 1 + cmdkFiltered.length) % cmdkFiltered.length;
            renderCmdk();
          } else if (e.key === "Enter" && cmdkFiltered[cmdkSel]) {
            e.preventDefault();
            const pick = cmdkFiltered[cmdkSel];
            closeCmdk();
            pick.run();
          }
          return;
        }
        if (e.key === "Escape") {
          closeDrawer();
          setMenu(false);
          setContact(false);
        } else if (!typing && e.key === "/" && !e.metaKey && !e.ctrlKey) {
          e.preventDefault();
          openCmdk();
        }
      });

      /* ============================================================
         REAL WEBGL GOLDEN POST-PROCESSING SHADER (+ 2D FALLBACK)
         Volumetric warm golden light beams, scroll-reactive bloom & grain
         ============================================================ */
      const canvas = document.getElementById("atmos-canvas");
      let scrollRatioHero = 0;
      let pointerX = 0, pointerY = 0;
      let smoothPX = 0, smoothPY = 0;

      function initWebGLPostProcess() {
        if (!canvas) return false;
        const gl = canvas.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
        if (!gl) return false;

        const vsSrc = `
          attribute vec2 a_pos;
          varying vec2 v_uv;
          void main() {
            v_uv = a_pos * 0.5 + 0.5;
            gl_Position = vec4(a_pos, 0.0, 1.0);
          }
        `;
        const fsSrc = `
          precision mediump float;
          varying vec2 v_uv;
          uniform float u_time;
          uniform float u_scroll;
          uniform vec2 u_mouse;
          uniform vec2 u_res;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          void main() {
            vec2 uv = v_uv;
            float aspect = u_res.x / max(u_res.y, 1.0);
            vec2 center = vec2(0.5 + u_mouse.x * 0.05, 0.44 - u_scroll * 0.09 + u_mouse.y * 0.04);
            vec2 d = (uv - center) * vec2(aspect, 1.0);
            float dist = length(d);

            /* Warm golden corridor sun-bloom */
            float bloom = exp(-dist * (2.25 - u_scroll * 0.55)) * (0.28 + u_scroll * 0.14);

            /* Subtle diagonal architectural light shaft */
            float shaftCoord = (uv.x - 0.52) * 1.65 + (uv.y - 0.6) * 0.85;
            float shaft = exp(-shaftCoord * shaftCoord * 18.0) * (0.11 + 0.04 * sin(u_time * 0.45));

            /* Floating subtle sunlit dust motes */
            float dust = 0.0;
            for (int i = 0; i < 6; i++) {
              float fi = float(i);
              vec2 mPos = vec2(
                fract(0.17 * fi + u_time * (0.008 + 0.002 * fi) + sin(u_time * 0.25 + fi) * 0.04),
                fract(0.23 * fi + u_time * (0.012 + 0.003 * fi))
              );
              vec2 md = (uv - mPos) * vec2(aspect, 1.0);
              dust += smoothstep(0.011, 0.0, length(md)) * 0.22;
            }

            /* Fine procedural film grain */
            float grain = (hash(floor(uv * u_res * 0.5) + floor(u_time * 24.0)) - 0.5) * 0.032;

            vec3 gold = vec3(0.95, 0.76, 0.47);
            vec3 amber = vec3(0.84, 0.58, 0.28);
            vec3 col = gold * (bloom + dust) + amber * shaft + vec3(grain);
            float alpha = clamp(bloom + shaft + dust + abs(grain), 0.0, 0.85);
            gl_FragColor = vec4(col, alpha);
          }
        `;

        function compile(type, src) {
          const sh = gl.createShader(type);
          gl.shaderSource(sh, src);
          gl.compileShader(sh);
          if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
          return sh;
        }

        const vs = compile(gl.VERTEX_SHADER, vsSrc);
        const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
        if (!vs || !fs) return false;

        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);

        const locPos = gl.getAttribLocation(prog, "a_pos");
        const uTime = gl.getUniformLocation(prog, "u_time");
        const uScroll = gl.getUniformLocation(prog, "u_scroll");
        const uMouse = gl.getUniformLocation(prog, "u_mouse");
        const uRes = gl.getUniformLocation(prog, "u_res");

        function resizeGL() {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
          canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
          gl.viewport(0, 0, canvas.width, canvas.height);
        }

        resizeGL();
        window.addEventListener("resize", resizeGL);

        const start = performance.now();
        function frame(now) {
          if (scrollRatioHero < 1.15) {
            gl.useProgram(prog);
            gl.enableVertexAttribArray(locPos);
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
            gl.uniform1f(uTime, (now - start) * 0.001);
            gl.uniform1f(uScroll, scrollRatioHero);
            gl.uniform2f(uMouse, smoothPX, smoothPY);
            gl.uniform2f(uRes, canvas.width, canvas.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          }
          window.requestAnimationFrame(frame);
        }
        window.requestAnimationFrame(frame);
        return true;
      }

      if (!initWebGLPostProcess() && canvas) {
        const ctx = canvas.getContext("2d");
        const motes = Array.from({ length: 30 }, () => ({
          x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 1.8,
          vx: (Math.random() - 0.5) * 0.00018, vy: -0.0001 - Math.random() * 0.0002, a: 0.16 + Math.random() * 0.34
        }));
        function resize2d() {
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
          canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
          canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
          if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize2d();
        window.addEventListener("resize", resize2d);
        function draw2d() {
          if (ctx && canvas.clientWidth > 0) {
            const cw = canvas.clientWidth, ch = canvas.clientHeight;
            ctx.clearRect(0, 0, cw, ch);
            const grad = ctx.createRadialGradient(cw * 0.5, ch * (0.42 + scrollRatioHero * 0.12), 0, cw * 0.5, ch * 0.45, Math.max(cw, ch) * 0.48);
            grad.addColorStop(0, `rgba(244, 198, 122, ${0.2 + scrollRatioHero * 0.1})`);
            grad.addColorStop(1, "rgba(10, 9, 8, 0)");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, cw, ch);
            motes.forEach((m) => {
              m.x = (m.x + m.vx + 1) % 1;
              m.y = (m.y + m.vy + 1) % 1;
              ctx.beginPath();
              ctx.arc(m.x * cw, m.y * ch, m.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(248, 224, 182, ${m.a})`;
              ctx.fill();
            });
          }
          window.requestAnimationFrame(draw2d);
        }
        window.requestAnimationFrame(draw2d);
      }

      /* ============================================================
         SCROLL-DRIVEN CAMERA CORRIDOR ZOOM & PARALLAX
         ============================================================ */
      const cinemaStage = document.getElementById("top");
      const facadeLayer = document.getElementById("facade-layer");
      const heroScene = document.getElementById("hero-scene");
      const facadeTypo = document.getElementById("facade-typo");
      const scrollCue = document.getElementById("scroll-cue");
      const topbar = document.getElementById("topbar");
      const scrollLine = document.getElementById("scroll-line");
      const interlude = document.getElementById("interlude");
      const interludeImg = document.getElementById("interlude-img");
      const wWhere = document.getElementById("w-where");
      const wFormal = document.getElementById("w-formal");
      const wProofs = document.getElementById("w-proofs");
      const wAmp = document.getElementById("w-amp");
      const wSystems = document.getElementById("w-systems");
      const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      window.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
      }, { passive: true });

      function updateCinemaScroll() {
        const y = window.scrollY;
        const maxDoc = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (scrollLine) scrollLine.style.transform = `scaleX(${Math.min(1, y / maxDoc)})`;
        if (topbar) topbar.classList.toggle("is-scrolled", y > 48);

        if (cinemaStage && facadeLayer) {
          const rect = cinemaStage.getBoundingClientRect();
          const span = Math.max(1, cinemaStage.offsetHeight - window.innerHeight);
          const p = Math.min(1, Math.max(0, -rect.top / span));
          scrollRatioHero = p;

          smoothPX += (pointerX - smoothPX) * 0.08;
          smoothPY += (pointerY - smoothPY) * 0.08;

          if (!reduceMotion) {
            const zoom = 1 + p * 0.96;
            const shiftX = -smoothPX * 14;
            const shiftY = -smoothPY * 10 - p * 34;
            facadeLayer.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) scale(${zoom.toFixed(4)})`;
          }

          const heroOpacity = Math.max(0, Math.min(1, 1 - (p - 0.05) / 0.30));
          if (heroScene) {
            heroScene.style.opacity = heroOpacity.toFixed(3);
            if (!reduceMotion) heroScene.style.transform = `translate3d(0, ${(-p * 75).toFixed(1)}px, 0)`;
          }
          if (scrollCue) scrollCue.style.opacity = Math.max(0, 1 - p * 4).toFixed(3);

          const typoIn = Math.max(0, Math.min(1, (p - 0.30) / 0.26));
          const typoOut = Math.max(0, Math.min(1, 1 - (p - 0.86) / 0.14));
          if (facadeTypo) {
            facadeTypo.style.opacity = (typoIn * typoOut).toFixed(3);
            if (!reduceMotion) {
              const drift = (1 - typoIn) * 44;
              if (wWhere) wWhere.style.transform = `translate3d(${(-drift * 0.6).toFixed(1)}px, ${drift.toFixed(1)}px, 0)`;
              if (wFormal) wFormal.style.transform = `translate3d(${(drift * 0.8).toFixed(1)}px, ${(drift * 0.6).toFixed(1)}px, 0)`;
              if (wProofs) wProofs.style.transform = `translate3d(${(-drift * 0.4).toFixed(1)}px, ${(drift * 1.1).toFixed(1)}px, 0)`;
              if (wAmp) wAmp.style.transform = `translate3d(-50%, ${(drift * 0.85).toFixed(1)}px, 0)`;
              if (wSystems) wSystems.style.transform = `translate3d(${(drift * 0.6).toFixed(1)}px, ${(drift * 1.2).toFixed(1)}px, 0)`;
            }
          }
        }

        if (!reduceMotion && interlude && interludeImg) {
          const ir = interlude.getBoundingClientRect();
          if (ir.bottom > 0 && ir.top < window.innerHeight) {
            const ip = (window.innerHeight - ir.top) / (window.innerHeight + ir.height);
            interludeImg.style.transform = `translate3d(0, ${((ip - 0.5) * 90).toFixed(1)}px, 0) scale(1.06)`;
          }
        }

        window.requestAnimationFrame(updateCinemaScroll);
      }

      window.requestAnimationFrame(updateCinemaScroll);

      /* ============================================================
         GSAP 3.12.5 quickTo MAGNETIC HOVER + ScrollTrigger REVEALS
         ============================================================ */
      window.addEventListener("load", () => {
        const hasGsap = typeof window.gsap !== "undefined";
        const mags = Array.from(document.querySelectorAll(".magnetic"));

        mags.forEach((el) => {
          const xTo = hasGsap ? window.gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" }) : null;
          const yTo = hasGsap ? window.gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" }) : null;

          el.addEventListener("pointermove", (e) => {
            if (e.pointerType === "touch" || reduceMotion) return;
            const r = el.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.24;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.28;
            if (xTo && yTo) { xTo(dx); yTo(dy); }
            else { el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`; }
          });

          el.addEventListener("pointerleave", () => {
            if (xTo && yTo) { xTo(0); yTo(0); }
            else { el.style.transform = "translate3d(0, 0, 0)"; }
          });
        });

        if (hasGsap && typeof window.ScrollTrigger !== "undefined" && !reduceMotion) {
          window.gsap.registerPlugin(window.ScrollTrigger);
          document.querySelectorAll(".reveal-item").forEach((el) => {
            window.gsap.from(el, {
              y: 26,
              opacity: 0,
              duration: 0.78,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: el, start: "top 88%", once: true }
            });
          });
          document.querySelectorAll(".reveal-row").forEach((el, i) => {
            window.gsap.from(el, {
              y: 18,
              opacity: 0,
              duration: 0.62,
              delay: (i % 4) * 0.04,
              ease: "power2.out",
              clearProps: "transform,opacity",
              scrollTrigger: { trigger: el, start: "top 92%", once: true }
            });
          });
        }
      });
    })();
