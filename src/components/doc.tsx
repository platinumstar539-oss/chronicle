import { Collage } from "./art";
import { Banner } from "./banner";
export function Doc({ title, image, items }: { title: string; image: string; items: string[][] }) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-8">
      <Banner name={image} />
      <h1 className="mt-6 font-display text-6xl">{title}</h1>
      <Collage />
      {items.map(([head, text]) => (
        <section key={head} className="card mt-6"><h2 className="font-display text-3xl text-accent">{head}</h2><p className="mt-2 whitespace-pre-line">{text}</p></section>
      ))}
    </main>
  );
}
