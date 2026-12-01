// Zeichnungen für Workshop 2, aus einer Liste von Formen je Zeichnung.
// Schreibt je Zeichnung: SVG (pro Aufbauschritt eines), und eine Excalidraw-Datei
// zum Bearbeiten von Hand. Die PNG entstehen danach aus den SVG (siehe unten).
//
// Aufruf, in einem Ordner mit `npm install roughjs`:
//   node zeichnungen.js <Zielordner>
//
// Die Geschichte läuft von oben nach unten, wie im Spiel und in den Folien
// von Workshop 1.
const rough = require("roughjs");
const fs = require("fs");
const path = require("path");

const out = process.argv[2];
const ink = "#1a1a1a", green = "#1e5a46", yellow = "#f0b85c", white = "#ffffff";
const soft = "#5a5a5a", pale = "#e6f0ec";
const font = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const rect = (x, y, w, h, o = {}) => ({ t: "rect", x, y, w, h, ...o });
const ell = (cx, cy, w, h, o = {}) => ({ t: "ellipse", cx, cy, w, h, ...o });
const line = (points, o = {}) => ({ t: "line", points, ...o });
const text = (x, y, s, o = {}) => ({ t: "text", x, y, s, ...o });

// Zeichnung 1: der Ordner, seine Aufgaben, seine Geschichte ---------------
// Jede Form trägt den Schritt, ab dem sie zu sehen ist.
const ordner = [];
const add = (step, shape) => ordner.push({ step, ...shape });
// Schritt 1: ein Projekt, ein Ordner
add(1, line([[40, 110], [40, 72], [190, 72], [218, 110]], { sw: 3 }));
add(1, rect(40, 110, 400, 250, { sw: 3 }));
add(1, text(62, 128, "mein-projekt/", { size: 34, bold: true }));
add(1, text(62, 176, "ein Projekt, ein Ordner", { size: 23, color: soft }));
// Schritt 2: Aufgaben hängen am Ordner
for (const [x, y, a] of [[90, 230, -0.06], [250, 205, 0.05], [370, 275, -0.04]]) {
  add(2, rect(x, y, 150, 90, { fill: white, fillStyle: "solid", angle: a, sw: 2.5 }));
  add(2, text(x + 75, y + 30, "Issue", { size: 28, anchor: "middle", angle: a }));
  add(2, ell(x + 75, y + 5, 20, 20, { fill: green, fillStyle: "solid", stroke: green }));
}
// Schritt 3: die Geschichte, von oben nach unten
add(3, text(620, 28, "Geschichte", { size: 26, bold: true, anchor: "middle" }));
add(3, line([[620, 75], [620, 570]], { sw: 3 }));
for (const cy of [120, 215, 310, 500]) add(3, ell(620, cy, 30, 30, { fill: white, fillStyle: "solid", sw: 3 }));
add(3, ell(620, 405, 30, 30, { fill: white, fillStyle: "solid", sw: 3, until: 3 }));
add(3, text(650, 104, "Commit", { size: 23, color: soft }));
// Schritt 4: ein Prompt bleibt bei seiner Änderung
add(4, ell(620, 405, 40, 40, { fill: green, fillStyle: "solid", stroke: green, sw: 3 }));
add(4, text(652, 388, "Änderung", { size: 26, bold: true, color: green }));
add(4, rect(415, 420, 150, 62, { fill: yellow, fillStyle: "solid", angle: -0.05, sw: 2.5 }));
add(4, text(490, 435, "Prompt", { size: 28, bold: true, anchor: "middle", angle: -0.05 }));
add(4, line([[566, 436], [600, 414]], { sw: 2.5 }));

