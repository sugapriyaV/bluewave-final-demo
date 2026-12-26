"use client";
import {motion} from "framer-motion";
import {byN} from "@/lib/gallery";
import {opt} from "@/lib/img";

/* Stock photos (Unsplash). An admin upload replaces them; a local photo shows if one fails to load. */
const EVENTS: [string, string[]][] = [
  ["Wedding Celebration", ["1511285560929-80b456fea0bc"]],
  ["Receptions", ["1519167758481-83f550bb49b3"]],
  ["Birthday Celebration", ["1530103862676-de8c9debad1d", "1464349153735-7db50ed83c84", "1513151233558-d860c5398176"]],
  ["Friends Meetup", ["1523301343968-6a6ebf63c672", "1478131143081-80f7f84ca84d", "1504280390367-361c6d9f38f4"]],
  ["Shootings", ["1485846234645-a62644f84728"]],
  ["DJ Parties", ["1516450360452-9312f5e86fc7", "1492684223066-81342ee5ff30"]],
  ["Corporate Events", ["1511578314322-379afb476865", "1540575467063-178a50c2df87"]],
];
const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=900&q=85`;

export default function Moments({images}: {images: Record<string, string>}) {
  return (
    <section className="mx-auto mt-20 max-w-7xl px-4 md:px-5">
      <h2 className="text-3xl font-semibold md:text-4xl">Where Moments Become Memories</h2>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {EVENTS.map(([name, ids], i) => (
          <motion.li initial={{opacity: 0, y: 40}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} transition={{delay: i * .1}} key={name} className="relative w-[calc(50%-6px)] overflow-hidden rounded-xl last:w-full md:w-[calc(25%-9px)] md:last:w-[calc(25%-9px)]">
            <img src={images[`event_${i + 1}`] ? opt(images[`event_${i + 1}`], 1080) : photo(ids[0])} data-try="0" onError={(e) => { const el = e.currentTarget; const n = Number(el.dataset.try || 0) + 1; el.dataset.try = String(n); if (ids[n]) { el.src = photo(ids[n]); } else { el.onerror = null; el.src = byN(i + 3); } }} alt={`${name} at Blue Waves Villas`} loading="lazy" className="h-60 w-full object-cover transition duration-500 hover:scale-105" />
            <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 pb-4 pt-12 text-center text-sm font-semibold text-white">{name}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
