import Carts from "./components/carts";
import ProductPage from "./components/ProductsPage";
import UserDetails from "./components/User-details";
import {BrowserRouter , Route , Routes} from "react-router-dom"
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = () => {
  return ( 
    <>
    {/* <UserDetails/> */}
    <ToastContainer />
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<ProductPage/>}/>
      <Route path="/carts/:id?" element={<Carts/>}/>
    </Routes>
    </BrowserRouter>
    
    </>
   );
}
 
export default App;