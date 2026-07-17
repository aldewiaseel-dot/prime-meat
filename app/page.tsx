import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section
        className="relative flex min-h-screen items-center overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=2000&q=85')",
        }}
      >
        <div className="absolute inset-0 bg-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

        <nav className="absolute left-0 top-0 z-20 flex w-full items-center justify-between px-6 py-6 md:px-12">
          <h2 className="text-xl font-bold uppercase tracking-[0.25em]">
            Prime Meat
          </h2>

          <button className="rounded-full border border-white/30 bg-white/10 px-5 py-2 text-sm font-medium backdrop-blur-md transition hover:bg-white hover:text-black">
            Cart
          </button>
        </nav>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-20 md:px-12">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-red-400">
              Premium Jordanian Meat
            </p>

            <h1 className="text-5xl font-bold leading-tight sm:text-6xl md:text-6xl">
              Exceptional Meat ,
              <span className="block text-stone-300">
                Prepared Your Way.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-stone-300 md:text-lg">
              Premium local meat, carefully selected, professionally prepared,
              and delivered fresh directly to your door.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
             <Link
  href="/products"
  className="rounded-full bg-red-700 px-8 py-4 text-center font-semibold transition duration-300 hover:bg-red-600"
>
  View Products
</Link>

        
            </div>

            <div className="mt-12 grid max-w-3xl gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-lg font-semibold">Premium Quality</p>
                <p className="mt-2 text-sm text-stone-300">
                  Carefully selected local meat
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-lg font-semibold">Custom Preparation</p>
                <p className="mt-2 text-sm text-stone-300">
                  Cut and prepared to your preference
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md">
                <p className="text-lg font-semibold">Fresh Delivery</p>
                <p className="mt-2 text-sm text-stone-300">
                  Delivered fresh across Amman
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
