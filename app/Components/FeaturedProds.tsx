import Image from "next/image";

const featuredAttars = [
  { name: "Saffron Noir", imgSrc: "/products/attar1.jpg", price: "$120" },
  { name: "Oud Royale", imgSrc: "/products/attar2.jpg", price: "$140" },
  { name: "Amber Veil", imgSrc: "/products/attar3.jpg", price: "$110" },
  { name: "Rose Mystique", imgSrc: "/products/attar4.jpg", price: "$130" },
];

export default function FeaturedProducts() {
  return (
    <section className="py-24 bg-[#1A1A1A] text-white px-6 md:px-12">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#FFC66B]">
            Featured Attars
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Handpicked scents that define the essence of Attarnation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {featuredAttars.map((attar, i) => (
            <div
              key={i}
              className="bg-[#262626] rounded-2xl overflow-hidden shadow-lg hover:scale-105 transition-transform border border-[#333]"
            >
              <div className="relative w-full h-64">
                <Image
                  src={attar.imgSrc}
                  alt={attar.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 text-center space-y-1">
                <h3 className="font-semibold text-lg text-[#FFC66B]">{attar.name}</h3>
                <p className="text-gray-300">{attar.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
