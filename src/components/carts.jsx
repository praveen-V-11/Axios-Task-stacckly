import { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
const Cart = () => {

    const [cartitems, setCartItems] = useState([]);

    useEffect(() => {

        let items =
            JSON.parse(localStorage.getItem("cart")) || [];

        setCartItems(items);

    }, []);

    console.log(cartitems);



//     function deleteItem(indexToDelete) {

//     let updatedCart =
//         cartitems.filter(
//             (_, index) => index !== indexToDelete
//         );

//     setCartItems(updatedCart);

//     localStorage.setItem(
//         "cart",
//         JSON.stringify(updatedCart)
//     );
// }


    return (
        <>
            <div className="p-5">

    <h1 className="text-5xl text-center mb-10">
        Cart
    </h1>

    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

        {cartitems.map((item,index) => (

            <div
                key={index}
                className="card p-4 rounded-xl shadow-md"
            >

                <img
                    src={item.images[0]}
                    alt=""
                    className="w-full h-48 object-contain rounded-lg"
                />

                <h2 className="font-semibold mt-2">
                    {item.title}
                </h2>

                <p className="text-gray-500">
                    {item.category}
                </p>

                <span className="text-xl font-bold">
                    ₹ {item.price}
                </span> <br />

                <div className="flex justify-between ">
                    <button
                    className="btn-top mt-3 px-5 py-2 rounded-lg text-xl font-medium "
                >
                    Buy Now
                </button>
                {/* <button onClick={() => deleteItem(index)} className="bg-red-600 text-white mt-3 px-3 py-2 rounded-lg text-xl font-medium "> <MdDelete /></button> */}
                </div>
            </div>

        ))}

    </div>

</div>
        </>
    );
}

export default Cart;