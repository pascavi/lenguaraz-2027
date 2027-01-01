import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DOMParser, XMLSerializer, type Element } from "@xmldom/xmldom";
import sharp from "sharp";
import { PROGRAM_2027 } from "../src/content/program-2027";

type Session = (typeof PROGRAM_2027)[number]["sessions"][number] & { host?: string };

const promoDir = join(__dirname, "..", "promo");
const templates = {
	"promo.svg": readFileSync(join(__dirname, "promo.svg"), "utf8"),
	"promo_single.svg": readFileSync(join(__dirname, "promo_single.svg"), "utf8")
};
const windowsInkscape = join(process.env.ProgramFiles ?? "C:\\Program Files", "Inkscape", "bin", "inkscape.com");
const inkscapeCli = process.platform === "win32" && existsSync(windowsInkscape) ? windowsInkscape : "inkscape";
const svg = "http://www.w3.org/2000/svg";
const placeholderPortrait = Buffer.from(`<svg xmlns="${svg}" width="1000" height="1000" viewBox="0 0 100 100">
	<rect width="100" height="100" fill="#ddd"/>
	<circle cx="50" cy="36" r="20" fill="#777"/>
	<path d="M10 100a40 38 0 0 1 80 0Z" fill="#777"/>
</svg>`);
const inkscape = "http://www.inkscape.org/namespaces/inkscape";
const sodipodi = "http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd";

const singleSlot = { image: "image1-2", group: "g40", label: "tspan9-0", bounds: {} };
// Override portrait bounds in each double portrait's local clip coordinates.
const doubleSlots = [
	{ image: "image1-3", group: "g39", label: "tspan9", bounds: { x: 17, y: -26, width: 142, height: 141 } },
	{ image: "image1-6", group: "g40", label: "tspan9-0", bounds: { x: 116, y: 42, width: 139, height: 141 } }
];

function wrap(text: string, limit: number) {
	const lines: string[] = [];
	for (const word of text.split(/\s+/)) {
		const last = lines.at(-1);
		if (!last || last.length + word.length + 1 > limit) lines.push(word);
		else lines[lines.length - 1] += ` ${word}`;
	}
	return lines;
}

function setLines(text: Element, lines: string[], x: number, y: number, size: number, anchor: "start" | "end", weight: number) {
	text.textContent = "";
	text.setAttribute("x", String(x));
	text.setAttribute("y", String(y));
	text.setAttribute("style", `font:${weight} ${size}px Poppins;text-anchor:${anchor};line-height:1.3`);
	for (const [index, line] of lines.entries()) {
		const row = text.ownerDocument.createElementNS(svg, "tspan");
		row.setAttribute("x", String(x));
		row.setAttribute("y", String(y + index * size * 1.3));
		row.setAttributeNS(sodipodi, "sodipodi:role", "line");
		row.textContent = line;
		text.appendChild(row);
	}
}

async function generate(date: string, { time, title, speakers, host, teaser, place }: Session) {
	const single = speakers.length === 1;
	const template = single ? "promo_single.svg" : "promo.svg";
	const slots = single ? [singleSlot] : doubleSlots;
	if (speakers.length > slots.length) throw new Error(`Not enough portrait slots for ${title}`);
	const name = `promo-${date.toLowerCase().replace(" ", "-")}-${time.replace(":", "")}`;
	const doc = new DOMParser().parseFromString(templates[template], "image/svg+xml");
	function field(id: string) {
		const element = doc.getElementById(id);
		if (!element) throw new Error(`Missing #${id} in ${template}`);
		return element;
	}

	const layer = field("layer1");
	layer.removeChild(field("image1")); // Hidden sample behind the background.
	field("svg1").setAttributeNS(sodipodi, "sodipodi:docname", `${name}.svg`);
	field("svg1").setAttributeNS(inkscape, "inkscape:export-filename", `${name}.png`);
	field("tspan3").textContent = `${date}. ${time}h`;
	field("tspan3-4").textContent = place.length < 8 ? `${place}, Murcia` : place;
	field("tspan99").textContent = host ? `Modera: ${host}` : "";
	if (!host) {
		const footer = field("g42");
		// Align the last speaker with the unused moderator baseline.
		footer.setAttribute("transform", `${footer.getAttribute("transform")} translate(0, 11.69)`);
	}
	field("g12-3").removeAttribute("transform");
	const lines = wrap(`${title}`, 26);
	setLines(field("text4-6"), lines, 272.9, 62, lines.length > 2 ? 8 : 9.5, "end", 600);

	for (const [index, slot] of slots.entries()) {
		const image = field(slot.image);
		const speaker = speakers[index];
		if (!speaker) {
			layer.removeChild(image);
			field("g42").removeChild(field(slot.group));
			continue;
		}
		field(slot.label).textContent = speaker.name;
		const portraitPath = join(__dirname, "..", "public", "images", speaker.picture);
		const hasPortrait = existsSync(portraitPath);
		if (!hasPortrait) console.warn(`${name}: missing ${speaker.picture}; using a placeholder for ${speaker.name}.`);
		const photo = await sharp(hasPortrait ? portraitPath : placeholderPortrait)
			.autoOrient()
			.grayscale()
			.jpeg({ quality: 95 })
			.toBuffer();
		image.removeAttributeNS(inkscape, "export-filename");
		image.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", `data:image/jpeg;base64,${photo.toString("base64")}`);
		for (const [key, value] of Object.entries(slot.bounds)) image.setAttribute(key, String(value));
		image.setAttribute("preserveAspectRatio", "xMidYMid slice");
	}

	if (!speakers.length) {
		layer.removeChild(field("path38-1-5-8-5-8-7-5-2"));
		const text = doc.createElementNS(svg, "text");
		text.setAttribute("id", "teaser");
		setLines(text, wrap(teaser, 40), 28, 135, 9, "start", 400);
		layer.appendChild(text);
	}

	writeFileSync(join(promoDir, `${name}.svg`), new XMLSerializer().serializeToString(doc));
	execFileSync(inkscapeCli, [`${name}.svg`, `--export-filename=${name}.png`, "--export-area-page", "--export-dpi=120"], {
		cwd: promoDir,
		stdio: "inherit"
	});
	process.stdout.write(`${name}.svg, ${name}.png\n`);
}

async function main() {
	mkdirSync(promoDir, { recursive: true });
	for (const { date, sessions } of PROGRAM_2027) {
		for (const session of sessions) await generate(date, session);
	}
}

void main();
