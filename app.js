(() => {
      "use strict";

      const MATH_RECORDS = [
        {
          idx: "00",
          title: "MathOverflow #512655 (Keccak χ)",
          sub: "Cyclic trace hyperplane & χ⁻¹ linear structures",
          metric: "All odd n ≥ 1 · Pure Lean 4.33.1",
          status: "ok",
          statusLabel: "Proved · Release v1.14.0",
          summary: "Proved affirmatively that for every odd n ≥ 1 and nonzero b ∈ Z₂ⁿ, the support Supp(b) of the cyclic trace W_b(a) = Tr(A₀(a)⋯Aₙ₋₁(a)) is nonempty and never contained in an affine subspace of codimension ≥ 2, via the exact Trace–Walsh identity, bijectivity of Keccak χ, and an explicit 4-rule single-zero-run spanning proof of U_c.",
          facts: [
            ["Theorem", "KeccakCyclicTrace.mathoverflow_512655 (odd n ≥ 1, b ≠ 0)"],
            ["Kernel Receipt", "1,997 lines Pure Lean 4 v4.33.1 · 0 external imports · 0 sorry"],
            ["Axioms", "[propext, Classical.choice, Quot.sound] only"],
            ["Recent v1.12–v1.14", "MO #512655 · MO #516405 · MO #488758 · Graffiti.pc #174"]
          ],
          links: [
            { label: "Release v1.14.0", url: "https://github.com/l4rp7/formal-conjectures-proofs/releases/tag/v1.14.0" },
            { label: "Lean 4 Proof", url: "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/keccak_cyclic_trace_hyperplane_mo512655/keccak_cyclic_trace_hyperplane_mo512655.lean" },
            { label: "MathOverflow #512655", url: "https://mathoverflow.net/questions/512655/does-the-support-of-a-cyclic-trace-of-2-times2-sign-matrices-always-span-a-hyp" }
          ]
        },
        {
          idx: "00b",
          title: "Verified Science Proofs (Vexil + Lean 4)",
          sub: "6 Domains: Paleoclimate · Quantum Info · Photonics · CRNT · Celestial Mechanics · Power Grids",
          metric: "6 Certified Bundles · 76 Vexil Kernel Rules · 60–65-Digit mpmath.iv + Lean 4",
          status: "ok",
          statusLabel: "Triple-Oracle Certified · v0.2.0 · Dec 31, 2026",
          summary: "Machine-verified scientific discoveries combining Vexil v4.3.0 (vexil-kernel-1.2) interval-AD witnesses, 60–65-digit mpmath.iv interval arithmetic (zero float64 proof leaks), and standalone Lean 4.33.1 proofs across 6 domains: Saltzman–Maasch 3D paleoclimate Bautin surface (arXiv:2508.15206v2), low-noise depolarizing quantum channel thresholds & 5-qubit superadditivity (arXiv:2612.27233v1), non-Hermitian photonic EP restoration (arXiv:2612.12342v1), Class 3 minimal CRN Bautin bifurcation (arXiv:2612.45461), Albouy–Cabral–Santos Problem 14 (arXiv:1305.3191 / 2610.31036), and 5-bus lossy K₅ PV power-flow.",
          facts: [
            ["Climate & Quantum (Runs #5–6)", "Saltzman–Maasch 3D Hopf–Bautin l₂<0 + 3×3 Lyapunov P,Q≻0 (17 Lean 4 thms) · Depolarizing 0<q_s<q_c<q_b<q_hash<1/4 + 5-qubit superadditivity"],
            ["Photonics & CRNT (Runs #3–4)", "Non-Hermitian EP restoration (6 Krawczyk boxes, Petermann blowup 50.88→4805.15, 13 Lean 4 thms) · Class 3 CRN Bautin l₂<0 (11 Lean 4 thms)"],
            ["Celestial & Grids (Runs #1–2)", "Problem 14 N=6,7,8 (11 O(2) classes, interval LDLᵀ inertia, 23 Lean 4 thms) · Lossy K₅ Power-Flow (10 equilibria, 5 Lean 4 thms)"],
            ["Triple-Oracle Stack", "vexil-kernel-1.2 (76 rules) · 60–65-digit mpmath.iv (0 float64 proof leaks) · Pure Lean 4.33.1 (0 custom axioms)"]
          ],
          links: [
            { label: "verified-science-proofs (v0.2.0)", url: "https://github.com/l4rp7/verified-science-proofs" },
            { label: "Saltzman–Maasch 3D", url: "https://github.com/l4rp7/verified-science-proofs/tree/main/proofs/climate_dynamics/saltzman_maasch_3d_bautin" },
            { label: "Depolarizing QInfo", url: "https://github.com/l4rp7/verified-science-proofs/tree/main/proofs/quantum_info/depolarizing_low_noise_thresholds" },
            { label: "EP Photonics", url: "https://github.com/l4rp7/verified-science-proofs/tree/main/proofs/photonics/nonhermitian_ep_restoration" },
            { label: "CRNT Bautin", url: "https://github.com/l4rp7/verified-science-proofs/tree/main/proofs/crnt/crnt_class3_bautin" }
          ]
        },
        {
          idx: "01",
          title: "Erdős #169 & #153",
          sub: "k-AP-free harmonic sums & Sidon gaps",
          metric: "f(4) > 4.441 · liminf > 28",
          status: "ok",
          statusLabel: "Listed · aiXiv:2612.03871 (v2)",
          summary: "Simultaneous 13-cone surgery on Walker's S₅₅ beats his 5,603-core-hour f(4) record, a Zero-Free Base-p Kempner theorem gives new f(6), f(8), f(9) bounds, and exact rational deg-120 Legendre–Hankel duality proves liminf f(n) ≥ 78553515076/2804263935 > 28 for Erdős #153.",
          facts: [
            ["Erdős #169 f(4)", "≥ 4.441002127480 (> +0.001248 over Walker)"],
            ["Erdős #169 f(6,8,9)", "f(6) ≥ 8.25828 · f(8) ≥ 13.76295 · f(9) ≥ 13.79152"],
            ["Erdős #153 Bound", "liminf f(n) ≥ 28.0121689316 (+75.08% over 16)"],
            ["Near-Extremal", "F(A) ≥ 8 ln(1/(max(ε,0)+6n⁻½)) − 45 (n ≥ 100)"]
          ],
          links: [
            { label: "aiXiv:2612.03871", url: "https://aixiv.online/abs/2612.03871" },
            { label: "Zenodo v1.8.0", url: "https://zenodo.org/records/25102078" }
          ]
        },
        {
          idx: "02",
          title: "Erdős #1011 (r = 4)",
          sub: "Triangle-free 4-chromatic threshold",
          metric: "63 / 75 orders closed",
          status: "ok",
          statusLabel: "Listed · aiXiv:2612.03871 (v2)",
          summary: "Repaired a multi-edge contraction gap in Ren–Wang–Wang–Yang eq. (3.9), tightened f₄(n) = ⌊(n−3)²/4⌋ + 6 from n ≥ 90 down to n ≥ 29 (closing 29–32), and dual-verified f₄(15) = 42 and f₄(16) = 48 (gap narrowed to [17, 28]).",
          facts: [
            ["Analytic Reduction", "n ≥ 90 → n ≥ 29 (61 orders closed)"],
            ["Exact Finite Orders", "f₄(15) = 42, f₄(16) = 48 (open gap [17, 28])"],
            ["Uniqueness & Thm 1.5", "Uniqueness n ≥ 31 · RWWY Thm 1.5 n ≥ 34"],
            ["Lean 4 Archive", "formal-conjectures-proofs v1.8.0 (sorry-free)"]
          ],
          links: [
            { label: "aiXiv:2612.03871", url: "https://aixiv.online/abs/2612.03871" },
            { label: "Figshare v1.8.0", url: "https://doi.org/10.6084/m9.figshare.35306311" },
            { label: "Problem #1011", url: "https://erdosproblemaday.com/problem/1011" }
          ]
        },
        {
          idx: "03",
          title: "Erdős #301",
          sub: "Unit-fraction sum-free upper bound",
          metric: "f(N) ≤ (192041/244608)N",
          status: "ok",
          statusLabel: "Verified live · erdosproblemaday.com",
          summary: "Improved asymptotic upper bound on the maximum size of a subset of {1, …, N} containing no solution to 1/a = 1/b₁ + … + 1/bₖ, independently verified live on Erdős Problem a Day.",
          facts: [
            ["Bound", "f(N) ≤ (192041/244608 + o(1))N"],
            ["Verification", "Live · submission bt5932"],
            ["Archive", "formal-conjectures-proofs v1.8.0"]
          ],
          links: [
            { label: "Live Verification", url: "https://erdosproblemaday.com/submission/bt5932" },
            { label: "Zenodo v1.8.0", url: "https://zenodo.org/records/25102078" }
          ]
        },
        {
          idx: "04",
          title: "Ramsey & Van der Waerden",
          sub: "15 strict records + 2 recurrence certificates",
          metric: "PR #478 MERGED · W(5,10)",
          status: "ok",
          statusLabel: "leaps-in-bounds PR #478 MERGED (Dec 12, 2026)",
          summary: "Seven Wave 1 Van der Waerden certificates merged in leaps-in-bounds PR #478 (W(3,9), W(4,8), W(5,8), W(3,11), W(6,8), W(4,10), W(5,9)), alongside W(4,11), W(5,10) ≥ 13,086,046,371 (+1 over BCT/Kim/Xu–Monroe closure), explicit W(6,10) recurrence certificate, and prior R(7,15), W(3,8) records.",
          facts: [
            ["PR #478 Merged", "7 VdW bounds live on leaps-in-bounds (Dec 12, 2026)"],
            ["W(5, 10)", "≥ 13,086,046,371 (+1 over BCT/Kim/Xu–Monroe closure)"],
            ["Recurrence Certs", "Explicit W(4,10) ≥ 1,189,640,580 & W(6,10) ≥ 132,050,104,270"],
            ["Prior Records", "W(3,8) ≥ 494,286 · W(3,7) ≥ 70,361 · R(7,15) ≥ 589"]
          ],
          links: [
            { label: "PR #478 (Merged)", url: "https://github.com/daniel-munro/leaps-in-bounds/pull/478" },
            { label: "aiXiv:2612.03872", url: "https://aixiv.online/abs/2612.03872" },
            { label: "Zenodo v1.8.0", url: "https://zenodo.org/records/25102078" }
          ]
        },
        {
          idx: "05",
          title: "Sorting Networks",
          sub: "27 low-average-swap networks accepted on SorterHunter",
          metric: "27 Accepted · SorterHunter",
          status: "ok",
          statusLabel: "ACCEPTED · Published by Bert Dobbelaere (Dec 12, 2026)",
          summary: "Bert Dobbelaere independently verified and published all 27 improved low-average-swap sorting networks across N = 13..61 (14 Wave 1 networks in PR #26 + 13 in Issue #25) on the official SorterHunter page, certified via exact ternary {0,1,2} cluster-merging DP and CaDiCaL Tseitin UNSAT proofs.",
          facts: [
            ["Official Status", "All 27/27 independently verified & published on SorterHunter"],
            ["Wave 1 (PR #26)", "14 networks (N = 17..51; N=31 Δ=−0.95374462)"],
            ["Prior (Issue #25)", "13 networks (N = 13..61)"],
            ["Exact Verifier", "Ternary {0,1,2} DP + CaDiCaL UNSAT sorting proof"]
          ],
          links: [
            { label: "SorterHunter PR #26", url: "https://github.com/bertdobbelaere/SorterHunter/pull/26" },
            { label: "Issue #25", url: "https://github.com/bertdobbelaere/SorterHunter/issues/25" },
            { label: "aiXiv:2612.03872", url: "https://aixiv.online/abs/2612.03872" }
          ]
        },
        {
          idx: "06",
          title: "Erdős #7 & #796 (OEIS)",
          sub: "Four-prime covering deficits & A401834",
          metric: "u(3qrs) · +151 OEIS terms",
          status: "ok",
          statusLabel: "Listed · aiXiv:2612.03873 (v4)",
          summary: "Proved the exact infinite covering-deficit formula u(3qrs) = Bell(3qrs) + (q − 1) for all distinct primes 5 ≤ q < r < s (checked on all 35 triples ≤ 23) with 141 new A399152 terms, plus 10 exact SCIP/CaDiCaL terms g₃(66..75) for Erdős #796 (A401834).",
          facts: [
            ["Erdős #7 (A399152)", "u(3qrs) = Bell(3qrs) + (q−1) + 141 terms (n=65..205)"],
            ["Erdős #796 (A401834)", "10 consecutive exact terms g₃(66..75) = 50..57"],
            ["Live OEIS & WOW-II", "A212334, A189202, A086766 live + WOW-II #241/#290/#432b"]
          ],
          links: [
            { label: "aiXiv:2612.03873", url: "https://aixiv.online/abs/2612.03873" },
            { label: "OEIS Entries", url: "https://oeis.org/search?q=Shlok+Bendkule" }
          ]
        },
        {
          idx: "07",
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
            { label: "aiXiv:2612.02722", url: "https://aixiv.online/abs/2612.02722" }
          ]
        },
        {
          idx: "08",
          title: "Codes, Coverings & Geometry",
          sub: "F₄/F₅ codes, (v,11,3) coverings, Packomania",
          metric: "9 codes · 7 cov · 12 pack",
          status: "ok",
          statusLabel: "Listed · aiXiv:2612.03872 & Friedman Live",
          summary: "6 new F₄ linear codes ([206..211,10,137..140]₄) + 3 F₅ codes, 6 new (v,11,3) covering designs + C(45,14,3) ≤ 58, 8 new 82-digit Packomania packings + 4 prior records, and Q(√2) Cubes in Cubes live on Erich Friedman's table.",
          facts: [
            ["CodeTables.de", "6 F₄ codes [206..211,10,137..140]₄ + 3 F₅ codes"],
            ["Covering Designs", "C(38/47/48/49/51/52,11,3) + C(45,14,3) ≤ 58"],
            ["Packomania", "8 new 82-digit crc_400/600/700/800 + hsp6 N=151"],
            ["Cubes in Cubes", "Live-credited on Erich Friedman's table (n = 35–820)"]
          ],
          links: [
            { label: "aiXiv:2612.03872", url: "https://aixiv.online/abs/2612.03872" },
            { label: "Erich Friedman Live", url: "https://erich-friedman.github.io/packing/cubincub/" }
          ]
        }
      ];

      const SYSTEMS = [
        {
          idx: "S·01",
          title: "Vexil",
          ver: "v2.0.0",
          sub: "AI-native systems language with all 13/13 zero-dependency Rust crates live on crates.io, interval prover certs, C11 ASan+UBSan & WASI Preview 1 parity, RFC 8259 MCP server, and 5 dogfood apps.",
          foot: "13/13 Crates Live · 170/170 Tests",
          status: "ok",
          statusLabel: "ALL 13/13 Crates LIVE on crates.io · Zenodo & Figshare",
          summary: "Engineered from scratch for deterministic AI synthesis, effect-checked concurrency, and machine-verifiable codegen—fully published across crates.io (cargo install vexil_cli), Zenodo, and Figshare with 25,000-input fuzzing (0 panics) and zero sanitizer leaks.",
          facts: [
            ["Crates.io", "All 13/13 workspace crates live (cargo install vexil_cli)"],
            ["Tests & Parity", "170/170 tests (0 warnings) · C11 ASan+UBSan & WASI Preview 1 parity"],
            ["Fuzz & Certs", "25,000 fuzz inputs (0 panics) · interval prover certs (vexil.proof_cert.v1)"],
            ["Permanent DOIs", "Zenodo 10.5281/zenodo.25121139 · Figshare 10.6084/m9.figshare.35306329"]
          ],
          code: `$ cargo install vexil_cli\n$ vexil check --oracle examples/selfhost.vxl\nOK  v2.0.0 live · 170/170 tests · 0 external deps · 25k fuzz 0 panics · C11+WASI`,
          links: [
            { label: "Crates.io", url: "https://crates.io/crates/vexil_cli" },
            { label: "Language Showcase", url: "https://l4rp7.github.io/vexil/" },
            { label: "Release v2.0.0", url: "https://github.com/l4rp7/vexil/releases/tag/v2.0.0" },
            { label: "Figshare Paper", url: "https://doi.org/10.6084/m9.figshare.35306329" }
          ]
        },
        {
          idx: "S·02",
          title: "libliving",
          ver: "v1.1.1",
          sub: "Universal read-write Living-GGUF AI model weights standard in C11/Python (LIVE on PyPI) with atomic LoRA/delta WAL, BF16/INT8/FP32, DAG branches, and PEFT + llama.cpp bridges.",
          foot: "LIVE on PyPI · 140/140 ASan+UBSan",
          status: "ok",
          statusLabel: "LIVE on PyPI & GitHub · Bundled manylinux native .so",
          summary: "Crash-safe, read-write AI model weight format extending GGUF with atomic write-ahead delta logs, DAG branching, anti-collapse guards, fused SIMD GEMV kernels, and seamless PEFT & llama.cpp LoRA bridges.",
          facts: [
            ["Distribution", "pip install libliving (v1.1.1 bundled manylinux native .so + sdist)"],
            ["Verification", "140/140 ASan+UBSan PASS · 28 golden conformance vectors"],
            ["Features", "BF16/INT8/FP32 encodings · DAG branches · compact WAL · fused SIMD GEMV"],
            ["Bridges", "Native Hugging Face PEFT & llama.cpp LoRA bidirectional converters"]
          ],
          code: `$ pip install libliving\nPASS  v1.1.1 live on PyPI · 140/140 ASan+UBSan · 28 golden vectors`,
          links: [
            { label: "PyPI Package", url: "https://pypi.org/project/libliving/" },
            { label: "Repository", url: "https://github.com/l4rp7/libliving" }
          ]
        },
        {
          idx: "S·03",
          title: "muse-glimmer-wsp",
          ver: "v1.2.0",
          sub: "Zero-training Weight-Space Programming Phases 1–7 on Meta Muse-Glimmer-1.5-30B with Perm-G256-WSP, PQ-BA-WSC quantization, and 599 KB behavioral deltas.",
          foot: "52/52 WSP · +11.11 pp avg@3",
          status: "ok",
          statusLabel: "Listed in Boom5426/Awesome-Weight-Space-Programming (#30)",
          summary: "Reproducible zero-training Weight-Space Programming suite on Muse-Glimmer-1.5-30B with SHA-256 Kaggle TPU v5e-8 receipts, achieving +5.910% mean / +15.221% max INT4 MSE improvement and +11.11 pp 3-seed behavioral gain with 0/252 echo traps.",
          facts: [
            ["WSP & Quant", "52/52 Perm-G256-WSP + PQ-BA-WSC (+5.910% mean / +15.221% max INT4 MSE)"],
            ["Behavioral Delta", "599 KB delta · +11.11 pp 3-seed avg@3 · 0/252 echo traps"],
            ["Mechanisms", "SELFWRITE · Decoding-Reach · 256-aligned structural carving"],
            ["Recognition", "Listed in Boom5426/Awesome-Weight-Space-Programming"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/muse-glimmer-wsp" }
          ]
        },
        {
          idx: "S·04",
          title: "crlem-v2",
          ver: "v0.4.0",
          sub: "Training-free dual-channel Exact 6-Probe E₈ Gosset Lattice + Sparse episodic memory hitting 85.9% R@8 / 56.6% EM at 10M tokens in 1.220 GiB VRAM on a single Tesla T4.",
          foot: "85.9% R@8 @ 10M · 1.22 GiB",
          status: "ok",
          statusLabel: "Zenodo & Figshare Preprint · HF & Kaggle Datasets Live",
          summary: "Training-free dual-channel Exact 6P-E₈ Gosset Lattice + Sparse episodic memory verified on FineWeb-Edu at 10M tokens in 1.220 GiB VRAM on a single consumer Tesla T4 GPU.",
          facts: [
            ["10M-Token T4", "85.9% R@8 / 56.6% EM in 1.220 GiB VRAM (receipt e41e98ae)"],
            ["Architecture", "Dual-channel Exact 6-Probe E₈ Gosset Lattice + CSR Sparse"],
            ["Permanent DOIs", "Zenodo 10.5281/zenodo.25227643 · Figshare 10.6084/m9.figshare.35324677"],
            ["Open Data", "Hugging Face L4rp7/crlem-v2-t4-benchmark & Kaggle mirror"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/crlem-v2" },
            { label: "Figshare Preprint", url: "https://figshare.com/articles/preprint/CRLEM-v2_Training-Free_Dual-Channel_E8_Lattice_Episodic_Memory_for_10M-Token_Context_in_Under_2_GiB_VRAM/35324677" },
            { label: "Zenodo DOI", url: "https://zenodo.org/records/25227643" },
            { label: "HF Dataset", url: "https://huggingface.co/datasets/L4rp7/crlem-v2-t4-benchmark" }
          ]
        },
        {
          idx: "S·05",
          title: "clo-memory",
          ver: "v0.3.0",
          sub: "Causal Latent Octree (.clo) portable binary memory + training-free prefill-labeled sparse-KV sidecar achieving 745,056× compression at 50M tokens (1.311 MB) and 100.0% 3-step accuracy.",
          foot: "745,056× @ 50M · 1.311 MB",
          status: "ok",
          statusLabel: "Zenodo & Figshare Report · HF & Kaggle Datasets Live",
          summary: "Universal zero-init residual cross-attention Transformer sidecar and .clo binary octree memory format delivering 745,056× compression vs FP16 KV cache at 50M tokens with 100.0% exact 3-step recall and zero base-model drift.",
          facts: [
            ["50M Compression", "1.311 MB .clo file at 50M tokens (745,056× vs FP16 KV)"],
            ["Autoregressive", "100.0% exact 3-step accuracy · 0.0 Step-0 diff · 0.0 base drift"],
            ["Permanent DOIs", "Zenodo 10.5281/zenodo.25244750 · Figshare 10.6084/m9.figshare.35326216"],
            ["Open Data", "Hugging Face L4rp7/clo-memory-benchmarks & Kaggle mirror"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/clo-memory" },
            { label: "Zenodo v0.3.0", url: "https://doi.org/10.5281/zenodo.25244750" },
            { label: "Figshare Report", url: "https://doi.org/10.6084/m9.figshare.35326216" },
            { label: "HF Dataset", url: "https://huggingface.co/datasets/L4rp7/clo-memory-benchmarks" }
          ]
        },
        {
          idx: "S·06",
          title: "hybrid-blend",
          ver: "v1.0.0",
          sub: "Non-Prefix Cache Composition & Query-Guided Sparse Refresh for Hybrid Gated DeltaNet + Attention LLMs (Qwen3.5), archived across all 5 research platforms.",
          foot: "5-Platform Live · Zenodo & Figshare",
          status: "ok",
          statusLabel: "Published on GitHub, Zenodo, Figshare, Hugging Face & SWH",
          summary: "Non-prefix cache composition and query-guided sparse refresh architecture for hybrid linear-recurrent (Gated DeltaNet) and attention LLMs, published with full reproducibility across GitHub, Zenodo, Figshare, Hugging Face, and Software Heritage.",
          facts: [
            ["Architecture", "Non-Prefix Cache Composition + Query-Guided Sparse Refresh (Qwen3.5)"],
            ["Permanent DOIs", "Zenodo 10.5281/zenodo.25432029 · Figshare 10.6084/m9.figshare.35443105.v1"],
            ["Hugging Face", "L4rp7/hybrid-blend + Software Heritage snapshot"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/hybrid-blend" },
            { label: "Zenodo DOI", url: "https://doi.org/10.5281/zenodo.25432029" },
            { label: "Figshare DOI", url: "https://doi.org/10.6084/m9.figshare.35443105.v1" },
            { label: "Hugging Face", url: "https://huggingface.co/L4rp7/hybrid-blend" }
          ]
        },
        {
          idx: "S·07",
          title: "gui-owl-local",
          ver: "v0.2.0-trained",
          sub: "Local desktop computer-use agent forked from DeskDive v0.5.2 with GUI-Owl-1.5-4B Rank-128 Bilinear Pointer Head (86.56% ScreenSpot-v2), 2-stage ZoomClick, PQ-BA-WSC GGUF, and libliving manifest.",
          foot: "86.56% ScreenSpot-v2 · 3.19 GB GGUF",
          status: "ok",
          statusLabel: "Release v0.2.0-trained · Live HF PQ-BA-WSC GGUF",
          summary: "Fast local desktop computer-use runtime combining a Rank-128 Bilinear Pointer Head, 2-stage ZoomClick (86.56% full ScreenSpot-v2 / 93.0% desktop subset), PQ-BA-WSC quantization, libliving v1.1.1 atomic manifest, Win32 VirtualDesk/UIPI, and CoAct-1 CaMeL AppContainer sandboxing.",
          facts: [
            ["ScreenSpot-v2", "86.56% full benchmark (2-Stage ZoomClick) · 93.0% desktop subset"],
            ["GGUF Release", "3.19 GB SHA-256 verified PQ-BA-WSC Q4_K_M + mmproj Q8_0 on HF"],
            ["Security & Runtime", "libliving v1.1.1 manifest · Win32 VirtualDesk/UIPI · CoAct-1 sandbox"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/gui-owl-local" },
            { label: "HF GGUF Model", url: "https://huggingface.co/L4rp7/gui-owl-1.5-4b-local-gguf" }
          ]
        },
        {
          idx: "S·08",
          title: "continual-wsp-lora",
          ver: "v1.0.0",
          sub: "Continual Multi-LoRA Bank + Post-Hoc Closed-Form WSP (ALTER-R) + Atomic 1-Step Preemptible GPU Training + RoVeRSI Rolling Gate.",
          foot: "ALTER-R · RoVeRSI Gate",
          status: "ok",
          statusLabel: "Release v1.0.0 Live on GitHub",
          summary: "Continual learning architecture pairing a Multi-LoRA bank with post-hoc closed-form Weight-Space Programming (ALTER-R), crash-safe atomic 1-step preemptible GPU checkpoints, and a RoVeRSI rolling verification gate.",
          facts: [
            ["Core Stack", "Multi-LoRA Bank + Post-Hoc Closed-Form WSP (ALTER-R)"],
            ["Resilience", "Atomic 1-step preemptible GPU training + RoVeRSI rolling gate"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/continual-wsp-lora" }
          ]
        },
        {
          idx: "S·09",
          title: "athanor",
          ver: "v1.0.0",
          sub: "Zero-config, single-instance Continual Recursive Self-Improvement (RSI) runtime and GGUF v3 LoRA framework for local consumer-GPU models with zero external teacher LLM.",
          foot: "Local Consumer-GPU RSI · GGUF v3",
          status: "ok",
          statusLabel: "Live on GitHub · Zero External Teacher",
          summary: "Self-contained continual recursive self-improvement runtime engineered for single consumer GPUs, exporting verified GGUF v3 LoRA updates without external API or teacher-model dependencies.",
          facts: [
            ["Design", "Zero-config single-instance Continual RSI runtime"],
            ["Deployment", "Pure-local consumer GPU + GGUF v3 LoRA export (zero teacher LLM)"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/athanor" }
          ]
        },
        {
          idx: "S·10",
          title: "ns-rsi",
          ver: "v0.7.1",
          sub: "Null-Space Recursive Self-Improvement for dense & sparse MoE LLMs with Frequent-Directions null-space projection, SLR-Merge, R3-LoRA, <5 ms shadow hot-swap, and GGUF v3 export.",
          foot: "96 Tests · Live on rsi.watch",
          status: "ok",
          statusLabel: "v0.7.1 · Figshare DOI 10.6084/m9.figshare.35308015 · Zenodo",
          summary: "Unified zero-human-label continual weight-rewriting framework combining post-AdamW Frequent-Directions null-space projection, SLR-Merge, R3-LoRA, Gen-0 Forward-KL trust regions, unfrozen sparse MoE QLoRA, and atomic GGUF v3 LoRA export (96 tests passing, indexed on rsi.watch).",
          facts: [
            ["5-Seed Ablation", "100.00% retention (ΔNLL +0.0001) · 4.1M× leakage cut · 82.05–85.75% skill (p ≤ 0.0011)"],
            ["v0.7.1 Suite", "SLR-Merge · R3-LoRA · pure-Python GGUF v3 export · 96 tests passing"],
            ["Local Runtime", "<5 ms shadow hot-swap · SHA-256 immutable kernel · indexed on rsi.watch"],
            ["Permanent DOIs", "Figshare 10.6084/m9.figshare.35308015 · Zenodo 10.5281/zenodo.25083205"]
          ],
          code: `$ ns-rsi-serve --model qwen2.5-1.5b --gguf-out ./live.gguf\nPASS  v0.7.1 · 96 tests · 100.00% retention · 9.58e-14 max orth residual`,
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/ns-rsi" },
            { label: "Figshare Preprint", url: "https://doi.org/10.6084/m9.figshare.35308015" },
            { label: "Zenodo DOI", url: "https://doi.org/10.5281/zenodo.25083205" },
            { label: "RSI Watch", url: "https://rsi.watch/" }
          ]
        },
        {
          idx: "S·11",
          title: "pq-lattice-rs",
          ver: "v0.2.0",
          sub: "Zero-dependency AVX2 Rust crate live on crates.io implementing NIST FIPS 202/203/204 post-quantum cryptography (ML-KEM-768, ML-DSA-65, Falcon-512), verified on 195/195 official NIST ACVP KATs.",
          foot: "LIVE on crates.io · 195/195 ACVP",
          status: "ok",
          statusLabel: "LIVE on crates.io · 195/195 NIST ACVP KATs",
          summary: "Hand-tuned AVX2 post-quantum KEM and signature kernels written in pure Rust with zero third-party dependencies, passing all 80 ML-KEM-768 and 115 ML-DSA-65 official NIST ACVP-Server vectors bit-for-bit offline.",
          facts: [
            ["Algorithms", "FIPS 202 SHA3/SHAKE · ML-KEM-768 · ML-DSA-65 · Falcon-512"],
            ["NIST ACVP KATs", "195/195 official vectors PASS bit-for-bit offline"],
            ["AVX2 Throughput", "ML-KEM KeyGen 27.6k/s · ML-DSA Verify 67.7k/s · Falcon 94.5k/s"],
            ["Published", "crates.io v0.2.0 · Zenodo 25083212 · Figshare 35306332"]
          ],
          code: `$ cargo add pq-lattice-rs@0.2.0\nPASS  80/80 ML-KEM-768 + 115/115 ML-DSA-65 NIST ACVP KATs\nAVX2  Falcon-512 verify 94,486 sigs/s · 0 third-party deps`,
          links: [
            { label: "Crates.io", url: "https://crates.io/crates/pq-lattice-rs" },
            { label: "Repository", url: "https://github.com/l4rp7/pq-lattice-rs" },
            { label: "Figshare Paper", url: "https://doi.org/10.6084/m9.figshare.35306332" }
          ]
        },
        {
          idx: "S·12",
          title: "eidolyn",
          ver: "v0.2.0",
          sub: "Commercial-safe local Rust game NPC AI sidecar with all 5/5 crates live on crates.io, ~1.9 GB VRAM footprint, spatial 5W episodic memory, Kokoro-82M CPU TTS, and Unity/UE5/Godot bindings.",
          foot: "5/5 Crates Live · 2.97 µs Tick",
          status: "ok",
          statusLabel: "ALL 5/5 Crates LIVE on crates.io · Figshare DOI",
          summary: "Local Rust sidecar engine for interactive game NPCs combining 5W spatial episodic memory, Kokoro-82M CPU TTS, and offline inference—all 5 workspace crates published live on crates.io.",
          facts: [
            ["Crates.io", "sidecar-proto, sidecar-world, sidecar-voice, sidecar-memory, sidecar-daemon"],
            ["Benchmarks", "64-NPC tick 2.97 µs · 5W RRF retrieval 39.2 µs (50 eps) · ~1.9 GB VRAM"],
            ["Verification", "15/15 workspace tests PASS · Ironhaven self-test PASS"],
            ["Published", "Zenodo 10.5281/zenodo.25083226 · Figshare 10.6084/m9.figshare.35306332"]
          ],
          code: `$ cargo install sidecar-daemon\nLIVE  5/5 workspace crates v0.2.0 on crates.io\nBENCH 64-NPC spatial tick 2.97 µs · 1.92M ops/s KV prefix`,
          links: [
            { label: "Crates.io", url: "https://crates.io/crates/sidecar-daemon" },
            { label: "Repository", url: "https://github.com/l4rp7/eidolyn" },
            { label: "Figshare Paper", url: "https://doi.org/10.6084/m9.figshare.35306332" }
          ]
        },
        {
          idx: "S·13",
          title: "lqg-ks-cosmogenesis",
          ver: "v1.0.0",
          sub: "Exact DOP853 Loop Quantum Gravity Kantowski-Sachs + Starobinsky inflation bounce simulator, 37-mode Mukhanov–Sasaki Planck 2018 solver, and zero-backend interactive browser observatory.",
          foot: "Live Observatory · 37 MS Modes",
          status: "ok",
          statusLabel: "Live Browser Observatory · Zenodo & Figshare Preprint",
          summary: "Exact DOP853 Hamiltonian solver comparing μ̄ vs constant-δ polymerization across 49 phase-space runs with a 37-mode Mukhanov–Sasaki perturbation spectrum matching Planck 2018 + BK18.",
          facts: [
            ["Accuracy", "N_inf = 72.94 · |C_H|/H_φ ≤ 5.68e-14 · 37 Mukhanov–Sasaki modes"],
            ["Observatory", "Zero-backend interactive browser app at l4rp7.github.io/lqg-ks-cosmogenesis/"],
            ["Permanent DOIs", "Zenodo 10.5281/zenodo.25229543 · Figshare 10.6084/m9.figshare.35325388"]
          ],
          links: [
            { label: "Live Observatory", url: "https://l4rp7.github.io/lqg-ks-cosmogenesis/" },
            { label: "Repository", url: "https://github.com/l4rp7/lqg-ks-cosmogenesis" },
            { label: "Figshare Preprint", url: "https://figshare.com/articles/preprint/Prescription-Dependent_Isotropization_and_Late-Time_Breakdown_in_Inflaton-Coupled_Loop_Quantum_Kantowski-Sachs_Cosmogenesis/35325388" },
            { label: "Zenodo DOI", url: "https://zenodo.org/records/25229543" }
          ]
        },
        {
          idx: "S·14",
          title: "epistemic-evo-mesh",
          ver: "v0.1.0",
          sub: "Disagreement-aware evolutionary discovery loop with K=5 Randomized Prior Networks, cosine-annealed exploration, OpenEvolve/ShinkaEvolve hook, and Federated Scientific Delta Mesh MCP server.",
          foot: "+25.7% Relative · MCP + OpenEvolve",
          status: "ok",
          statusLabel: "Release v0.1.0 Live on GitHub · 6/6 Unit Tests",
          summary: "Evolutionary discovery framework combining a K=5 Randomized Prior Network oracle committee, MAP-Elites archive, live arXiv/bioRxiv/OpenAlex CDC Delta Mesh MCP server, and biophysical peptide benchmark (+25.7% relative gain over naive single-oracle).",
          facts: [
            ["Benchmark", "0.4377 ± 0.3586 vs 0.3482 ± 0.3054 naive single-oracle (+25.7% relative, 5 seeds)"],
            ["Components", "EpistemicOracleCommittee · MAPElitesArchive · epistemic-mcp JSON-RPC 2.0"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/epistemic-evo-mesh" }
          ]
        },
        {
          idx: "S·15",
          title: "chimera-forge",
          ver: "v1.0.0",
          sub: "Autonomous Paper-to-Model Weight-Space Compiler & Tournament Engine for Kaggle TPU v5e-8 combining Della/SLERP/TIES/DARE, Woodbury alignment, JEPA LoRA polish, and zero-gradient WSP/MSP boosting.",
          foot: "TPU v5e-8 · Weight-Space Compiler",
          status: "ok",
          statusLabel: "Live on GitHub · Kaggle TPU v5e-8 Pipeline",
          summary: "End-to-end automated model-merging and weight-space compilation engine on Kaggle TPU v5e-8 pairing multi-recipe merging with Woodbury alignment, JEPA-assisted polish, and zero-gradient parameter editing.",
          facts: [
            ["Merging", "Della / SLERP / TIES / DARE + Woodbury alignment tournament"],
            ["Post-Merge", "JEPA LoRA polish + zero-gradient WSP/MSP parameter boosting"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/chimera-forge" }
          ]
        },
        {
          idx: "S·16",
          title: "pfrt_apex_3b",
          ver: "v2.5",
          sub: "1.485-bit BITCOS looped ternary transformer (1.17 GB) with DTR-1%, xHC-Flash, InfiLoop, 43.5B–103B .tfat-v2 Fact Atlas, and pure-Rust AVX2 inference runtime with OpenAI-compatible --serve.",
          foot: "1.485-Bit BITCOS · Rust AVX2",
          status: "ok",
          statusLabel: "v2.5 Live on GitHub · Pure-Rust AVX2 Engine",
          summary: "Compact 1.17 GB looped ternary transformer architecture coupled with a pure-Rust AVX2 inference engine and OpenAI-compatible local serving mode.",
          facts: [
            ["Architecture", "1.485-bit BITCOS looped ternary transformer (1.17 GB) + .tfat-v2 Fact Atlas"],
            ["Runtime", "Pure-Rust AVX2 inference engine with OpenAI-compatible --serve"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/pfrt_apex_3b" }
          ]
        },
        {
          idx: "S·17",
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
          idx: "S·18",
          title: "cognitive-debiasing",
          ver: "SKILL.md",
          sub: "Zero-bloat (~180-token) cognitive psychology skill for LLMs that silently neutralizes sycophancy, anchoring, sunk-cost loops, and framing bias without output bloat.",
          foot: "~180 Tokens · Zero-Bloat Skill",
          status: "ok",
          statusLabel: "Live on GitHub · Open Skill",
          summary: "Lightweight prompt/skill protocol grounded in cognitive debiasing research to prevent LLM sycophancy, anchoring, sunk-cost debugging loops, and overconfidence.",
          facts: [
            ["Footprint", "~180 tokens · silent execution without psychology jargon"],
            ["Targets", "Sycophancy · anchoring · sunk-cost loop fixation · framing bias"]
          ],
          links: [
            { label: "Repository", url: "https://github.com/l4rp7/cognitive-debiasing" }
          ]
        }
      ];

      const ARCHIVES = [
        { idx: "A·01", title: "Erdős #169, #153 & #1011 Preprint", sub: "Sharpened analytic & structural bounds (Listed v2)", meta: "aiXiv:2612.03871", url: "https://aixiv.online/abs/2612.03871" },
        { idx: "A·02", title: "42 Extremal Records + 2 Recurrence Certs", sub: "VdW, Sorting Networks, F₄ codes, coverings, Packomania (Listed v2)", meta: "aiXiv:2612.03872", url: "https://aixiv.online/abs/2612.03872" },
        { idx: "A·03", title: "Erdős #7, #796 & Lean 4 Preprint", sub: "Four-prime odd moduli, A401834, 6 Lean 4 modules (Listed v4)", meta: "aiXiv:2612.03873", url: "https://aixiv.online/abs/2612.03873" },
        { idx: "A·04", title: "VeriBound Preprint", sub: "Autonomous discovery via exact verification gates (Listed v5)", meta: "aiXiv:2612.02722", url: "https://aixiv.online/abs/2612.02722" },
        { idx: "A·05", title: "Hybrid-Blend v1.0.0 Preprint & Archive", sub: "Non-Prefix Cache Composition for Hybrid DeltaNet+Attention LLMs (Zenodo 25432029 · HF)", meta: "10.6084/m9.figshare.35443105.v1", url: "https://doi.org/10.6084/m9.figshare.35443105.v1" },
        { idx: "A·06", title: "CRLEM-v2 v0.4.0 Preprint", sub: "Exact 6P-E₈ Lattice + Sparse 10M-token memory in 1.220 GiB VRAM (Zenodo 25227643)", meta: "10.6084/m9.figshare.35324677", url: "https://figshare.com/articles/preprint/CRLEM-v2_Training-Free_Dual-Channel_E8_Lattice_Episodic_Memory_for_10M-Token_Context_in_Under_2_GiB_VRAM/35324677" },
        { idx: "A·07", title: "CLO-Memory v0.3.0 Report & Archive", sub: "Causal Latent Octree (.clo) 745,056× compression @ 50M tokens (Figshare 35326216)", meta: "10.5281/zenodo.25244750", url: "https://doi.org/10.5281/zenodo.25244750" },
        { idx: "A·08", title: "LQG Kantowski-Sachs Cosmogenesis v1.0.0", sub: "DOP853 bounce & 37-mode Mukhanov–Sasaki preprint (Zenodo 25229543)", meta: "10.6084/m9.figshare.35325388", url: "https://figshare.com/articles/preprint/Prescription-Dependent_Isotropization_and_Late-Time_Breakdown_in_Inflaton-Coupled_Loop_Quantum_Kantowski-Sachs_Cosmogenesis/35325388" },
        { idx: "A·09", title: "Vexil Systems Paper (v1.0.0 → v2.0.0)", sub: "Zero-dependency Rust compiler paper PDF + LaTeX bundle (13/13 crates.io · Zenodo 25121139)", meta: "10.6084/m9.figshare.35306329", url: "https://doi.org/10.6084/m9.figshare.35306329" },
        { idx: "A·10", title: "PQ-Lattice-RS & Eidolyn v0.2.0 Paper", sub: "NIST ACVP & spatial-memory benchmark paper on Figshare (6/6 crates.io)", meta: "10.6084/m9.figshare.35306332", url: "https://doi.org/10.6084/m9.figshare.35306332" },
        { idx: "A·11", title: "NS-RSI Standalone Preprint (v0.5.2 → v0.7.1)", sub: "Null-Space Recursive Self-Improvement for dense & sparse MoE LLMs (Zenodo 25083205)", meta: "10.6084/m9.figshare.35308015", url: "https://doi.org/10.6084/m9.figshare.35308015" },
        { idx: "A·12", title: "formal-conjectures-proofs Archive", sub: "Permanent Zenodo release archive (v1.8.0–v1.14.0 · Figshare 35306311)", meta: "10.5281/zenodo.25102078", url: "https://zenodo.org/records/25102078" },
        { idx: "A·13", title: "Van der Waerden W(3,8) & W(3,7)", sub: "Lower-bound construction preprint", meta: "10.5281/zenodo.25018754", url: "https://doi.org/10.5281/zenodo.25018754" },
        { idx: "A·14", title: "Cubes in Cubes Q(√2) Packings", sub: "Quadratic-field cube packing preprint", meta: "10.5281/zenodo.25019136", url: "https://doi.org/10.5281/zenodo.25019136" },
        { idx: "A·15", title: "frontier-math-harness", sub: "Autonomous proof & verification harness", meta: "v1.0.1", url: "https://github.com/l4rp7/frontier-math-harness" }
      ];

      const ARCHIVE_BASE = "https://github.com/l4rp7/formal-conjectures-proofs/blob/main/";
      const PR_BASE = "https://github.com/google-deepmind/formal-conjectures/pull/";
      const DEFAULT_VISIBLE = 6;

      const PULL_REQUESTS = [
        { pr: 8692, status: "merged", category: "arxiv-wiki", corpus: "arXiv 2607.27197", declaration: "maxwell_conjecture.variants.two_charges", summary: "Maxwell's electrostatic equilibrium conjecture for two point charges (merged Dec 1, 2026).", archivePath: "proofs/arxiv/2607.27197_MaxwellConjecture.lean" },
        { pr: 8598, status: "merged", category: "oeis", corpus: "OEIS A189409", declaration: "conjecture_1 (disproof)", summary: "Disproof of primorial-square-plus-one conjecture via explicit counterexample n = 9 (merged).", archivePath: "proofs/oeis/A189409.lean" },
        { pr: 10233, status: "archived", category: "erdos", corpus: "Erdős #1011", declaration: "four_lower, four_lower_11", summary: "Grötzsch blow-up lower bounds for triangle-free 4-chromatic graphs (archived in v1.8.0).", archivePath: "lean4-wave3/pr1-erdos1011-fourlower/PR1_Erdos1011_FourLower.lean" },
        { pr: 10234, status: "archived", category: "oeis", corpus: "OEIS A215926", declaration: "even, two_pow, odd_prime, bertrand", summary: "Four structural and Bertrand-postulate variants for OEIS A215926 (archived in v1.8.0).", archivePath: "lean4-wave3/pr2-oeis-215926-variants/PR2_OEIS_215926_Variants.lean" },
        { pr: 10235, status: "archived", category: "oeis", corpus: "OEIS A102847", declaration: "mono, periodic_families, mod30", summary: "Monotonicity, periodic prime-divisor families, and mod-30 filter for OEIS A102847 (archived in v1.8.0).", archivePath: "lean4-wave3/pr3-oeis-102847-modularobstructions/PR3_OEIS_102847_ModularObstructions.lean" },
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

      let lastDrawerFocus = null, lastMenuFocus = null, lastContactFocus = null, lastCmdkFocus = null;
      function syncScrollLock() {
        document.body.style.overflow = document.querySelector(".drawer.is-open, .nav-overlay.is-open, .modal-backdrop.is-open") ? "hidden" : "";
      }

      function openDrawer(item, group) {
        lastDrawerFocus = document.activeElement;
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
        syncScrollLock();
        drawerClose.focus();
      }

      function closeDrawer() {
        const wasOpen = drawer.classList.contains("is-open");
        drawerBackdrop.classList.remove("is-open");
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
        syncScrollLock();
        if (wasOpen && lastDrawerFocus && lastDrawerFocus.focus) {
          lastDrawerFocus.focus({ preventScroll: true });
          lastDrawerFocus = null;
        }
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
            const statusText = it.status === "merged" ? "Merged" : it.status === "archived" ? "Archived" : it.status === "open" ? "Open" : "Approved";
            const dotCls = it.status === "merged" || it.status === "archived" ? "ok" : "pending";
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
        const wasOpen = navOverlay.classList.contains("is-open");
        if (open && !wasOpen) lastMenuFocus = document.activeElement;
        navOverlay.classList.toggle("is-open", open);
        navOverlay.setAttribute("aria-hidden", open ? "false" : "true");
        syncScrollLock();
        if (!open && wasOpen && lastMenuFocus && lastMenuFocus.focus) {
          lastMenuFocus.focus({ preventScroll: true });
          lastMenuFocus = null;
        }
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
        const wasOpen = contactModal.classList.contains("is-open");
        if (open && !wasOpen) lastContactFocus = document.activeElement;
        contactModal.classList.toggle("is-open", open);
        contactModal.setAttribute("aria-hidden", open ? "false" : "true");
        syncScrollLock();
        if (!open && wasOpen && lastContactFocus && lastContactFocus.focus) {
          lastContactFocus.focus({ preventScroll: true });
          lastContactFocus = null;
        }
      }

      contactOpen.addEventListener("click", () => setContact(true));
      contactClose.addEventListener("click", () => setContact(false));
      contactModal.addEventListener("click", (e) => { if (e.target === contactModal) setContact(false); });
      copyEmailModal.addEventListener("click", () => copyText("shlokbendkule@gmail.com", "Email copied"));
      copyOrcidModal.addEventListener("click", () => copyText("0009-0004-8376-4387", "ORCID copied"));
      copyBibBtn.addEventListener("click", () => {
        copyText(bibCode.textContent || "", "BibTeX v1.14.0 copied");
        copyBibBtn.textContent = "Copied";
        window.setTimeout(() => { copyBibBtn.textContent = "Copy"; }, 1800);
      });

      /* Command Palette (⌘K / /) */
      const cmdkModal = document.getElementById("cmdk-modal");
      const cmdkInput = document.getElementById("cmdk-input");
      const cmdkList = document.getElementById("cmdk-list");
      const openCmdkBtn = document.getElementById("open-cmdk");

      const CMD_ITEMS = [
        { g: "Actions", l: "Copy BibTeX (v1.14.0)", s: "Zenodo DOI", run: () => copyText(bibCode.textContent || "", "BibTeX copied") },
        { g: "Actions", l: "Copy ORCID", s: "0009-0004-8376-4387", run: () => copyText("0009-0004-8376-4387", "ORCID copied") },
        { g: "Actions", l: "Copy Email", s: "shlokbendkule@gmail.com", run: () => copyText("shlokbendkule@gmail.com", "Email copied") },
        { g: "Actions", l: "Open X (Twitter)", s: "@L4RP7", run: () => window.open("https://x.com/L4RP7", "_blank", "noopener,noreferrer") },
        { g: "Actions", l: "Open Instagram", s: "@L4RP7_", run: () => window.open("https://www.instagram.com/L4RP7_/", "_blank", "noopener,noreferrer") },
        { g: "Web Pages", l: "Vexil Language Showcase", s: "l4rp7.github.io/vexil/", run: () => window.open("https://l4rp7.github.io/vexil/", "_blank", "noopener,noreferrer") },
        { g: "Web Pages", l: "LQG-KS Interactive Observatory", s: "l4rp7.github.io/lqg-ks-cosmogenesis/", run: () => window.open("https://l4rp7.github.io/lqg-ks-cosmogenesis/", "_blank", "noopener,noreferrer") },
        { g: "Packages", l: "libliving v1.1.1 (PyPI)", s: "pip install libliving", run: () => window.open("https://pypi.org/project/libliving/", "_blank", "noopener,noreferrer") },
        { g: "Packages", l: "GUI-Owl-1.5-4B Local GGUF", s: "HF PQ-BA-WSC 3.19 GB", run: () => window.open("https://huggingface.co/L4rp7/gui-owl-1.5-4b-local-gguf", "_blank", "noopener,noreferrer") },
        { g: "Math", l: "WOW-II #343 Lean 4.36", s: "Palomar Standalone Repo", run: () => window.open("https://github.com/l4rp7/wowii-343-total-domination-lean4", "_blank", "noopener,noreferrer") },
        ...MATH_RECORDS.map((m) => ({ g: "Open Mathematics", l: m.title, s: m.metric, kw: m.sub, run: () => openDrawer(m, "Open Mathematics") })),
        ...SYSTEMS.map((s) => ({ g: "Systems", l: s.title, s: s.ver, kw: s.sub, run: () => openDrawer(s, "Systems & Languages") })),
        ...ARCHIVES.map((a) => ({ g: "Archives", l: a.title, s: a.meta, kw: a.sub, run: () => window.open(a.url, "_blank", "noopener,noreferrer") }))
      ];

      let cmdkOpen = false;
      let cmdkSel = 0;
      let cmdkFiltered = CMD_ITEMS.slice();

      function updateCmdkSelection(scroll) {
        const items = cmdkList.querySelectorAll(".cmdk-item");
        items.forEach((b, i) => {
          const sel = i === cmdkSel;
          b.classList.toggle("is-selected", sel);
          b.setAttribute("aria-selected", sel ? "true" : "false");
        });
        cmdkInput.setAttribute("aria-activedescendant", items[cmdkSel] ? items[cmdkSel].id : "");
        if (scroll && items[cmdkSel]) {
          items[cmdkSel].scrollIntoView({ block: "nearest" });
        }
      }

      function renderCmdk() {
        const q = (cmdkInput.value || "").trim().toLowerCase();
        cmdkFiltered = !q
          ? CMD_ITEMS.slice()
          : CMD_ITEMS.filter((it) => `${it.g} ${it.l} ${it.s} ${it.kw || ""}`.toLowerCase().includes(q));
        if (cmdkSel >= cmdkFiltered.length) cmdkSel = 0;
        if (!cmdkFiltered.length) {
          cmdkList.innerHTML = `<div style="padding:18px 10px;color:var(--taupe);font-size:13px;">No matching entries.</div>`;
          cmdkInput.removeAttribute("aria-activedescendant");
          return;
        }
        let html = "";
        let lastG = "";
        cmdkFiltered.forEach((it, idx) => {
          if (it.g !== lastG) {
            lastG = it.g;
            html += `<div class="cmdk-grp">${esc(it.g)}</div>`;
          }
          html += `<button type="button" id="cmdk-opt-${idx}" role="option" aria-selected="${idx === cmdkSel ? "true" : "false"}" class="cmdk-item${idx === cmdkSel ? " is-selected" : ""}" data-idx="${idx}"><span>${esc(it.l)}</span><span class="mono" style="font-size:11px;color:var(--taupe);">${esc(it.s)}</span></button>`;
        });
        cmdkList.innerHTML = html;
        updateCmdkSelection(false);
        Array.from(cmdkList.querySelectorAll(".cmdk-item")).forEach((el) => {
          el.addEventListener("pointerenter", () => {
            cmdkSel = Number(el.dataset.idx);
            updateCmdkSelection(false);
          });
          el.addEventListener("click", () => {
            const pick = cmdkFiltered[Number(el.dataset.idx)];
            closeCmdk();
            if (pick) pick.run();
          });
        });
      }

      function openCmdk() {
        lastCmdkFocus = document.activeElement;
        closeDrawer();
        setMenu(false);
        setContact(false);
        cmdkOpen = true;
        cmdkSel = 0;
        cmdkInput.value = "";
        renderCmdk();
        cmdkModal.classList.add("is-open");
        cmdkModal.setAttribute("aria-hidden", "false");
        syncScrollLock();
        window.setTimeout(() => cmdkInput.focus(), 20);
      }

      function closeCmdk() {
        const wasOpen = cmdkOpen;
        cmdkOpen = false;
        cmdkModal.classList.remove("is-open");
        cmdkModal.setAttribute("aria-hidden", "true");
        syncScrollLock();
        if (wasOpen && lastCmdkFocus && lastCmdkFocus.focus) {
          lastCmdkFocus.focus({ preventScroll: true });
          lastCmdkFocus = null;
        }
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
            updateCmdkSelection(true);
          } else if (e.key === "ArrowUp" && cmdkFiltered.length) {
            e.preventDefault();
            cmdkSel = (cmdkSel - 1 + cmdkFiltered.length) % cmdkFiltered.length;
            updateCmdkSelection(true);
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
      const reduceMotion = Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
          if (!reduceMotion) window.requestAnimationFrame(frame);
        }
        if (reduceMotion) frame(start);
        else window.requestAnimationFrame(frame);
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
              if (!reduceMotion) {
                m.x = (m.x + m.vx + 1) % 1;
                m.y = (m.y + m.vy + 1) % 1;
              }
              ctx.beginPath();
              ctx.arc(m.x * cw, m.y * ch, m.r, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(248, 224, 182, ${m.a})`;
              ctx.fill();
            });
          }
          if (!reduceMotion) window.requestAnimationFrame(draw2d);
        }
        if (reduceMotion) draw2d();
        else window.requestAnimationFrame(draw2d);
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

        const revealTargets = Array.from(document.querySelectorAll(
          ".telemetry-strip, .chapter-head, .chapter-intro, .mono-row, .sys-cell, .discovery-card"
        ));
        if (!reduceMotion && "IntersectionObserver" in window && revealTargets.length) {
          document.documentElement.classList.add("has-reveal");
          const show = (el) => {
            if (el.classList.contains("is-revealed")) return;
            el.classList.add("is-revealed");
            window.setTimeout(() => { el.style.transitionDelay = ""; }, 640);
          };
          const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              show(entry.target);
              io.unobserve(entry.target);
            });
          }, { threshold: 0.06, rootMargin: "0px 0px -5% 0px" });

          const fold = window.innerHeight * 0.94;
          revealTargets.forEach((el, i) => {
            if (el.getBoundingClientRect().top <= fold) { show(el); return; }
            if (el.matches(".mono-row, .sys-cell, .discovery-card")) {
              el.style.transitionDelay = `${(i % 4) * 40}ms`;
            }
            io.observe(el);
          });

          window.setTimeout(() => {
            revealTargets.forEach(show);
            io.disconnect();
          }, 2200);
        } else {
          revealTargets.forEach((el) => el.classList.add("is-revealed"));
        }
      });
    })();
