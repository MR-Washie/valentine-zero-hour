import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-slate-950 text-white min-h-screen">

      {/* Hero Section */}
      <section className="text-center py-24 px-6">
        <h1 className="text-5xl font-bold text-cyan-400 mb-6">
          ChronicleMap
        </h1>

        <p className="max-w-2xl mx-auto text-gray-300 text-lg">
          Preserve your community’s history by sharing stories, photos, and memories —
          all connected to real places on a map.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link to="/explore" className="bg-cyan-400 text-black px-6 py-2 rounded">
            Explore Map
          </Link>

          <Link to="/upload" className="border border-cyan-400 px-6 py-2 rounded">
            Contribute History
          </Link>
        </div>
      </section>

      {/* About */}
      <section className="px-12 py-16">
        <h2 className="text-3xl font-semibold mb-4">What is ChronicleMap?</h2>

        <p className="text-gray-300 max-w-3xl">
          ChronicleMap is a participatory local history archive. Community members upload
          historical materials and connect them to locations, creating a living map of memories.
        </p>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 px-12 py-16">

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl text-cyan-400 mb-2">Crowdsourced History</h3>
          <p className="text-gray-300">
            Upload photos, documents, audio stories and artifacts.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl text-cyan-400 mb-2">Map Exploration</h3>
          <p className="text-gray-300">
            Discover history by clicking locations on an interactive map.
          </p>
        </div>

        <div className="bg-slate-900 p-6 rounded-xl">
          <h3 className="text-xl text-cyan-400 mb-2">Timeline Stories</h3>
          <p className="text-gray-300">
            Travel through time with layered historical records.
          </p>
        </div>

      </section>

      {/* CTA */}
      <section className="text-center py-20">
        <h2 className="text-3xl mb-4">Help Save Local History</h2>

        <p className="text-gray-400 mb-6">
          Every photo and story matters. Start contributing today.
        </p>

        <Link to="/join" className="bg-cyan-400 text-black px-8 py-3 rounded">
          Join the Community
        </Link>
      </section>

    </div>
  );
}
