import axios from "axios";
import { useEffect, useState } from "react";

export default function Timeline() {
  const [data,setData]=useState([]);

  useEffect(()=>{
    axios.get("http://localhost:5000/api/location")
      .then(res=>setData(res.data.sort((a,b)=>a.year-b.year)));
  },[]);

  return (
    <div className="p-10 text-white">
      <h2 className="text-3xl mb-6">Timeline</h2>

      {data.map(i=>(
        <div key={i._id} className="border-l-2 border-cyan-400 pl-4 mb-6">
          <h3 className="text-cyan-400">{i.year}</h3>
          <p className="font-semibold">{i.title}</p>
          <p className="text-gray-400">{i.description}</p>
        </div>
      ))}
    </div>
  );
}
