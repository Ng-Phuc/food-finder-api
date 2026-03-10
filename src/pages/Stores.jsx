import StoreForm from "../components/stores/StoreForm"
import StoreList from "../components/stores/StoreList"

export default function Stores(){

return(

<div>

<h1 className="text-2xl font-bold mb-6">
Manage Stores
</h1>

<StoreForm/>

<StoreList/>

</div>

)

}