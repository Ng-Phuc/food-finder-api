import {Link} from "react-router-dom"

export default function Sidebar(){

return(

<div className="w-60 bg-gray-900 text-white p-5">

<h1 className="text-2xl font-bold mb-6">
Food Admin
</h1>

<nav className="space-y-3">

<Link to="/" className="block hover:text-yellow-400">
Dashboard
</Link>

<Link to="/stores" className="block hover:text-yellow-400">
Stores
</Link>

<Link to="/categories" className="block hover:text-yellow-400">
Categories
</Link>

</nav>

</div>

)

}