// Zeichnung 2: wo das Repository liegt ------------------------------------
const ort = [];
const haus = (x, w, titel, unter, tische) => {
  ort.push(line([[x - 15, 200], [x + w / 2, 110], [x + w + 15, 200]], { sw: 3 }));
  ort.push(rect(x, 200, w, 250, { sw: 3 }));
  ort.push(text(x + w / 2, 40, titel, { size: 32, bold: true, anchor: "middle" }));
  // der Ordner im Haus
  ort.push(line([[x + 25, 245], [x + 25, 228], [x + 80, 228], [x + 92, 245]], { sw: 2.5 }));
  ort.push(rect(x + 25, 245, 130, 70, { sw: 2.5, fill: pale, fillStyle: "solid" }));
  ort.push(text(x + 90, 266, "Projekt", { size: 22, anchor: "middle" }));
  // die Tische
  tische.forEach(([dx, du]) => {
    if (du) {
      ort.push(rect(x + dx, 360, 76, 48, { fill: green, fillStyle: "solid", stroke: green }));
      ort.push(text(x + dx + 38, 371, "du", { size: 24, bold: true, color: white, anchor: "middle" }));
    } else {
      ort.push(rect(x + dx, 360, 76, 48, { fill: "#b9b9b9", fillStyle: "hachure" }));
    }
  });
  ort.push(text(x + w / 2, 480, unter, { size: 26, color: soft, anchor: "middle" }));
};
haus(60, 220, "dein Konto", "gehört dir", [[72, true]]);
haus(400, 350, "eine Organisation", "gehört der Gruppe", [[30, true], [137, false], [244, false]]);

// Zeichnung 3: das Formular für die Rückmeldung ---------------------------
// Nach der Zeichnung des Formulars aus dem Vortrag am EnhanceR Symposium
// (talk-enhancer, slides/img/make_drawings.js). Das Blatt beginnt mit der
// Skala, wie das Formular des Kurses, dann die vier Bereiche. Rechts die
// drei Schritte think, pair, share.
const formular = [];
const grey = "#b9b2a6";
formular.push(rect(40, 20, 420, 374, { sw: 3 }));
formular.push(text(60, 30, "Rückmeldung", { size: 28, bold: true }));
[82, 132, 182, 232, 282].forEach((x, i) => {
  const mitte = i === 2;
  formular.push(ell(x, 96, 36, 36, mitte ? { fill: green, fillStyle: "solid", stroke: green, sw: 3 } : { sw: 2.5 }));
  formular.push(text(x, 85, String(i + 1), { size: 21, bold: true, anchor: "middle", color: mitte ? white : ink }));
});
formular.push(text(312, 76, "3 = Erwartungen", { size: 17, bold: true, color: green }));
formular.push(text(312, 98, "voll erfüllt", { size: 17, bold: true, color: green }));
for (const [name, x, y] of [["Vorbereitung", 58, 132], ["Interaktion", 254, 132], ["Präsentation", 58, 262], ["Inhalt", 254, 262]]) {
  formular.push(rect(x, y, 188, 116, { sw: 2.5 }));
  formular.push(text(x + 12, y + 6, name, { size: 22, bold: true }));
  formular.push(text(x + 12, y + 36, "+", { size: 27, bold: true, color: green }));
  formular.push(line([[x + 40, y + 56], [x + 80, y + 50], [x + 122, y + 58], [x + 170, y + 52]], { curve: true, stroke: grey, sw: 2.5 }));
  formular.push(text(x + 12, y + 70, "–", { size: 27, bold: true, color: green }));
  formular.push(line([[x + 40, y + 90], [x + 84, y + 96], [x + 124, y + 86], [x + 170, y + 92]], { curve: true, stroke: grey, sw: 2.5 }));
}
const kopf = (x, y) => {
  formular.push(ell(x, y, 40, 40, { fill: white, fillStyle: "solid", sw: 2.5 }));
  formular.push(line([[x - 24, y + 52], [x - 16, y + 28], [x + 16, y + 28], [x + 24, y + 52]], { curve: true, sw: 2.5 }));
};
kopf(560, 70);
formular.push(text(640, 52, "think", { size: 32, bold: true }));
kopf(540, 200); kopf(592, 200);
formular.push(text(640, 182, "pair", { size: 32, bold: true }));
kopf(530, 330); kopf(578, 330); kopf(626, 330);
formular.push(text(668, 312, "share", { size: 32, bold: true }));
for (const y of [134, 264]) {
  formular.push(line([[566, y], [566, y + 30]], { stroke: green, sw: 3 }));
  formular.push(line([[554, y + 20], [566, y + 32], [578, y + 20]], { stroke: green, sw: 3 }));
}

