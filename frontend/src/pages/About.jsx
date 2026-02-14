export default function About() {
  return (
    <div className="bg-slate-950 text-white min-h-screen px-6 py-16">

      {/* Header */}
      <section className="text-center mb-16">
        <h1 className="text-4xl font-bold text-cyan-400 mb-4">
          About ChronicleMap
        </h1>

        <p className="max-w-3xl mx-auto text-gray-400 text-lg">
          ChronicleMap is a participatory local history platform that empowers communities
          to preserve memories, stories, and historical materials by connecting them to
          real places on a map.
        </p>
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 mb-20">

        <div>
          <h2 className="text-2xl font-semibold mb-3 text-cyan-300">
            Our Mission
          </h2>

          <p className="text-gray-300 leading-relaxed">
            Local history is often lost when people move away, records disappear,
            or physical materials deteriorate. ChronicleMap helps protect this
            heritage by allowing anyone to contribute photos, documents, and
            stories tied to specific locations — creating a living digital archive.
          </p>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-3 text-cyan-300">
            Community Powered
          </h2>

          <p className="text-gray-300 leading-relaxed">
            Unlike traditional archives, ChronicleMap is built through collaboration.
            Residents, historians, educators, and visitors all play a role in preserving
            history through crowdsourced contributions and peer verification.
          </p>
        </div>

      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto mb-20">

        <h2 className="text-3xl text-center mb-10 text-cyan-400">
          What Makes ChronicleMap Different?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl mb-2 text-cyan-300">Geospatial Storytelling</h3>
            <p className="text-gray-400">
              Explore history through locations. Every photo, document, or story
              is mapped to real places, letting users discover the past by browsing neighborhoods.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl mb-2 text-cyan-300">Multimedia Archives</h3>
            <p className="text-gray-400">
              Combine images, documents, audio recordings, and personal stories
              to build rich historical records for each location.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl mb-2 text-cyan-300">Collaborative Curation</h3>
            <p className="text-gray-400">
              Community members and experts work together to verify submissions,
              add context, and create curated collections that tell meaningful stories.
            </p>
          </div>

        </div>
      </section>

      {/* Who it's for */}
      <section className="max-w-5xl mx-auto mb-20">

        <h2 className="text-3xl text-center mb-8 text-cyan-400">
          Who Is ChronicleMap For?
        </h2>

        <ul className="space-y-4 text-gray-300">

          <li>• Local residents sharing family memories</li>
          <li>• Historians and preservationists documenting heritage</li>
          <li>• Educators creating place-based learning experiences</li>
          <li>• Visitors exploring the hidden stories of cities and towns</li>

        </ul>

      </section>

      {/* Call to Action */}
      <section className="text-center">

        <h2 className="text-3xl mb-4">
          Help Preserve Your Community’s Story
        </h2>

        <p className="text-gray-400 mb-6">
          Every photo and memory matters. Join ChronicleMap and be part of
          building a living history.
        </p>

        <a
          href="/join"
          className="inline-block bg-cyan-400 text-black px-8 py-3 rounded hover:bg-cyan-500"
        >
          Join ChronicleMap
        </a>

      </section>

    </div>
  );
}
