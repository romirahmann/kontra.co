import Header from "@/src/components/layouts/Header";

export default function Home() {
  return (
    <main className="container mx-auto max-w-full  py-2">
      {/* Header */}
      <header>
        <Header />
      </header>
      <section id="Navbar ">
        <nav className="bg-gray-800 text-white py-3 mb-6 text-sm">
          <div className="flex justify-center">
            <div className="flex gap-6 overflow-x-auto px-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap cursor-pointer hover:font-semibold"
                >
                  Category
                </span>
              ))}
            </div>
          </div>
        </nav>
      </section>
      {/* CATEGORY NAV */}

      {/* MAIN GRID */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:px-32">
        {/* LEFT COLUMN */}
        <div className="space-y-1 px-2">
          <div className="content1 border-2">
            <p>Content 1</p>
          </div>
          <div className="content1 border-2">
            <p>Content 1</p>
          </div>
        </div>

        {/* CENTER HERO */}
        <div className="">
          <div className="bg-gray-300 h-[420px] relative flex flex-col justify-end p-6">
            <span className="text-sm uppercase">Category</span>
            <h1 className="text-3xl font-bold leading-tight">HEADLINE</h1>
            <p className="text-sm mt-2">Lorem ipsum lorem ipsum lorem ipsum</p>
            <span className="text-xs mt-3">Date | Time</span>
          </div>
        </div>

        {/* RIGHT TRENDING */}
        <aside className=" space-y-4">
          <h2 className="font-bold text-lg">Trending :</h2>
          <h1>Right Column</h1>
        </aside>
      </section>
    </main>
  );
}
