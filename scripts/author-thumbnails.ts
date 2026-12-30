import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { AUTHORS_2027 } from "../src/content/authors-2027";

const imagesDir = join(__dirname, "..", "public", "images");
const authorsDir = join(imagesDir, "authors");

async function main() {
	await mkdir(authorsDir, { recursive: true });
	for (const { image } of AUTHORS_2027) {
		await sharp(join(imagesDir, image))
			.autoOrient()
			.resize(300, 300, { fit: "cover" })
			.jpeg({ quality: 90 })
			.toFile(join(authorsDir, image));
		process.stdout.write(`${image}\n`);
	}
}

void main();
