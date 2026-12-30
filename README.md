<p align="center">
  <a href="https://sem-2-study-hub.netlify.app">
    <img src="docs/readme/banner.jpg" alt="Sem 2 Study Hub: lessons, past papers, mock tests and a code lab for VIT B.Tech IT semester 2" width="100%">
  </a>
</p>

<p align="center">
  <a href="https://sem-2-study-hub.netlify.app"><img alt="Open the site" src="https://img.shields.io/badge/Open_the_site-sem--2--study--hub.netlify.app-7a1a22?style=for-the-badge&logo=netlify&logoColor=white"></a>
</p>

<p align="center">
  <img alt="Lessons" src="https://img.shields.io/badge/lessons-309-2a070b?style=flat-square">
  <img alt="Quiz questions" src="https://img.shields.io/badge/quiz_questions-4%2C293-2a070b?style=flat-square">
  <img alt="Exam questions" src="https://img.shields.io/badge/exam_questions-2%2C033-2a070b?style=flat-square">
  <img alt="Coding exercises" src="https://img.shields.io/badge/coding_exercises-101-2a070b?style=flat-square">
  <img alt="No sign-up" src="https://img.shields.io/badge/accounts-none_needed-2e9d5b?style=flat-square">
  <img alt="Installable" src="https://img.shields.io/badge/PWA-installable-5a3fc0?style=flat-square">
</p>

<p align="center">
  <b>One place to learn, practise and revise all six semester-2 courses of VIT B.Tech IT.</b><br>
  Full lessons with worked examples, solved past CAT and FAT papers, timed mock tests, and a C/C++ code lab with checked exercises.
</p>

---

## Contents

