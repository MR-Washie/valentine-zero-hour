import { useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";

function FlyTo({ position }) {
  const map = useMap();
  if (position) map.flyTo(position, 13);
  return null;
}

export default function Upload() {
  const [place, setPlace] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [position, setPosition] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");

  // 🔍 Autocomplete using OpenStreetMap Nominatim
  const searchPlace = async (q) => {
    setPlace(q);
    if (q.length < 3) return;

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${q}`
    );
    const data = await res.json();
    setSuggestions(data.slice(0, 5));
  };

  const selectPlace = (p) => {
    setPlace(p.display_name);
    setPosition([p.lat, p.lon]);
    setSuggestions([]);
  };

  const handleFile = (f) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const submit = async () => {
    if (!place || !description || !file || !position) {
      setError("All fields are required!");
      return;
    }

    const form = new FormData();
    form.append("place", place);
    form.append("description", description);
    form.append("lat", position[0]);
    form.append("lng", position[1]);
    form.append("file", file);

    await axios.post("http://localhost:5000/api/location", form);

    alert("Submitted for review!");
  };

  return (
    <div className="bg-slate-950 min-h-screen text-white p-4">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">

        {/* FORM */}
        <div className="bg-slate-900 p-6 rounded-xl">

          <h2 className="text-2xl text-cyan-400 mb-4">Contribute History</h2>

          {error && <p className="text-red-400 mb-3">{error}</p>}

          {/* Place */}
          <input
            value={place}
            onChange={(e) => searchPlace(e.target.value)}
            placeholder="Search place..."
            className="w-full p-2 mb-2 bg-slate-800 rounded"
          />

          {/* Suggestions */}
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => selectPlace(s)}
              className="bg-slate-800 p-2 cursor-pointer hover:bg-slate-700"
            >
              {s.display_name}
            </div>
          ))}

          {/* Description */}
          <textarea
            rows="3"
            placeholder="Description"
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 mt-3 bg-slate-800 rounded"
          />

          {/* Custom Upload */}
          <div className="border-2 border-dashed border-cyan-400 rounded p-4 mt-4 text-center">
            <input
              type="file"
              id="file"
              className="hidden"
              accept="image/*,audio/*,video/*,.pdf,.doc,.docx"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <label htmlFor="file" className="cursor-pointer text-gray-400">
              Click to upload photo / audio / video / document
            </label>
          </div>

          {/* Preview */}
          {preview && (
            <div className="mt-4">
              {file.type.startsWith("image") && <img src={preview} className="w-full rounded" />}
              {file.type.startsWith("video") && <video src={preview} controls />}
              {file.type.startsWith("audio") && <audio src={preview} controls />}
              {!file.type.startsWith("image") &&
                !file.type.startsWith("video") &&
                !file.type.startsWith("audio") && (
                  <p className="text-green-400">{file.name}</p>
                )}
            </div>
          )}

          <button
            onClick={submit}
            className="w-full bg-cyan-400 text-black py-2 rounded mt-5"
          >
            Submit
          </button>
        </div>

        {/* MAP */}
        <div className="h-[400px] md:h-auto rounded overflow-hidden">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            className="h-full w-full"
            whenCreated={(map) =>
              map.on("click", (e) => setPosition([e.latlng.lat, e.latlng.lng]))
            }
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

            <FlyTo position={position} />

            {position && <Marker position={position} />}
          </MapContainer>

          <p className="text-center text-gray-400 text-sm mt-2">
            Tap map to adjust exact location
          </p>
        </div>

      </div>
    </div>
  );
}