// Zeichnung 4: was Git bei einer Textdatei und bei einer Word-Datei zeigt ---
// Links die geänderte Zeile rot und grün, wie im Reiter Changes von GitHub
// Desktop. Rechts die Meldung, dass sich die Datei geändert hat.
const formate = [];
const rot = "#b42318", rotHell = "#fbe3e1", gruenHell = "#dcefe3";
const mono = "Menlo, Consolas, monospace";
formate.push(text(40, 14, "rezept.md", { size: 30, bold: true }));
formate.push(rect(40, 64, 340, 300, { sw: 3 }));
formate.push(text(62, 86, "## Zutaten", { size: 21, family: mono }));
formate.push(rect(52, 126, 316, 38, { fill: rotHell, fillStyle: "solid", stroke: rotHell }));
formate.push(text(62, 133, "– 200 g Mehl", { size: 21, bold: true, color: rot, family: mono }));
formate.push(rect(52, 170, 316, 38, { fill: gruenHell, fillStyle: "solid", stroke: gruenHell }));
formate.push(text(62, 177, "+ 250 g Mehl", { size: 21, bold: true, color: green, family: mono }));
formate.push(text(88, 226, "3 Eier", { size: 21, family: mono }));
formate.push(text(88, 266, "5 dl Milch", { size: 21, family: mono }));
formate.push(text(88, 306, "1 Prise Salz", { size: 21, family: mono }));
formate.push(text(210, 380, "jede geänderte Zeile", { size: 24, bold: true, color: green, anchor: "middle" }));
formate.push(text(420, 14, "angebot.docx", { size: 30, bold: true }));
formate.push(rect(420, 64, 340, 300, { sw: 3 }));
formate.push(rect(450, 96, 280, 130, { fill: "#b9b9b9", fillStyle: "hachure", stroke: "#b9b9b9" }));
formate.push(text(590, 252, "Die Datei hat sich", { size: 22, bold: true, anchor: "middle" }));
formate.push(text(590, 282, "geändert.", { size: 22, bold: true, anchor: "middle" }));
formate.push(text(590, 380, "dass sie sich geändert hat", { size: 24, bold: true, color: soft, anchor: "middle" }));