- [What's inside](#whats-inside)
- [Subjects](#subjects)
- [Lessons that read well](#lessons-that-read-well)
- [Practice centre](#practice-centre)
- [Only what's in your CAT-1](#only-whats-in-your-cat-1)
- [Code lab](#code-lab)
- [Made for your phone](#made-for-your-phone)
- [Your private plan](#your-private-plan)
- [Four themes](#four-themes)
- [Your data stays on your device](#your-data-stays-on-your-device)
- [How it's built](#how-its-built)
- [Run it locally](#run-it-locally)
- [Credits](#credits)

---

## What's inside

<table>
<tr>
<td width="50%" valign="top">

### 📚 Learn
- **316 lessons** across six subjects, split into modules and numbered sub-topics (1.4.2, 1.4.3 …)
- Worked examples where **every step sits on its own line**
- Diagrams, step-through derivations, flip cards and a quiz at the end of each lesson
- Exam-style questions with model answers and mark splits

</td>
<td width="50%" valign="top">

### ✍️ Practise
- **4,369 quiz questions** and **2,074 written questions**
- Timed mock tests, CAT/FAT-style papers, flashcards and a "weak spots" retry list
- Solved past papers, tagged by the topic each question tests
- **IIT and BITS-style challenge sets** in every subject: original questions in the style of IIT Bombay, IIT Kharagpur, IIT Madras and BITS Pilani courses, each linked to the hub lesson it builds on
- A **CAT-1-only** filter so you revise what's actually in your exam

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 💻 Code
- **44 concepts and 101 exercises** in C basics, DSA in C and OOP in C++
- **A real C/C++ compiler built into the page**: Clang 22 runs in your browser, so your code never leaves your device
- Your code runs against hidden test cases, and failures say *why*
- Multi-file projects (`main.c`, `stack.h`, `stack.c` …)
- Live problem checker, smart autocomplete and an optional in-browser AI helper

</td>
<td width="50%" valign="top">

### 📱 Anywhere
- Works on phones, tablets and laptops
- Installs like an app (PWA) with its own icon
- Four themes that stay the same on every page
- No accounts and nothing to install

</td>
</tr>
</table>

---

## Subjects

| | Code | Course | What it covers |
|:-:|:--|:--|:--|
| 🟣 | **SOOP** | Structured and Object-Oriented Programming | C fundamentals, pointers, structures, then classes, constructors, inheritance and polymorphism in C++ |
| 🟢 | **DSA** · BAITE102 | Data Structures and Algorithms | Stacks and queues, linked lists, sorting and searching, trees and graphs, algorithm design |
| 🟡 | **P&S** | Probability and Statistics | Probability, random variables, distributions, sampling, hypothesis tests, ANOVA |
| 🔴 | **DLD** | Digital Logic and Design | Number systems, Boolean algebra, combinational and sequential circuits, computer organisation |
| 🔵 | **PSE** · BAITE103 | Principles of Software Engineering | Process models and agile, requirements and design, modelling, testing, project management |
| 🟢 | **Chem** · BACHY105 | Applied Chemistry | Thermodynamics and kinetics, energy devices, functional materials, UV-Vis and XRD, computational chemistry |

Every subject ends with a **Past papers and mock papers** module: how CAT-1, CAT-2 and FAT are set, real questions solved in full, mock papers with marking schemes, and a last-night revision sheet.

---

## Lessons that read well

<img src="docs/readme/lesson.jpg" alt="A DSA lesson with the numbered 'In this lesson' menu" width="100%">

- **"In this lesson" menu**: every lesson has a numbered list of its sub-topics. A floating button follows you as you scroll and shows where you are.
- **Steps on separate lines**: a calculation like $\Delta U = q + w = 500 - 200 = 300\ \text{J}$ is laid out one `=` per line, so you can follow each step.
- **Clean worked examples**: no boxes inside boxes, just a coloured edge that marks each example.
- **Maths that renders properly**, with [KaTeX](https://katex.org).

---

## Practice centre

<img src="docs/readme/practice.jpg" alt="Practice centre: accuracy per subject and four practice modes" width="100%">

| Mode | What you get |
|:--|:--|
| ⏱️ **Timed mock test** | 10 to 50 MCQs from the subjects you pick, a timer, then your score with a per-topic breakdown |
| 📝 **CAT/FAT paper** | About six long questions with marks and a 90-minute timer, plus model answers |
| 🃏 **Flashcards** | Question on the front, model answer on the back. Sort them into *Got it* and *Again* |
| 🎯 **Weak spots** | Every question you've got wrong anywhere on the site, ready to retry |

Answers you give here also count on the lesson pages, and the other way round.

---

## Only what's in your CAT-1

Mock and past papers sometimes include topics you haven't been taught yet. Every question on a paper page now shows **the topic it really tests**. For CAT-1 papers, a switch hides anything outside the CAT-1 syllabus.

```mermaid
flowchart LR
    Q["A question on a<br/>mock or past paper"] --> M{"Matched against<br/>every lesson"}
    M --> T["Tagged: Topic 1.4<br/>Infix to postfix"]
    T --> S{"Is 1.4 in<br/>the CAT-1 syllabus?"}
    S -- yes --> K["Shown"]
    S -- no --> H["Hidden when<br/>'CAT-1 only' is on"]
```

| Subject | CAT-1 covers |
|:--|:--|
| DSA | Module 1 (stacks and queues) |
| PSE | Module 1 (process models and agile) |
| Chem | Modules 1, 2 and 4, plus nanomaterials from Module 3 |

The Practice centre has the same choice under **Syllabus → CAT-1 topics only**.

---

## Code lab

<img src="docs/readme/code-course.jpg" alt="Code lab: a DSA concept page with key points, an example and its output" width="100%">

Each concept has a **Learn** page (key points, common mistakes, an example you can run) followed by exercises. Press **Submit** and your program is compiled once, then run against every hidden test case. If one fails, you see your output beside the expected output, and a short note when the difference has a known cause, like extra prompt text, wrong order or a lost decimal.

| Track | Concepts | Exercises |
|:--|:-:|:-:|
| C basics | 13 | 25 |
| DSA in C | 15 | 30 |
| OOP in C++ | 16 | 27 |
| Problems | | 19 |
| Projects | multi-file editor | |

<img src="docs/readme/code-lab.jpg" alt="Code lab project editor with the live Problems panel catching four mistakes" width="100%">

### A compiler inside the page

There's no server involved. The Code lab ships with **Clang 22 and LLD, compiled to WebAssembly** (from the [YoWASP](https://yowasp.org) project), plus a small C++ exception runtime built for it.

```mermaid
flowchart LR
    E["Your code<br/>main.c, stack.h, stack.c"] --> C["Clang 22 in a Web Worker<br/>C17 / C++17"]
    C -->|WebAssembly program| R["Runner worker<br/>stdin, stdout, files"]
    R --> O["Output and test results"]
    C -->|errors| H["Plain-English help<br/>with line links"]
```

| | |
|:--|:--|
| **First run** | Downloads the compiler once (about 27 MB). After that it comes from your browser's cache, so later visits start in a second or two. |
| **Speed** | A typical exercise compiles in about 0.1 to 0.3 s once the compiler has loaded. |
| **C and C++** | C17 and C++17 with the full standard library, including `iostream`, `string`, `vector`, classes, templates and `try` / `catch`. |
| **Safety checks** | Using a NULL pointer or going past the end of an array stops the program with an explanation, like a segmentation fault would. |
| **Infinite loops** | Programs run in their own worker and are stopped after 5 seconds. |
| **Files** | `fopen`, `fprintf`, `fscanf` and `fstream` work on an in-memory folder that also holds your project files. |
| **Python** | `.py` files run with [Pyodide](https://pyodide.org), which downloads about 10 MB the first time. |
| **Checked** | All 126 course programs give exactly the same output as gcc. |

> One difference from Linux gcc: `long` is 32 bits here (as on Windows). Use `long long` for numbers above 2,147,483,647. The problem checker reminds you.

**The editor helps while you type:**

- 🔍 **Live problem checker**: catches a missing `&` in `scanf`, a missing semicolon, `=` inside an `if`, a variable used before it's set, unbalanced brackets, off-by-one loops and more, with the line marked in the margin.
- ✨ **Smart autocomplete**: grey suggestions you accept with <kbd>Tab</kbd>. They come from a code model trained on thousands of open C and C++ files. It knows which kind of file you're in (`.c`, `.cpp` or `.h`), what the file name suggests (a file called `queue.c` gets queue words first) and what your other files declare.
- 🧩 **Snippets**: type `fori`, `main`, `pf`, `sf`, `struct`, `guard`, `class` or `cout`, then <kbd>Tab</kbd>.
- 🩺 **Plain-English errors**: compiler messages are explained, with a link that jumps to the line.
- 🤖 **AI helper (optional)**: *Complete at cursor*, *Explain my code*, *Give me a hint* and *Explain the error*. It runs a small coding model **inside your browser**, so your code never leaves your device. It downloads about 550 to 650 MB the first time you turn it on. Small models can be wrong, so check what it says.

| Shortcut | Action |
|:--|:--|
| <kbd>Tab</kbd> | Accept suggestion or expand a snippet |
| <kbd>Ctrl</kbd> + <kbd>Space</kbd> | Ask the AI to complete at the cursor |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Run |
| <kbd>Ctrl</kbd> + <kbd>/</kbd> | Comment or uncomment |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Remove one indent level |

---

## Made for your phone

<img src="docs/readme/phone.jpg" alt="Three phone screens: a chemistry lesson menu, a PSE mock paper with the CAT-1 switch, and a timed mock test" width="100%">

A bottom bar gives you previous, next, the lesson list and search within thumb reach. Wide tables and long equations scroll on their own instead of pushing the page sideways. Add it to your home screen and it opens like an app.

---

## Your private plan

`plan.html` is a calendar inside the hub: classes with rooms and faculty, study sessions linked to the right lessons, workouts with sets and reps, lab slots and personal events, in Agenda, Week, Month and Goals views. The hub home shows what's **Up next**.

None of that data is in this repository. The page reads a calendar file (`my-calendar.json`) that you load once on each device, and keeps it in that browser's local storage. Anyone else who opens the hub sees an empty page asking for their own file.

> Never commit `my-calendar.json`. The `.gitignore` in this repo already excludes it.

---

## Four themes

<img src="docs/readme/themes.jpg" alt="The hub in Maroon, AMOLED black, White and Cream themes" width="100%">

Pick a theme from the button at the top right. Every page and every open tab follows it.

---

## Your data stays on your device

- **No accounts and no sign-up.** The site asks for your first name once, just to greet you.
- Progress, quiz answers, streaks, your name and theme are kept in your browser's local storage.
- Nothing is sent anywhere. Your code is compiled and run **in your browser**.
- The AI helper also runs entirely in your browser.

Clearing your browser data resets your progress.

---

## How it's built

Plain HTML, CSS and JavaScript, with no framework and no build step. Everything, including the compiler, runs in the browser. Netlify serves it as static files straight from this repo.

```mermaid
flowchart TB
    hub["index.html<br/>hub"] --> subj["soop/ dsa/ pns/ dld/ pse/ chem/<br/>one folder per subject, lessons in lessons-m*.js"]
    hub --> prac["practice.html<br/>Practice centre"]
    hub --> code["code.html<br/>Code lab"]
    subj --> eng["shared/engine.js + engine.css<br/>renders lessons, quizzes, menus"]
    prac --> bank["shared/bank-*.js<br/>question banks"]
    subj --> top["shared/topics.js<br/>topic tag for every question"]
    prac --> top
    code --> cc["shared/codecourse.js<br/>concepts and exercises"]
    code --> cm["shared/cm-c.js, cm-cpp.js, cm-h.js<br/>autocomplete models"]
    code --> ai["shared/ai-worker.js<br/>in-browser AI (Web Worker)"]
    code --> cc["shared/cc/<br/>Clang 22 in WebAssembly, runner, Pyodide loader"]
```

<details>
<summary><b>Folder layout</b></summary>

```text
.
├── index.html              # hub: greeting, progress, subjects
├── practice.html           # mock tests, papers, flashcards, weak spots
├── code.html               # Code lab
├── plan.html               # private calendar (data stays on your device)
├── manifest.webmanifest    # PWA manifest
├── soop/ dsa/ pns/ dld/ pse/ chem/
│   ├── index.html          # subject page
│   └── lessons-m1.js …     # lesson content, one file per module
├── shared/
│   ├── engine.js / .css    # lesson renderer and styles
│   ├── subjects.js         # top bar, themes, search, name prompt, maths layout
│   ├── hl.js               # code colouring
│   ├── bank-*.js           # question banks for the Practice centre
│   ├── topics.js           # topic tags and CAT-1 scope
│   ├── codecourse.js       # Code lab courses
│   ├── cm-*.js             # autocomplete n-gram models
│   ├── mistakes.js         # common student mistakes
│   ├── ai-worker.js        # in-browser AI helper
│   ├── cc/                 # in-browser compiler: cc.js, compile-worker.js,
│   │                       #   run-worker.js, clang.js, core-*.bin, headers.bin
│   ├── katex/              # maths rendering
│   └── icon*.png, icon.svg # app icons
└── docs/readme/            # images used in this README
```

</details>

---

## Run it locally

It's a static site, so any local web server works:

```bash
git clone https://github.com/anamolgaur/Sem-2-Study-Hub.git
cd Sem-2-Study-Hub
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` straight from disk mostly works too, but the compiler, the AI helper and some browser features need a server.

---

## Credits

- Maths rendering: [KaTeX](https://katex.org)
- In-browser AI: [Transformers.js](https://huggingface.co/docs/transformers.js) with [Qwen2.5-Coder-0.5B-Instruct](https://huggingface.co/onnx-community/Qwen2.5-Coder-0.5B-Instruct)
- Autocomplete and mistake data from Hugging Face datasets: [saad0510/c-codes-graded](https://huggingface.co/datasets/saad0510/c-codes-graded) and [insub/Code_Infilling_C_Cpp](https://huggingface.co/datasets/insub/Code_Infilling_C_Cpp)
- In-browser C/C++ compiler: [LLVM](https://llvm.org) Clang and LLD, built for WebAssembly by [YoWASP](https://yowasp.org) (ISC), with the C++ exception runtime from LLVM's libc++abi and libunwind (Apache 2.0 with LLVM exception)
- In-browser Python: [Pyodide](https://pyodide.org)
- Hosting: [Netlify](https://www.netlify.com)

> **Note:** This is a personal study project, not official VIT material. It's built from course slides, syllabi and past papers. Always check exam scope and content against what your faculty gave you.

<p align="center"><sub>Made by Anamol Gaur · B.Tech IT, VIT</sub></p>
