import { existsSync } from "node:fs";
import { join } from "node:path";
export function Banner({ name }: { name: string }) {
  const file = ["jpg", "png", "webp"].map((e) => `${name}.${e}`).find((f) => existsSync(join(process.cwd(), "public/imagens", f)));
  return file ? <img src={`/imagens/${file}`} alt="" className="torn mt-4 h-56 w-full object-cover sm:h-80" /> : null;
}
