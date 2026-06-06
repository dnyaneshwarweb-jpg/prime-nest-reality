export default function PropertySearch() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          Find Your Dream Property
        </h2>

        <div className="grid md:grid-cols-4 gap-4">

          <input
            placeholder="Location"
            className="bg-white/5 border border-white/10 rounded-xl p-4"
          />

          <input
            placeholder="Budget"
            className="bg-white/5 border border-white/10 rounded-xl p-4"
          />

          <input
            placeholder="Property Type"
            className="bg-white/5 border border-white/10 rounded-xl p-4"
          />

          <button className="bg-white text-black rounded-xl p-4 font-semibold">
            Search
          </button>

        </div>
      </div>
    </section>
  );
}