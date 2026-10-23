import { readFile } from "node:fs/promises";
import { join } from "node:path";

let logoMarkDataUrl: string | null = null;

export async function getStoreFvLogoMarkDataUrl(): Promise<string> {
  if (logoMarkDataUrl) {
    return logoMarkDataUrl;
  }

  const buffer = await readFile(
    join(process.cwd(), "src/lib/brand/assets/store-fv-mark.png"),
  );
  logoMarkDataUrl = `data:image/png;base64,${buffer.toString("base64")}`;
  return logoMarkDataUrl;
}
