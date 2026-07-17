"use client";

import Link from "next/link";
import { useCart } from "@/app/context/cartcontext";

export default function CartPage() {
  const { cart } = useCart();

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/products"
          className="mb-8 inline-block text-neutral-400 hover:text-white"
        >
          ← Back to Products
        </Link>

        <h1 className="text-4xl font-bold">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-neutral-800 bg-neutral-900 p-10 text-center">
            <p className="text-xl text-neutral-400">
              Your cart is currently empty.
            </p>

            <Link
              href="/products"
              className="mt-6 inline-block rounded-full bg-red-700 px-8 py-4 font-semibold hover:bg-red-600"
            >
              View Products
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-5">
            {cart.map((product, index) => (
              <div
                key={`${product.id}-${index}`}
                className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900 p-6"
              >
                <div>
                  <h2 className="text-xl font-bold">
                    {product.name}
                  </h2>

                  <p className="mt-2 font-semibold text-red-600">
                    {product.price}
                  </p>
                </div>

                <span className="rounded-full bg-neutral-800 px-4 py-2 text-sm text-neutral-300">
                  Added
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}