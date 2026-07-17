"use client";

import Link from "next/link";
import { useCart } from "@/app/context/cartcontext";
import { useParams, useRouter } from "next/navigation";
const products = [
  {
    id: 1,
    name: "Lamb Shoulder",
    price: "18 JOD/kg",
    description:
      "Premium lamb shoulder, ideal for slow cooking, roasting, and family meals.",
    image:
      "https://gridironmeat.co.uk/wp-content/uploads/2025/07/Whole-Lamb-Shoulder.jpg",
  },
  {
    id: 2,
    name: "Lamb Leg",
    price: "20 JOD/kg",
    description:
      "Fresh and tender lamb leg, perfect for roasting and special occasions.",
    image:
      "https://www.themeatman.co.uk/cdn/shop/products/leg-of-lamb.jpg?v=1631623998",
  },
  {
    id: 3,
    name: "Lamb Chops",
    price: "24 JOD/kg",
    description:
      "Premium lamb chops with excellent tenderness, ideal for grilling or pan-searing.",
    image:
      "https://billydoemeats.com/cdn/shop/files/IMG-3826.jpg?v=1713391281",
  },
  {
    id: 4,
    name: "Beef Steak",
    price: "28 JOD/kg",
    description:
      "Tender premium beef steak selected for its rich flavor and excellent texture.",
    image:
      "https://freezedrywholesalers.com/cdn/shop/products/Sirloin-Steak_900x.jpg?v=1598760827",
  },
  {
    id: 5,
    name: "Beef Ribs",
    price: "22 JOD/kg",
    description:
      "Flavorful beef ribs, perfect for slow cooking, roasting, smoking, or barbecue.",
    image:
      "https://normanhotel.com.au/wp-content/uploads/2021/12/Beef-Short-Ribs-1030x685.jpg",
  },
  {
    id: 6,
    name: "Minced Beef",
    price: "14 JOD/kg",
    description:
      "Freshly minced premium beef, suitable for burgers, kofta, sauces, and everyday meals.",
    image:
      "https://images.immediate.co.uk/production/volatile/sites/30/2024/05/Minced-beef-3e9b3c5.jpg",
  },
  {
    id: 7,
    name: "Raw Kofta",
    price: "16 JOD/kg",
    description:
      "Fresh raw kofta prepared with quality meat and a carefully balanced seasoning blend.",
    image:
      "https://i0.wp.com/www.meatstoryfresh.ae/wp-content/uploads/2023/08/kofta-raw.jpeg",
  },
  {
    id: 8,
    name: "Sujuk",
    price: "17 JOD/kg",
    description:
      "Fresh sujuk with bold spices and rich flavor, ready for grilling or pan cooking.",
    image:
      "https://www.qualityfood.ae/cdn/shop/files/Screenshot_5_2f56fd4b-4682-4dbd-835d-97bf0ee0a33a_1200x1200.jpg?v=1705059682",
  },
];

export default function ProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(params.id)
  );

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold">Product Not Found</h1>

          <Link
            href="/products"
            className="mt-6 inline-block rounded-full bg-red-700 px-8 py-4 font-semibold"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/products"
          className="mb-10 inline-block text-sm text-neutral-400 transition hover:text-white"
        >
          ← Back to Products
        </Link>

        <section className="grid overflow-hidden rounded-3xl border border-neutral-800 bg-neutral-900 shadow-2xl lg:grid-cols-2">
          <div className="min-h-[420px] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="h-full min-h-[420px] w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-red-600">
              Prime Meat
            </p>

            <h1 className="text-4xl font-bold md:text-5xl">
              {product.name}
            </h1>

            <p className="mt-5 text-2xl font-bold text-red-600">
              {product.price}
            </p>

            <p className="mt-6 leading-8 text-neutral-300">
              {product.description}
            </p>

            <div className="mt-8">
              <label
                htmlFor="weight"
                className="mb-3 block text-sm font-semibold"
              >
                Select Weight
              </label>

              <select
                id="weight"
                defaultValue="1 kg"
                className="w-full rounded-xl border border-neutral-700 bg-neutral-950 px-4 py-4 text-white outline-none transition focus:border-red-600"
              >
                <option value="500 g">500 g</option>
                <option value="1 kg">1 kg</option>
                <option value="1.5 kg">1.5 kg</option>
                <option value="2 kg">2 kg</option>
              </select>
            </div>
<button
  type="button"
  onClick={() => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
    });

    router.push("/cart");
  }}
  className="mt-6 rounded-full bg-red-700 px-8 py-4 font-semibold transition hover:bg-red-600"
>
  Add to Cart
</button>

            <div className="mt-6 border-t border-neutral-800 pt-6">
              <p className="text-sm text-neutral-400">
                Freshly prepared and packed in our premium kraft packaging.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}