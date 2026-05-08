import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { FiShoppingCart } from "react-icons/fi";
import { FiFilter } from "react-icons/fi";
import { MdFilterList } from "react-icons/md";
import { MdShoppingCart } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { MdAdd } from "react-icons/md";
const ProductPage = () => {
    let [products, setProducts] = useState([]);
    let [loading, setLoading] = useState(true);
    let [Error, setError] = useState(null);
    let [search, setSearch] = useState("")
    let [category, setCategory] = useState("all");
    let [minPrice, setMinPrice] = useState(0);
    let [maxPrice, setMaxPrice] = useState(10000);
    let [rating, setRating] = useState(0);
    let [sort, setSort] = useState("");
    let [showfilter,setShowfilter] =useState(false)
  


    // PAGINATION 

    let [currentpage,setCurrentpage] = useState(1)

    let itemsperpage =  4 ; 

      let navigate = useNavigate()


    useEffect(() => {
        axios
            .get("https://dummyjson.com/products")
            .then((res) => {
                setProducts(res.data.products);
                setLoading(false);
            })
            .catch((e) => {
                setError(e);
                setLoading(false);
            });
    }, []);

    if (loading) return <h2 className="text-blue-600 text-center py-60 text-5xl">Loading...</h2>;
    if (Error) return <h2 className="text-red-600 text-center py-60 text-5xl">Failed to fetach</h2>;

    // filter products 

    let filteredProducts = products
        .filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase())
        )
        .filter((product) =>
            category === "all" ? true : product.category === category
        )
        .filter((product) =>
            product.price >= minPrice && product.price <= maxPrice
        )
        .filter((product) =>
            rating === 0 ? true : product.rating >= rating
        )
        .sort((a, b) => {
            if (sort === "low-high") return a.price - b.price;
            if (sort === "high-low") return b.price - a.price;
            return 0;
        });


        function navigateToCart() {
            navigate('/carts');
        }

        
      function addToCart(product) {

    let oldCart =
        JSON.parse(localStorage.getItem("cart")) || [];

    oldCart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(oldCart)
    );
    toast.success('Added to cart ')

}


