import {useEffect,useState} from "react"
import api from "../../api/api"
import {toast} from "react-toastify"

export default function StoreList(){

const [stores,setStores]=useState([])

useEffect(()=>{
loadStores()
},[])

const loadStores=async()=>{
const res=await api.get("/stores")
setStores(res.data)
}

const deleteStore=async(id)=>{

if(!confirm("Delete this store?")) return

await api.delete(`/stores/${id}`)

toast.success("Store deleted")

loadStores()

}

return(

<table className="w-full bg-white shadow rounded">

<thead className="bg-gray-200">

<tr>

<th className="p-3">Name</th>
<th>Address</th>
<th>Phone</th>
<th>Category</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{stores.map(s=>(

<tr key={s.id} className="border-t">

<td className="p-3">{s.name}</td>
<td>{s.address}</td>
<td>{s.phone}</td>
<td>{s.category}</td>

<td>

<button
onClick={()=>deleteStore(s.id)}
className="bg-red-500 text-white px-3 py-1 rounded"
>

Delete

</button>

</td>

</tr>

))}

</tbody>

</table>

)

}