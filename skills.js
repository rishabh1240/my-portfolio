// Each entry holds a name, two ink colours and a tiny drawing.
// Each letter in the drawing is one pixel. A dot leaves the background visible.
const skillGroups = {
  "Programming & problem solving": [
    [
      "Java",
      "#7acfff",
      "#ff8c56",
      [
        ".....b....",
        "....b.b...",
        "...b.b....",
        "....b.....",
        "aaaaaaaa..",
        ".a....a.aa",
        ".a....a..a",
        ".a....aaa.",
        "..aaaa....",
        "aaaaaaaaa.",
      ],
    ],
    [
      "Python",
      "#64b8ff",
      "#ffdb60",
      [
        "..aaaaaa..",
        "..a.aaaa..",
        ".....aaa..",
        ".aaaaaa.bb",
        "aaaaaaa.bb",
        "aa.bbbbbbb",
        "aa.bbbbbb.",
        "..bbb.....",
        "..bbbb.b..",
        "..bbbbbb..",
      ],
    ],
    [
      "MySQL",
      "#58c5ef",
      "#ffbb53",
      [
        "..aaaaaa..",
        ".aaaaaaaa.",
        "a........a",
        "aaaaaaaaaa",
        "a......bba",
        "aaaaaaaaaa",
        "a......bba",
        "aaaaaaaaaa",
        "a......bba",
        ".aaaaaaaa.",
      ],
    ],
    [
      "Competitive programming",
      "#77e2b3",
      "#ffcc81",
      [
        "....bb....",
        "...bbbb...",
        "..bb..bb..",
        ".bb....bb.",
        "bb......bb",
        "....a...b.",
        "a..aa..b..",
        "aaaa..b...",
        ".aa..b....",
        "..a.......",
      ],
    ],
  ],
  "Web development": [
    [
      "HTML",
      "#fa8152",
      "#fff1cf",
      [
        "aaaaaaaaaa",
        "abbbbbbbba",
        ".abaaaaaa.",
        ".abbbbbba.",
        ".aaaaaaba.",
        ".abaaaaba.",
        ".aabbbbaa.",
        "..aaaaaa..",
        "...aaaa...",
        "....aa....",
      ],
    ],
    [
      "CSS",
      "#559eff",
      "#e9faff",
      [
        "aaaaaaaaaa",
        "abbbbbbbba",
        ".aaaaaaba.",
        ".aabbbbba.",
        ".aaaaaaba.",
        ".abaaaaba.",
        ".aabbbbaa.",
        "..aaaaaa..",
        "...aaaa...",
        "....aa....",
      ],
    ],
  ],
  "Developer tools": [
    [
      "Git",
      "#ff7854",
      "#26192a",
      [
        "....aa....",
        "...baaa...",
        "..aabaaa..",
        ".aabbbbaa.",
        "aaaabaabaa",
        "aaaabaaaba",
        ".aaabaaaa.",
        "..aabba...",
        "...aaaa...",
        "....aa....",
      ],
    ],
    [
      "GitHub",
      "#f5e9d9",
      "#cfb4ff",
      [
        ".aa....aa.",
        ".aaaaaaaa.",
        "aaaaaaaaaa",
        "aaa....aaa",
        "aa.b..b.aa",
        ".aa....aa.",
        "..aaaaaa..",
        "a...aa....",
        ".aaaaaa...",
        "...aaaa...",
      ],
    ],
    [
      "VS Code",
      "#53bafa",
      "#287eee",
      [
        ".......aa.",
        "......aba.",
        ".a...aaba.",
        "aba.aaaba.",
        ".abbaaaba.",
        ".abbaaaba.",
        "aba.aaaba.",
        ".a...aaba.",
        "......aba.",
        ".......aa.",
      ],
    ],
    [
      "Command line (CLI)",
      "#9db0ea",
      "#83e8ac",
      [
        "..........",
        "aaaaaaaaaa",
        "abbabaabba",
        "aaaaaaaaaa",
        "a.b......a",
        "a..b.....a",
        "a.b......a",
        "a...bbbb.a",
        "aaaaaaaaaa",
        "..........",
      ],
    ],
  ],
  "Design & productivity": [
    [
      "Figma",
      "#ff8071",
      "#70dccc",
      [
        "..aaaabb..",
        ".aaaaabbb.",
        ".aaaaabbb.",
        "..aaaa....",
        ".bbbbbaaa.",
        ".bbbbbaaa.",
        "..bbbb....",
        ".aaaaa....",
        ".aaaaa....",
        "..aaa.....",
      ],
    ],
    [
      "Canva",
      "#5fe1e6",
      "#a581ff",
      [
        "....aaaa..",
        "..aaa..aa.",
        ".aaa...aa.",
        ".aa.......",
        "aa........",
        "bb........",
        ".bb.......",
        ".bbb...bb.",
        "..bbbbbb..",
        "....bb....",
      ],
    ],
    [
      "Excel",
      "#46cb93",
      "#e1ffe2",
      [
        "...aaaaaaa",
        "...aabbaaa",
        "aaaaaaaaba",
        "abaabaabab",
        "aabbaaabaa",
        "aabbaaabab",
        "abaabaabaa",
        "aaaaaaaabb",
        "...aaaaaaa",
        "...aaaaaaa",
      ],
    ],
    [
      "Google Sheets",
      "#81d592",
      "#fff6d9",
      [
        ".aaaaaa...",
        ".aaaaaba..",
        ".aaaaabba.",
        ".aaaaaaaa.",
        ".abbbbbba.",
        ".abaababa.",
        ".abbbbbba.",
        ".abaababa.",
        ".abbbbbba.",
        ".aaaaaaaa.",
      ],
    ],
  ],
};

// SVG keeps the little squares crisp without any external icon library.
function pixelIcon(rows, primary, accent) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 10 10");
  svg.setAttribute("aria-hidden", "true");
  rows.forEach((row, y) => {
    [...row].forEach((pixel, x) => {
      if (pixel === ".") return;
      const square = document.createElementNS(svg.namespaceURI, "rect");
      square.setAttribute("x", x);
      square.setAttribute("y", y);
      square.setAttribute("width", 1);
      square.setAttribute("height", 1);
      square.setAttribute("fill", pixel === "a" ? primary : accent);
      svg.append(square);
    });
  });
  return svg;
}

function setupSkills() {
  const container = document.querySelector("#skillGroups");
  for (const [name, skills] of Object.entries(skillGroups)) {
    const group = document.createElement("div");
    group.className = "skillGroup";
    const title = document.createElement("h3");
    title.textContent = name;
    const grid = document.createElement("ul");
    grid.className = "skillGrid";
    group.append(title, grid);
    container.append(group);
    for (const [label, primary, accent, rows] of skills) {
      const card = document.createElement("li");
      card.append(pixelIcon(rows, primary, accent), label);
      grid.append(card);
    }
  }
}
