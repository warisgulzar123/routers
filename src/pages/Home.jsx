import React, { useState, useEffect } from "react";

const Home = () => {
  const [product, setProduct] = useState([]);
  const [cart, setCart] = useState([]);

  let fetchProducts = async () => {
    try {
      let data = await fetch("https://fakestoreapi.com/products").then((ref) =>
        ref.json()
      );
      setProduct(data); // fakestore direct array deta hai
    } catch (error) {
      console.log(error);
    }
  };

  let addToCart = (id) => {
    let findProduct = product.find((item) => item.id === id);
    setCart([...cart, findProduct]);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-50 to-gray-100">
      {/* Navbar */}

      {/* Cart Count */}
      <div className="flex justify-center my-6">
        <span className="relative inline-flex items-center justify-center px-4 py-2 text-xl font-bold text-white bg-blue-600 rounded-full shadow-lg">
           {cart.length}
        </span>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 pb-12">
        {product.map((item, index) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl animate-fadeIn"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Product Image */}
            <img
              src={item.image} // ✅ fakestore API uses "image"
              alt={item.title}
              className="h-48 w-full object-contain p-4 bg-gray-50"
            />

            {/* Product Info */}
            <div className="p-4 flex flex-col gap-2">
              <h1 className="text-lg font-bold text-gray-800">{item.title}</h1>
              <p className="text-sm text-gray-500 line-clamp-2">
                {item.description}
              </p>
              <p className="text-2xl font-extrabold text-blue-600">
                ${item.price}
              </p>

              {/* Add to Cart Button */}
              <button
                className="mt-3 w-full py-2 rounded-xl bg-blue-600 text-white font-semibold shadow-md hover:bg-blue-700 cursor-pointer transition duration-300 ease-in-out"
                onClick={() => addToCart(item.id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default Home;
