<a href="https://chih-kai-wang.github.io/"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/hero-en-dark.svg"><img src="assets/hero-en-light.svg" alt="Chih-Kai Wang. Every claim comes with its evidence." width="100%"></picture></a>

<p><b><a href="https://chih-kai-wang.github.io/">Portfolio</a></b> · <a href="https://chih-kai-wang.github.io/Chih-Kai-Wang-CV.pdf">CV (PDF)</a> · <a href="https://www.linkedin.com/in/%E6%B2%BB%E5%87%B1-%E7%8E%8B-352895259/">LinkedIn</a> · <a href="https://www.kaggle.com/f0909172434">Kaggle</a> · <a href="mailto:f0909172434@gmail.com">Email</a> &nbsp;&nbsp;|&nbsp;&nbsp; <b>English</b> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.zh-CN.md">简体中文</a></p>

I'm a mathematics undergraduate at National Taipei University of Education, graduating in June 2028. I build AI tools in Python and TypeScript, and I'm looking for a **software engineering or AI internship** in Taipei.

## Competition results

<p>
<a href="https://github.com/Chih-Kai-Wang/arc-agi-2-silver-v13-progsynth"><img src="assets/arc-en.svg" alt="Kaggle silver medal, ARC Prize 2026 (ARC-AGI-2)" width="49%"></a>
<a href="https://github.com/Chih-Kai-Wang/sair-stage2-proof-press"><img src="assets/sair-en.svg" alt="SAIR Mathematics Distillation Challenge, Stage 2" width="49%"></a>
</p>