let lastIndex = currentpage * itemsperpage ; 

    let firstIndex = lastIndex - itemsperpage


    console.log(lastIndex);
    
    let currentProducts = filteredProducts.slice(firstIndex,lastIndex) ; 


    let totalpages = Math.ceil(
        filteredProducts.length / itemsperpage
    )
    


    console.log(totalpages);
    
       
        

    return (
        <>
            <div className="container mx-auto ">
                {/* <h1 className="text-4xl text-center ">Product details</h1> */}

                <div className="flex justify-around  my-3  ">
                    <div className="flex gap-2">
                        <input type="text" className="border-2 w-80 h-12 mt-1 rounded-xl px-2  border-purple-400   text-xl" placeholder="Search products here..." value={search} onChange={(e) => { setSearch(e.target.value) }} />
                    </div>

                    <div className="flex gap-6">
                        <button className="bg-purple-300 px-3 rounded-full" onClick={()=>{setShowfilter(!showfilter)}}><MdFilterList className="text-3xl" /></button>
                        <button className="bg-purple-300 px-3 py-3 rounded-full" onClick={navigateToCart} ><MdShoppingCart className="text-3xl" /></button>
                    </div>
                </div>


                {showfilter && (
                    <div className="flex flex-wrap gap-4 justify-center my-3">

                    {/* Category Filter */}
                    <select
                        className="border-2 px-3 py-2 rounded-lg  border-purple-400 "
                        onChange={(e) => setCategory(e.target.value)}
                    >
                        <option value="all">All Categories</option>
                        <option value="smartphones">Smartphones</option>
                        <option value="laptops">Laptops</option>
                        <option value="fragrances">Fragrances</option>
                        <option value="skincare">Skincare</option>
                    </select>

                    {/* Price Filter */}
                    <input
                        type="number"
                        placeholder="Min Price"
                        className="border-2 px-3 py-2 rounded-lg w-28  border-purple-400 "
                        onChange={(e) => setMinPrice(Number(e.target.value))}
                    />

                    <input
                        type="number"
                        placeholder="Max Price"
                        className="border-3 px-3 py-2 rounded-lg w-28  border-purple-400 "
                        onChange={(e) => setMaxPrice(Number(e.target.value))}
                    />

                    {/* Rating Filter */}
                    <select
                        className="border-2 px-3 py-2 rounded-lg  border-purple-400 "
                        onChange={(e) => setRating(Number(e.target.value))}
                    >
                        <option value="0">All Ratings</option>
                        <option value="3">3⭐ & above</option>
                        <option value="4">4⭐ & above</option>
                    </select>

                    {/* Sort */}
                    <select
                        className="border-2 px-3 py-2 rounded-lg  border-purple-400 "
                        onChange={(e) => setSort(e.target.value)}
                    >
                        <option value="">Sort</option>
                        <option value="low-high">Price: Low → High</option>
                        <option value="high-low">Price: High → Low</option>
                    </select>

                </div>

                )}
                
                <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center">

    {currentProducts.length > 0 ? (
        currentProducts.map((product) => {
            return (
                <div
                    key={product.id}
                    className="w-[250px] h-[420px] p-4 rounded-2xl shadow-md 
                    flex flex-col justify-between bg-white"
                >
                    {/* Product Image */}
                    <img
                        src={product.images[0]}
                        className="w-full h-40 object-contain rounded-lg"
                        alt=""
                    />

                    {/* Product Details */}
                    <div>
                        <h3 className="font-semibold mt-3 text-sm line-clamp-2">
                            {product.title}
                        </h3>

                        <p className="text-gray-500 text-sm mt-1">
                            {product.category}
                        </p>

                        <div className="mt-2">
                            <span className="text-lg font-bold">
                                ₹{product.price}
                            </span>

                            <strike className="text-xs text-gray-400 ml-2">
                                ₹{product.discountPercentage}
                            </strike>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div>

                        <div className="flex justify-end items-center gap-2 mt-4">

                            <button className="text-purple-500 text-sm">
                                Add to cart
                            </button>

                            <button
                                className="w-10 h-10 flex items-center justify-center 
                                bg-white border-2 border-purple-400 
                                rounded-full shadow-lg"
                                onClick={() => addToCart(product)}
                            >
                                <MdAdd className="text-2xl" />
                            </button>

                        </div>

                        <button
                            className="w-full mt-4 py-2 rounded-lg 
                            text-base font-medium bg-purple-500 text-white"
                        >
                            Buy Now
                        </button>

                    </div>
                </div>
            );
        })
    ) : (
        <p className="text-center col-span-full text-gray-500 text-lg">
            No products found
        </p>
    )}

</div>

                
                {/* paginagtion */}

                <div className="paginationbtns  flex gap-3 justify-center mt-8">
                    <button className="px-3 py-2 bg-purple-300 rounded-lg" disabled={currentpage === 1 }  
                    onClick={()=>{setCurrentpage(currentpage - 1)}}>
                        prev
                    </button>
                    {[...Array(totalpages)].map((_,index)=>(
                        <button key={index} onClick={()=>setCurrentpage(index + 1)} 
                        className={`px-4 py-2 rounded-lg ${
                currentpage === index + 1
                    ? "bg-purple-600 text-white"
                    : "bg-gray-200"
            }`}>
                            {index + 1}
                        </button>
                    )

                    )
                    }

                    <button
        className="px-4 py-2 bg-purple-300 rounded-lg disabled:opacity-50"
        disabled={currentpage === totalpages}
        onClick={() => setCurrentpage(currentpage + 1)}
    >
        Next
    </button>

                </div>
            </div>
        </>
    );
};

export default ProductPage;
 