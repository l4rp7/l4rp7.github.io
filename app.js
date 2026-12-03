(() => {
  "use strict";

  const ARCHIVE_BASE = "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/";
  const PR_BASE = "https://github.com/google-deepmind/formal-conjectures/pull/";
  const DEFAULT_VISIBLE = 6;

  const PULL_REQUESTS = [
    {
      pr: 8692,
      status: "merged",
      category: "arxiv-wiki",
      corpus: "arXiv 2607.27197",
      declaration: "maxwell_conjecture.variants.two_charges",
      summary: "Maxwell's electrostatic equilibrium conjecture for two point charges (merged Dec 1, 2026).",
      archivePath: "proofs/arxiv/2607.27197_MaxwellConjecture.lean"
    },
    {
      pr: 8598,
      status: "approved",
      category: "oeis",
      corpus: "OEIS A189409",
      declaration: "conjecture_1 (disproof)",
      summary: "Disproof of primorial-square-plus-one conjecture via explicit counterexample n = 9.",
      archivePath: "proofs/oeis/A189409.lean"
    },
    {
      pr: 8617,
      status: "approved",
      category: "arxiv-wiki",
      corpus: "arXiv 2607.05739",
      declaration: "x_eq_tan_sum_arctan",
      summary: "Trigonometric identity relating tangent of finite arctangent sums.",
      archivePath: "proofs/arxiv/2607.05739_TanArctanSum.lean"
    },
    {
      pr: 8618,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #780",
      declaration: "erdos_780.variants.sharp",
      summary: "Sharpness bound for chromatic number of Kneser hypergraph colorings.",
      archivePath: "proofs/erdos/Erdos_780.lean"
    },
    {
      pr: 8620,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #704",
      declaration: "erdos_704.variants.cube_colouring",
      summary: "Hypercube coloring upper bound for unit-distance graphs in Euclidean space.",
      archivePath: "proofs/erdos/Erdos_704.lean"
    },
    {
      pr: 8621,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #1069",
      declaration: "erdos_1069.variants.lattice",
      summary: "Integer lattice construction for Szemer\u00e9di\u2013Trotter rich-line incidence bounds.",
      archivePath: "proofs/erdos/Erdos_1069.lean"
    },
    {
      pr: 8622,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #1070",
      declaration: "erdos_1070.variants.moser_spindle",
      summary: "Moser spindle construction bounding independence ratio of planar unit-distance graphs.",
      archivePath: "proofs/erdos/Erdos_1070.lean"
    },
    {
      pr: 8636,
      status: "approved",
      category: "arxiv-wiki",
      corpus: "Wikipedia",
      declaration: "three_square_packing_in_circle_bound",
      summary: "Minimal enclosing circle bound for packing three non-overlapping unit squares.",
      archivePath: "proofs/wikipedia/SquarePacking.lean"
    },
    {
      pr: 8637,
      status: "approved",
      category: "oeis",
      corpus: "OEIS A105751",
      declaration: "prime_divides_some_term",
      summary: "Prime divisibility theorem for integer sequence A105751.",
      archivePath: "proofs/oeis/A105751.lean"
    },
    {
      pr: 8639,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #942",
      declaration: "erdos_942.variants.limsup",
      summary: "Limsup behavior of powerful numbers occurring in short intervals [n^2, (n+1)^2).",
      archivePath: "proofs/erdos/Erdos_942.lean"
    },
    {
      pr: 8641,
      status: "approved",
      category: "arxiv-wiki",
      corpus: "Wikipedia",
      declaration: "sanity_check, BB_1",
      summary: "Busy Beaver function verification for 1-state, 2-symbol Turing machines.",
      archivePath: "proofs/wikipedia/BusyBeaver.lean"
    },
    {
      pr: 8642,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #633",
      declaration: "IsCuttable.sq",
      summary: "Triangle dissection into square-number congruent similar sub-triangles.",
      archivePath: "proofs/erdos/Erdos_633.lean"
    },
    {
      pr: 8644,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #340",
      declaration: "erdos_340.variants.third",
      summary: "Growth-rate bound for the greedy Sidon (Mian\u2013Chowla) sequence.",
      archivePath: "proofs/erdos/Erdos_340.lean"
    },
    {
      pr: 8645,
      status: "approved",
      category: "arxiv-wiki",
      corpus: "Wikipedia",
      declaration: "pollock_tetrahedral.ncard_exceptions",
      summary: "Cardinality bound on exceptions in Pollock's tetrahedral numbers conjecture.",
      archivePath: "proofs/wikipedia/PollocksConjecture.lean"
    },
    {
      pr: 8655,
      status: "approved",
      category: "erdos",
      corpus: "Erd\u0151s #1088",
      declaration: "Erdos1088.f_isLeast",
      summary: "Minimality characterization for high-dimensional point sets avoiding equal distances.",
      archivePath: "proofs/erdos/Erdos_1088.lean"
    },
    {
      pr: 8656,
      status: "approved",
      category: "arxiv-wiki",
      corpus: "Paper",
      declaration: "SimpleGraph.lemma3",
      summary: "Degree sequences of triangle-free simple graphs (FormalConjectures/Paper).",
      archivePath: "proofs/papers"
    }
  ];

  // Theme toggle
  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem("theme", next);
      } catch (_e) {}
    });
  }

  // Proof registry filtering & expand/collapse
  const tbody = document.getElementById("pr-tbody");
  const countEl = document.getElementById("pr-count");
  const emptyEl = document.getElementById("pr-empty");
  const searchInput = document.getElementById("pr-search");
  const toggleBtn = document.getElementById("pr-toggle");
  const filterButtons = Array.from(document.querySelectorAll(".tab"));

  let activeFilter = "all";
  let searchQuery = "";
  let expanded = false;

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function matches(item) {
    if (activeFilter === "merged" && item.status !== "merged") return false;
    if (activeFilter !== "all" && activeFilter !== "merged" && item.category !== activeFilter) {
      return false;
    }
    if (!searchQuery) return true;
    const haystack = `#${item.pr} ${item.status} ${item.corpus} ${item.declaration} ${item.summary}`.toLowerCase();
    return haystack.includes(searchQuery);
  }

  function render() {
    if (!tbody) return;
    const filtered = PULL_REQUESTS.filter(matches);
    const isFiltering = activeFilter !== "all" || searchQuery.length > 0;
    const visible = isFiltering || expanded ? filtered : filtered.slice(0, DEFAULT_VISIBLE);

    if (countEl) {
      countEl.textContent = isFiltering
        ? `${filtered.length} of ${PULL_REQUESTS.length}`
        : `${visible.length} of ${PULL_REQUESTS.length}`;
    }

    if (toggleBtn) {
      if (isFiltering || filtered.length <= DEFAULT_VISIBLE) {
        toggleBtn.hidden = true;
      } else {
        toggleBtn.hidden = false;
        toggleBtn.textContent = expanded ? "Show top 6 proofs" : `Show all ${filtered.length} proofs`;
        toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
      }
    }

    if (visible.length === 0) {
      tbody.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    tbody.innerHTML = visible
      .map((item) => {
        const isMerged = item.status === "merged";
        const prUrl = `${PR_BASE}${item.pr}`;
        const archiveUrl = item.archivePath.endsWith(".lean")
          ? `${ARCHIVE_BASE}${item.archivePath}`
          : `https://github.com/l4rp7/formal-conjectures-proofs/tree/main/${item.archivePath}`;
        const statusLabel = isMerged ? "Merged" : "Approved";
        const statusClass = isMerged ? "status-pill is-merged" : "status-pill";

        return `<tr>
          <td class="col-pr"><a href="${prUrl}" target="_blank" rel="noopener noreferrer">#${item.pr}</a></td>
          <td class="col-status"><span class="${statusClass}"><span class="status-dot" aria-hidden="true"></span>${statusLabel}</span></td>
          <td class="col-corpus">${escapeHtml(item.corpus)}</td>
          <td class="col-decl">
            <span class="decl-name">${escapeHtml(item.declaration)}</span>
            <span class="decl-summary">${escapeHtml(item.summary)}</span>
          </td>
          <td class="col-links">
            <span class="row-links">
              <a href="${prUrl}" target="_blank" rel="noopener noreferrer">PR</a>
              <span aria-hidden="true">&middot;</span>
              <a href="${archiveUrl}" target="_blank" rel="noopener noreferrer">Archive</a>
            </span>
          </td>
        </tr>`;
      })
      .join("");
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter || "all";
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      searchQuery = (event.target.value || "").trim().toLowerCase();
      render();
    });
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      expanded = !expanded;
      render();
    });
  }

  // BibTeX copy
  const copyBtn = document.getElementById("copy-bibtex");
  const bibtexEl = document.getElementById("bibtex-code");

  if (copyBtn && bibtexEl) {
    copyBtn.addEventListener("click", async () => {
      const text = bibtexEl.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
      } catch (_err) {
        const area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      copyBtn.textContent = "Copied";
      copyBtn.classList.add("is-copied");
      window.setTimeout(() => {
        copyBtn.textContent = "Copy";
        copyBtn.classList.remove("is-copied");
      }, 2000);
    });
  }

  render();
})();
