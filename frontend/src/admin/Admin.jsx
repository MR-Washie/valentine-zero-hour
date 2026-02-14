export default function Admin(){

const [items,setItems]=useState([]);

useEffect(()=>{
axios.get("http://localhost:5000/api/location")
.then(r=>setItems(r.data.filter(i=>!i.verified)));
},[]);

const verify=id=>{
axios.put(`http://localhost:5000/api/location/verify/${id}`)
.then(()=>window.location.reload());
};

return(
<div className="p-10 text-white">

<h2 className="text-3xl mb-6">Pending Submissions</h2>

{items.map(i=>(
<div key={i._id} className="bg-slate-900 p-4 mb-4 rounded">

<img src={i.image} className="w-40 mb-2"/>

<h3>{i.title}</h3>

<button onClick={()=>verify(i._id)}
className="bg-green-400 text-black px-4 py-1 mt-2 rounded">
Verify
</button>

</div>
))}

</div>
);
}