// Zeichnung 5: openwashdata, zwei Repositorys und ein Board ----------------
// Die Organisation mit dem Repository data (Issues, keine Dateien) und dem
// Repository guluswm (ein Datenpaket mit eigenen Dateien und eigenen Issues).
// Darunter das Board der Organisation, das Issues als Karten in Spalten zeigt.
const owd = [];
const zettel = (x, y, a) => {
  owd.push(rect(x, y, 76, 46, { fill: white, fillStyle: "solid", angle: a, sw: 2.5 }));
  owd.push(text(x + 38, y + 11, "Issue", { size: 19, anchor: "middle", angle: a }));
};
const mappe = (x, name, unter) => {
  owd.push(line([[x, 110], [x, 88], [x + 90, 88], [x + 108, 110]], { sw: 3 }));
  owd.push(rect(x, 110, 290, 160, { sw: 3 }));
  owd.push(text(x + 18, 118, name, { size: 30, bold: true }));
  owd.push(text(x + 18, 156, unter, { size: 19, color: soft }));
};
owd.push(text(40, 8, "Organisation openwashdata", { size: 27, bold: true }));
owd.push(rect(20, 54, 760, 232, { sw: 3 }));
mappe(50, "data", "Issues, keine Dateien");
zettel(72, 200, -0.06); zettel(160, 208, 0.05); zettel(248, 198, -0.04);
mappe(460, "guluswm", "Dateien und eigene Issues");
for (const x of [480, 528, 576]) owd.push(rect(x, 198, 38, 54, { fill: pale, fillStyle: "solid", sw: 2 }));
zettel(650, 204, 0.05);
// die Pfeile zum Board
const pfeil = (x, o) => {
  owd.push(line([[x, 292], [x, 372]], { stroke: green, sw: 3, ...o }));
  owd.push(line([[x - 12, 360], [x, 374], [x + 12, 360]], { stroke: green, sw: 3 }));
};
pfeil(128, {});
owd.push(text(146, 300, "Issues als Karten", { size: 19, bold: true, color: green }));
pfeil(672, { dash: [9, 9] });
owd.push(text(654, 300, "können dazukommen", { size: 19, color: soft, anchor: "end" }));
// das Board
owd.push(text(400, 338, "Board «Dataset pipeline»", { size: 24, bold: true, anchor: "middle" }));
owd.push(rect(60, 380, 680, 170, { sw: 3 }));
["Idea", "Contacted", "In work", "In review", "Published"].forEach((name, i) => {
  const x = 60 + i * 136;
  if (i > 0) owd.push(line([[x, 380], [x, 550]], { sw: 2 }));
  owd.push(text(x + 68, 390, name, { size: 18, bold: true, anchor: "middle" }));
  const karten = [3, 1, 2, 1, 1][i];
  for (let k = 0; k < karten; k += 1) {
    owd.push(rect(x + 18, 426 + k * 38, 100, 28, { fill: yellow, fillStyle: "solid", sw: 2 }));
  }
});

// Schreiber ---------------------------------------------------------------
const gen = rough.generator();

function svgOf(shapes, w, h) {
  const parts = shapes.map((s) => {
    const o = {
      seed: s.seed, roughness: 1.3, bowing: 1.2,
      stroke: s.stroke || ink, strokeWidth: s.sw || 2,
      fill: s.fill, fillStyle: s.fillStyle || "hachure", hachureGap: 7, fillWeight: 1.5,
    };
    let body = "";
    if (s.t === "text") {
      body = `<text x="${s.x}" y="${s.y + s.size * 0.85}" font-family="${s.family || font}" font-size="${s.size}" font-weight="${s.bold ? 700 : 400}" fill="${s.color || ink}" text-anchor="${s.anchor || "start"}">${s.s}</text>`;
    } else {
      let d;
      if (s.t === "rect") d = gen.rectangle(s.x, s.y, s.w, s.h, o);
      if (s.t === "ellipse") d = gen.ellipse(s.cx, s.cy, s.w, s.h, o);
      if (s.t === "line") d = s.curve ? gen.curve(s.points, o) : gen.linearPath(s.points, o);
      for (const p of gen.toPaths(d)) {
        body += `<path d="${p.d}" stroke="${p.stroke}" stroke-width="${p.strokeWidth}" fill="${p.fill || "none"}"${s.dash ? ` stroke-dasharray="${s.dash.join(" ")}"` : ""} stroke-linecap="round" stroke-linejoin="round"/>`;
      }
    }
    if (s.angle) {
      const cx = s.t === "text" ? s.x : s.x + s.w / 2;
      const cy = s.t === "text" ? s.y + s.size / 2 : s.y + s.h / 2;
      body = `<g transform="rotate(${(s.angle * 180 / Math.PI).toFixed(2)} ${cx} ${cy})">${body}</g>`;
    }
    return body;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}" role="img">\n<rect width="${w}" height="${h}" fill="${white}"/>\n${parts.join("\n")}\n</svg>\n`;
}

function excalidrawOf(shapes) {
  const els = shapes.map((s, i) => {
    const n = i + 1;
    const base = {
      id: `el${n}`, angle: s.angle || 0, strokeColor: s.stroke || s.color || ink,
      backgroundColor: s.fill || "transparent", fillStyle: s.fillStyle || "hachure",
      strokeWidth: s.sw && s.sw > 2.4 ? 2 : 1, strokeStyle: "solid",
      roughness: 1, opacity: 100, groupIds: [], frameId: null, roundness: null,
      seed: 1000 + n, version: 1, versionNonce: 5000 + n, isDeleted: false,
      boundElements: null, updated: 1, link: null, locked: false,
    };
    if (s.t === "rect") return { ...base, type: "rectangle", x: s.x, y: s.y, width: s.w, height: s.h };
    if (s.t === "ellipse") return { ...base, type: "ellipse", x: s.cx - s.w / 2, y: s.cy - s.h / 2, width: s.w, height: s.h };
    if (s.t === "line") {
      const [x0, y0] = s.points[0];
      const pts = s.points.map(([x, y]) => [x - x0, y - y0]);
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      return {
        ...base, type: "line", x: x0, y: y0,
        width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys),
        points: pts, lastCommittedPoint: null, startBinding: null, endBinding: null,
        startArrowhead: null, endArrowhead: null,
      };
    }
    const width = s.s.length * s.size * 0.55, height = s.size * 1.25;
    return {
      ...base, type: "text", x: s.anchor === "middle" ? s.x - width / 2 : s.x, y: s.y, width, height,
      text: s.s, originalText: s.s, fontSize: s.size, fontFamily: 1,
      textAlign: s.anchor === "middle" ? "center" : "left", verticalAlign: "top",
      containerId: null, lineHeight: 1.25, backgroundColor: "transparent",
    };
  });
  return JSON.stringify({
    type: "excalidraw", version: 2, source: "gitklar",
    elements: els, appState: { viewBackgroundColor: white, gridSize: null }, files: {},
  }, null, 2);
}

