import { attars } from "../../data/perfumes";
import Image from "next/image";
import { notFound } from "next/navigation";

export default function AttarDetail({ params }: { params: { id: string } }) {
  const product = attars.find((a) => a.id === params.id);

  if (!product) return notFound();

  return (
    <section className="min-h-screen bg-[#0e0e0e] text-white py-20 px-6 md:px-16">
      <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* Left - Image */}
        <div className="relative w-full h-[500px] rounded-3xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-3xl"
          />
        </div>

        {/* Right - Info */}
        <div className="flex flex-col justify-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-amber-300 to-blue-400 bg-clip-text text-transparent">
            {product.name}
          </h1>
          <p className="text-gray-300 mb-6 text-lg">{product.description}</p>
          <p className="text-amber-400 font-semibold text-xl mb-10">
            {product.price}
          </p>

          {/* Notes */}
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-amber-300 mb-2">
                Top Notes
              </h3>
              <p className="text-gray-400">{product.notes.top.join(", ")}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-amber-300 mb-2">
                Heart Notes
              </h3>
              <p className="text-gray-400">{product.notes.heart.join(", ")}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-amber-300 mb-2">
                Base Notes
              </h3>
              <p className="text-gray-400">{product.notes.base.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
