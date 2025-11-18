import { attars } from "../data/perfumes";
import Link from "next/link";
import Image from "next/image";

export default function AttarPage() {
  return (
    <section className="min-h-screen bg-[#111] text-white py-20 px-6 md:px-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-amber-300 to-blue-400 bg-clip-text text-transparent">
        Our Attars
      </h1>

      <div className="grid gap-10 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 max-w-6xl mx-auto">
        {attars.map((item) => (
          <Link
            href={`/attar/${item.id}`}
            key={item.id}
            className="group bg-stone-900 rounded-2xl p-6 hover:bg-stone-800 transition overflow-hidden relative"
          >
            <div className="relative w-full h-80 overflow-hidden rounded-xl">
              <Image
                src={item.image}
                alt={item.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="mt-6 text-center">
              <h2 className="text-2xl font-semibold">{item.name}</h2>
              <p className="text-gray-400 text-sm mt-2">{item.description}</p>
              <p className="text-amber-300 font-semibold mt-3">{item.price}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
