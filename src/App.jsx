import {BrowserRouter,Routes,Route} from "react-router-dom"
import Layout from "./components/Layout"
import Dashboard from "./pages/Dashboard"
import Stores from "./pages/Stores"

function App(){

return(

<BrowserRouter>

<Layout>

<Routes>

<Route path="/" element={<Dashboard/>}/>
<Route path="/stores" element={<Stores/>}/>

</Routes>

</Layout>

</BrowserRouter>

)

}

export default App