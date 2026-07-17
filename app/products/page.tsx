import Link from "next/link";

const products = [
  {
    id: 1,
    name: "Lamb Shoulder",
    price: "18 JOD/kg",
    image:
      "https://gridironmeat.co.uk/wp-content/uploads/2025/07/Whole-Lamb-Shoulder.jpg",
  },
  {
    id: 2,
    name: "Lamb Leg",
    price: "20 JOD/kg",
    image:
      "https://www.themeatman.co.uk/cdn/shop/products/leg-of-lamb.jpg?v=1631623998",
  },
  {
    id: 3,
    name: "Lamb Chops",
    price: "24 JOD/kg",
    image:
      "https://billydoemeats.com/cdn/shop/files/IMG-3826.jpg?v=1713391281",
  },
  {
    id: 4,
    name: "Beef Steak",
    price: "28 JOD/kg",
    image:
      "https://freezedrywholesalers.com/cdn/shop/products/Sirloin-Steak_900x.jpg?v=1598760827",
  },
  {
    id: 5,
    name: "Beef Ribs",
    price: "22 JOD/kg",
    image:
      "https://normanhotel.com.au/wp-content/uploads/2021/12/Beef-Short-Ribs-1030x685.jpg",
  },
  {
    id: 6,
    name: "Minced Beef",
    price: "14 JOD/kg",
    image:
      "https://images.immediate.co.uk/production/volatile/sites/30/2024/05/Minced-beef-3e9b3c5.jpg",
  },
  {
    id: 7,
    name: "Raw Kofta",
    price: "16 JOD/kg",
    image:
      "https://i0.wp.com/www.meatstoryfresh.ae/wp-content/uploads/2023/08/kofta-raw.jpeg",
  },
  {
    id: 8,
    name: "Sujuk",
    price: "17 JOD/kg",
    image:
      "https://www.qualityfood.ae/cdn/shop/files/Screenshot_5_2f56fd4b-4682-4dbd-835d-97bf0ee0a33a_1200x1200.jpg?v=1705059682",
  },
];

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-neutral-400 hover:text-white"
        >
          ← Back to Home
        </Link>

        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-red-600">
            Prime Meat
          </p>

          <h1 className="text-4xl font-bold md:text-6xl">
            Our Premium Cuts
          </h1>

          <p className="mt-4 max-w-2xl text-neutral-400">
            Select a product to view its details, price, and preparation
            options.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 transition duration-300 hover:-translate-y-2 hover:border-red-700"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold">{product.name}</h2>

                <p className="mt-2 text-lg font-semibold text-red-600">
                  {product.price}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm text-neutral-400">
                    View Product
                  </span>

                  <span className="text-xl text-red-600">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}