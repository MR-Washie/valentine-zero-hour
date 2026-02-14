import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import axios from "axios";
import { useEffect, useState } from "react";

export default function Explore() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/api/location")
      .then(res => setItems(res.data));
  }, []);

  return (
    <div className="h-screen">
      <MapContainer center={[20.5937, 78.9629]} zoom={5} className="h-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {items.map(i => (
          <Marker key={i._id} position={[i.lat, i.lng]}>
            <Popup>
              <h3 className="font-bold">{i.title}</h3>
              <p>{i.description}</p>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