- **[Kaggle silver medal, ARC Prize 2026 (ARC-AGI-2)](https://github.com/Chih-Kai-Wang/arc-agi-2-silver-v13-progsynth)**: 152nd of 3,543 teams (top 4.29%), solo. A 4B model trains on each puzzle at test time and a 27B model writes programs; adding the second channel scored 29.17 on the private leaderboard against 20.00 without it.
- **[SAIR Mathematics Distillation Challenge, Stage 2](https://github.com/Chih-Kai-Wang/sair-stage2-proof-press)**: 14th of 294 teams on the main leaderboard published 4 October 2026, tied with others on 193 of 200. Every answer is a Lean-checked proof or a finite counterexample.

Also 7,510th of 231,091 (top 3.25%) in [TradingView's The Leap](https://www.tradingview.com/the-leap/cme-group-november-2026/), a CME Group futures paper-trading contest: +1.60% return with a 0.80% maximum drawdown.

Now competing in Santa 2026, Google Quantum AI's verifiable circuit compilation and Physical-Engineering's Last Exam.

## Projects

<p>
<a href="https://github.com/Chih-Kai-Wang/honest-ci"><img src="assets/honest-ci-en.svg" alt="HonestCI: Stops CI runs that pass without running the tests you expected. On npm and the GitHub Marketplace." width="49%"></a>
<a href="https://chih-kai-wang.github.io/native-read/"><img src="assets/native-read-en.svg" alt="NativeRead: Translates web pages, PDFs and text inside images while keeping the layout. Browser, iOS, macOS and Android." width="49%"></a>
<a href="https://chih-kai-wang.github.io/tw-media-lean/"><img src="assets/tw-media-lean-en.svg" alt="tw-media-lean: Measures the tone of political coverage at 13 Taiwanese outlets, using a small model trained on language-model labels." width="49%"></a>
<a href="https://chih-kai-wang.github.io/elfcalc/"><img src="assets/elfcalc-en.svg" alt="elfcalc: An exact replay engine for the Kaggle Santa 2026 puzzle that also runs in the browser." width="49%"></a>
</p>

- **[HonestCI](https://github.com/Chih-Kai-Wang/honest-ci)** (TypeScript): Stops CI runs that pass without running the tests you expected. On npm and the GitHub Marketplace.
- **[NativeRead](https://github.com/Chih-Kai-Wang/native-read)** (JavaScript): Translates web pages, PDFs and text inside images while keeping the layout. Browser, iOS, macOS and Android.
- **[tw-media-lean](https://github.com/Chih-Kai-Wang/tw-media-lean)** (Python): Measures the tone of political coverage at 13 Taiwanese outlets, using a small model trained on language-model labels.
- **[elfcalc](https://github.com/Chih-Kai-Wang/elfcalc)** (Rust, WebAssembly): An exact replay engine for the Kaggle Santa 2026 puzzle that also runs in the browser.

## How I work

I build with Claude Code and Codex, and they write most of the code. Models from different families review each other's work, and extensive tests check that the result runs correctly. Results that failed are published too.

## Merged into other projects

- [HKUDS/DeepTutor#2869](https://github.com/HKUDS/DeepTutor/pull/2869): Bind recovery settlement to the lesson evidence ID instead of the path version.
- [HKUDS/DeepTutor#2866](https://github.com/HKUDS/DeepTutor/pull/2866): Stop a same-turn grading retry loop on unreadable choices.
- [cshariq/Sapphire#207](https://github.com/cshariq/Sapphire/pull/207): Use macOS's native charge limit on gated firmware instead of cutting the adapter.
- [cshariq/Sapphire#204](https://github.com/cshariq/Sapphire/pull/204): Restore external power when the client disconnects or the helper exits.
- [chasey-myagi/Sapphire#21](https://github.com/chasey-myagi/Sapphire/pull/21): Add a Traditional Chinese (Taiwan) localisation.
- [dsh-tauri/deepseek-harness-desktop#740](https://github.com/dsh-tauri/deepseek-harness-desktop/pull/740): Normalise symlinked worktree paths so re-creating a worktree cannot misjudge and delete uncommitted changes.
- [kenz1117/dsh-engram#4](https://github.com/kenz1117/dsh-engram/pull/4): Trace legacy database claims and add a conservative migration.
- [EmiyaKatuz/Codex-Dream-Skin-Needy-Girl-Overdose#10](https://github.com/EmiyaKatuz/Codex-Dream-Skin-Needy-Girl-Overdose/pull/10): Keep Windows verification failures distinguishable: narrower native-window fallback, standalone helper loading.

<details>
<summary><b>More projects</b></summary>

**Tools**

- [RigorGraph](https://github.com/Chih-Kai-Wang/rigorgraph): RigorGraph is a Python command-line tool that keeps a research claim attached to the files it rests on. Each claim records its evidence files, their SHA-256 hashes and the independent review that accepted it, and the audit report fails as soon as a byte of evidence changes. It runs on your machine and writes its reports offline. A claim marked VERIFIED has passed the recorded review workflow, which is not the same as being true.
- [Verified Search](https://github.com/Chih-Kai-Wang/dsh-plugin-verified-search): Verified Search is a search plugin for DeepSeek Harness that keeps the quoted excerpt behind every citation and marks where the evidence runs out instead of writing over the gap. The verified_search tool is stable; the four extension tools are experimental. The plugin has 250 tests and has not been validated by anyone other than its author.
- [Second Agent Kit](https://github.com/Chih-Kai-Wang/dsh-second-agent-kit): Second Agent Kit is a set of patches that make DeepSeek Harness safer to run on macOS. Shell processes are confined with Seatbelt, the number of input calls per turn is capped, and each project gets its own memory so one project cannot read another's. The README lists the gaps it leaves open. It is not a general firewall for agents.
- [DSH Architecture Lab](https://github.com/Chih-Kai-Wang/dsh-architecture-lab): DSH Architecture Lab runs memory and planning experiments on DeepSeek Harness inside an isolated environment, either a Lima VM or a Seatbelt sandbox, with an external judge scoring each run and a meter on what it cost. It is a development preview with 85 tests. The results so far come from a single small repair task, which is too little to conclude anything from.
- [agentconf-audit](https://github.com/Chih-Kai-Wang/agentconf-audit): agentconf-audit reads the configuration files of AI coding agents (Claude Code, Claude Desktop, MCP servers, Codex) and reports the settings that hand an agent more power than intended: unrestricted shell allow-lists, approval switched off, unpinned packages fetched on every start, credentials written into the file, trust granted to the whole filesystem. There are 21 rules, each with a reason and a statement of what it cannot see. Every finding names the exact key and shows a redacted excerpt, and the report carries a SHA-256 that the verify command recomputes. It has 72 tests, 10 synthetic fixtures with frozen expected reports and no runtime dependencies. It does not read hook scripts or connect to MCP servers, and it has had no outside review yet.

**Research**

- [Finite Witness](https://github.com/Chih-Kai-Wang/finite-witness-webmcp): Finite Witness searches every graph on up to 6 vertices for a counterexample to a statement you type into the browser, and writes a certificate that an independent Python script can replay. People use it through the page; agents use the same engine through eight WebMCP tools. A statement that survives the search has only been checked on small graphs, which is evidence and not a proof.
- [SAIR Proof Press](https://github.com/Chih-Kai-Wang/sair-stage2-proof-press): SAIR Proof Press is the public companion to a solver for equational implications. For each input it returns one of two things: a proof that Lean has checked, or a finite countermodel. The frozen build accepted 1,669 of the 1,669 released inputs, and the final run made no model calls at all; the evaluation is pinned to one evaluator commit. An English paper and the claim boundaries are in the repository.
- [ProofWeave Core](https://github.com/Chih-Kai-Wang/proofweave-math-lab): ProofWeave Core takes a structured proof its author wrote in Markdown and checks it against a pinned version of Lean 4 and Mathlib. It reports two things separately: whether Lean certified the formal statement, and whether a human has confirmed that the formal statement means what the prose says. It does not translate natural language into Lean.
- [Goedel-Prover-V2 audit](https://github.com/Chih-Kai-Wang/goedel-prover-v2-audit): I re-ran Goedel-Prover-V2-8B on miniF2F-test through the pipeline its authors released. Pass@32 came out at 201/244 (82.38%), against the 84.6% reported in the paper. Along the way I found that the repository's copy of the dataset differs from the paper's in 4 statements; with those corrected the model solves one more problem, 202/244, and the mismatch was reported upstream. The report is a draft and has not been peer reviewed.

**Learning**

- [TokenScope](https://github.com/Chih-Kai-Wang/tokenscope): TokenScope is a bilingual page for learning how a language model reads and writes text. It has a one-head 5×5 attention toy whose weights you set by hand, sliders for temperature, top-k and top-p sampling, and a step-by-step BPE merge demo. Every number on screen can be exported so you can check it elsewhere.
- [MiniHarness](https://github.com/Chih-Kai-Wang/miniharness): MiniHarness is a Python workshop in which you build a small agent harness in eight steps. It runs offline against a scripted mock model, so no API key is needed, and it comes with a 38-module curriculum in Traditional Chinese. It is teaching code, not something to deploy.

**Films made in code**

- [卜 ORACLE](https://github.com/Chih-Kai-Wang/ORACLE): A 4:30 short film. At 3 a.m. someone asks an AI, "Will she get better?" Every frame is rendered by Three.js in headless Chromium on the CPU alone, and the score and sound design are synthesised in Python. The README cites a source for each historical detail in the film and marks which parts were reconstructed. [▶ watch](https://youtu.be/kQH1PZRkn00)
- [病名為AI · The Disease Called AI](https://github.com/Chih-Kai-Wang/The-Disease-Called-AI): An original song with a hand-painted watercolour music video, 3:35 long, 67 shots. The score is a Python program. The vocals are rendered by DiffSinger from fixed seeds and come out bit-for-bit identical every time. Whisper transcribes the result as a check on diction. [▶ watch](https://youtu.be/ha-ANfqri6g)
- [world.execute(me); · Claude Code](https://github.com/Chih-Kai-Wang/world-execute-me-claude-code): Mili's world.execute(me); staged as a Claude Code session and played live in your terminal. It is pure Node with no dependencies, and every frame is a function of the song's elapsed time. This is an unofficial fan work made after MisakaZentai's DeepSeek Harness version. The song itself is not included. [▶ watch](https://youtu.be/iEsGiRECytY)

**Other**

- [DeepSeek Girl](https://github.com/Chih-Kai-Wang/deepseek-girl-codex-pet): One animation atlas, packaged twice: a desktop pet for Codex Desktop that faces 16 directions, and a DeepSeek Harness plugin that reacts to what the session is doing. Both run offline. Neither is official.

**Results that did not hold up**

- [RuleShift](https://github.com/Chih-Kai-Wang/ruleshift): Plain retrieval did as well as the elaborate memory strategies; the extra complexity bought nothing.
- [RuleShift-Web](https://github.com/Chih-Kai-Wang/ruleshift-web): The controller with no language model beat both models on the held-out matrix.
- [RuleDiff negative result](https://github.com/Chih-Kai-Wang/rulediff-negative-result): 0.99 on development data, 0.67 held out. The follow-up was stopped under its preregistered rule and frozen as this report.
- [Charlie Alpha 4B](https://github.com/Chih-Kai-Wang/Charlie-Alpha-4B): P-Bench and StatQA did not improve; only my own simulator benchmark moved.

</details>
