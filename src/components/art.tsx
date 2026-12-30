import { existsSync } from "node:fs";
import { join } from "node:path";
export const art = (slug: string) => ["gif", "png", "jpg", "webp"].map((e) => `/personagens/${slug}.${e}`).find((p) => existsSync(join(process.cwd(), "public", p)));
export function Collage() {
  return (
    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {["zanka", "amo", "jabber", "eishia"].map((s, i) => art(s) && <img key={s} src={art(s)} alt={s} className={`aspect-[3/4] w-full border-4 border-ink object-cover ${i % 2 ? "rotate-2" : "-rotate-2"}`} />)}
    </div>
  );
}