// Jede Form bekommt ihren Zufallswert aus ihrer Stelle in der Liste,
// damit sie in jedem Aufbauschritt gleich gezeichnet ist.
ordner.forEach((s, i) => { s.seed = 200 + i * 7; });
ort.forEach((s, i) => { s.seed = 900 + i * 7; });
formular.forEach((s, i) => { s.seed = 1500 + i * 7; });
formate.forEach((s, i) => { s.seed = 2100 + i * 7; });
owd.forEach((s, i) => { s.seed = 2700 + i * 7; });

for (let step = 1; step <= 4; step += 1) {
  const shown = ordner.filter((s) => s.step <= step && !(s.until && step > s.until));
  fs.writeFileSync(path.join(out, `zeichnung-ordner-${step}.svg`), svgOf(shown, 800, 600));
}
fs.writeFileSync(path.join(out, "zeichnung-ordner.excalidraw"), excalidrawOf(ordner.filter((s) => !s.until)));
fs.writeFileSync(path.join(out, "zeichnung-ort.svg"), svgOf(ort, 800, 520));
fs.writeFileSync(path.join(out, "zeichnung-ort.excalidraw"), excalidrawOf(ort));
fs.writeFileSync(path.join(out, "zeichnung-formular.svg"), svgOf(formular, 800, 410));
fs.writeFileSync(path.join(out, "zeichnung-formular.excalidraw"), excalidrawOf(formular));
fs.writeFileSync(path.join(out, "zeichnung-formate.svg"), svgOf(formate, 800, 420));
fs.writeFileSync(path.join(out, "zeichnung-formate.excalidraw"), excalidrawOf(formate));
fs.writeFileSync(path.join(out, "zeichnung-openwashdata.svg"), svgOf(owd, 800, 570));
fs.writeFileSync(path.join(out, "zeichnung-openwashdata.excalidraw"), excalidrawOf(owd));
console.log("geschrieben");
