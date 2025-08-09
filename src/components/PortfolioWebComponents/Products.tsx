import { useState, useRef } from "react";
import ChocoMuffin from "../../assets/ChocoMuffin.jpg";
import RedNutsCake from "../../assets/Red Nuts Cake.jpg";
import BerryCakeSlice from "../../assets/Berry Cake Slice.jpg";
import VanillaCake from "../../assets/Vanilla Cake.jpg";
import StrawberryCake from "../../assets/Strawberry Cake.jpg";
import ChocolateTruffle from "../../assets/Chocolate Truffle.jpg";
import BlackForestCake from "../../assets/Chocolate Truffle.jpg";
import FruitCake from "../../assets/Chocolate Truffle.jpg";
import CoffeeCake from "../../assets/Chocolate Truffle.jpg";
import CheeseCake from "../../assets/Chocolate Truffle.jpg";

import GarlicBread from "../../assets/Chocolate Truffle.jpg";
import Baguette from "../../assets/Chocolate Truffle.jpg";
import Focaccia from "../../assets/Chocolate Truffle.jpg";
import Ciabatta from "../../assets/Chocolate Truffle.jpg";
import WholeWheat from "../../assets/Chocolate Truffle.jpg";
import Sourdough from "../../assets/Chocolate Truffle.jpg";
import Multigrain from "../../assets/Chocolate Truffle.jpg";
import Brioche from "../../assets/Chocolate Truffle.jpg";
import PitaBread from "../../assets/Chocolate Truffle.jpg";
import RyeBread from "../../assets/Chocolate Truffle.jpg";

import ChocoPastry from "../../assets/Chocolate Truffle.jpg";
import Croissant from "../../assets/Chocolate Truffle.jpg";
import DanishPastry from "../../assets/Chocolate Truffle.jpg";
import AppleTurnover from "../../assets/Chocolate Truffle.jpg";
import StrawberryTart from "../../assets/Chocolate Truffle.jpg";
import Eclair from "../../assets/Chocolate Truffle.jpg";
import PuffPastry from "../../assets/Chocolate Truffle.jpg";
import CinnamonRoll from "../../assets/Chocolate Truffle.jpg";
import CheeseDanish from "../../assets/Chocolate Truffle.jpg";
import NapoleonPastry from "../../assets/Chocolate Truffle.jpg";

const categories = ["Cake", "Bread", "Pastry", "Buns", "Doughnuts", "Drinks"] as const;

type Product = {
  id: number;
  name: string;
  price: number;
  img: string;
};

type ProductData = {
  [key in (typeof categories)[number]]: Product[];
};

const productData: ProductData = {
  Cake: [
    { id: 1, name: "Choco Muffin", price: 140, img: ChocoMuffin },
    { id: 2, name: "Red Nuts Cake", price: 1400, img: RedNutsCake },
    { id: 3, name: "Berry Cake Slice", price: 160, img: BerryCakeSlice },
    { id: 4, name: "Vanilla Cake", price: 1300, img: VanillaCake },
    { id: 5, name: "Strawberry Cake", price: 1200, img: StrawberryCake },
    { id: 6, name: "Chocolate Truffle", price: 1500, img: ChocolateTruffle },
    { id: 7, name: "Black Forest Cake", price: 1400, img: BlackForestCake },
    { id: 8, name: "Fruit Cake", price: 1100, img: FruitCake },
    { id: 9, name: "Coffee Cake", price: 1350, img: CoffeeCake },
    { id: 10, name: "Cheese Cake", price: 1700, img: CheeseCake },
    { id: 1, name: "Choco Muffin", price: 140, img: ChocoMuffin },
    { id: 2, name: "Red Nuts Cake", price: 1400, img: RedNutsCake },
    
  ],
  Bread: [
    { id: 1, name: "Garlic Bread", price: 250, img: GarlicBread },
    { id: 2, name: "Baguette", price: 300, img: Baguette },
    { id: 3, name: "Focaccia", price: 350, img: Focaccia },
    { id: 4, name: "Ciabatta", price: 400, img: Ciabatta },
    { id: 5, name: "Whole Wheat Bread", price: 280, img: WholeWheat },
    { id: 6, name: "Sourdough", price: 450, img: Sourdough },
    { id: 7, name: "Multigrain Bread", price: 320, img: Multigrain },
    { id: 8, name: "Brioche", price: 500, img: Brioche },
    { id: 9, name: "Pita Bread", price: 270, img: PitaBread },
    { id: 10, name: "Rye Bread", price: 380, img: RyeBread },
    { id: 1, name: "Garlic Bread", price: 250, img: GarlicBread },
    { id: 2, name: "Baguette", price: 300, img: Baguette },
  ],
  Pastry: [
    { id: 1, name: "Chocolate Pastry", price: 200, img: ChocoPastry },
    { id: 2, name: "Croissant", price: 250, img: Croissant },
    { id: 3, name: "Danish Pastry", price: 280, img: DanishPastry },
    { id: 4, name: "Apple Turnover", price: 300, img: AppleTurnover },
    { id: 5, name: "Strawberry Tart", price: 350, img: StrawberryTart },
    { id: 6, name: "Éclair", price: 320, img: Eclair },
    { id: 7, name: "Puff Pastry", price: 270, img: PuffPastry },
    { id: 8, name: "Cinnamon Roll", price: 310, img: CinnamonRoll },
    { id: 9, name: "Cheese Danish", price: 290, img: CheeseDanish },
    { id: 10, name: "Napoleon Pastry", price: 400, img: NapoleonPastry },
    { id: 1, name: "Chocolate Pastry", price: 200, img: ChocoPastry },
    { id: 2, name: "Croissant", price: 250, img: Croissant },
  ],

  Buns: [{ id: 1, name: "Cinnamon Bun", price: 150, img: ChocoMuffin }],
  Doughnuts: [{ id: 1, name: "Glazed Doughnut", price: 120, img: ChocoMuffin }],
  Drinks: [{ id: 1, name: "Cold Coffee", price: 250, img: ChocoMuffin }],
};

const PRODUCTS_PER_PAGE = 6;

export const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("Cake");
  const [pageIndex, setPageIndex] = useState(0);
  const [orderFormVisible, setOrderFormVisible] = useState(false);
  const [popupVisible, setPopupVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [count, setCount] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState("PICKUP AT STORE");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const orderFormRef = useRef<HTMLDivElement>(null);
  const [successPopupVisible, setSuccessPopupVisible] = useState(false);


  const products = productData[selectedCategory];
  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const displayedProducts = products.slice(pageIndex * PRODUCTS_PER_PAGE, (pageIndex + 1) * PRODUCTS_PER_PAGE);

  const handleOrderClick = (product: Product) => {
    setSelectedProduct(product);
    setOrderFormVisible(true);
    setTimeout(() => {
      orderFormRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handlePlaceOrder = () => {
    setPopupVisible(true);
  };

  // const handleConfirmOrder = () => {
  //   setPopupVisible(false);
  //   setOrderFormVisible(false);
  //   alert("Order Confirmed!");
  // };

  const handleConfirmOrder = () => {
    setPopupVisible(false);
    setOrderFormVisible(false);
    setSuccessPopupVisible(true);

    // Hide success message after 3 seconds
    setTimeout(() => {
      setSuccessPopupVisible(false);
    }, 3000);
  };

  




  return (
    <section id="product" className="text-center py-10">
      <div className="w-full px-4 md:px-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 md:mb-6 text-center">Explore More</h2>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 border-b pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`pb-2 text-base md:text-lg font-semibold transition-colors duration-300 ${selectedCategory === category ? "border-b-2 border-brown-500 text-black" : "text-gray-500 hover:text-black"}`}
              onClick={() => {
                setSelectedCategory(category);
                setPageIndex(0);
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center space-x-4">
        <button
          onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
          disabled={pageIndex === 0}
          className="text-2xl font-bold px-3"
        >
          &#60;
        </button>

        {/* Product Grid */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-6 min-h-[500px]">
          {displayedProducts.map((product) => (
            <div
              key={product.id}
              className="relative shadow-lg rounded-lg overflow-hidden w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg h-96 mx-auto"
            >
              <div className="relative w-full h-full">
                <img src={product.img} alt={product.name} className="w-full h-full object-cover rounded" />

                {/* Order Button */}
                <button
                  onClick={() => handleOrderClick(product)}
                  className="absolute top-2 right-0 bg-[#8B4513] bg-opacity-80 text-white py-2 px-4 w-28 sm:w-32 md:w-36 lg:w-40"
                >
                  Order
                </button>

                {/* Name and Price Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#654321] bg-opacity-90 text-white text-center py-2">
                  <p className="font-semibold text-sm sm:text-base">{product.name}</p>
                  <p className="text-xs sm:text-sm">Rs. {product.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>


        <button
          onClick={() => setPageIndex((prev) => Math.min(prev + 1, totalPages - 1))}
          disabled={pageIndex >= totalPages - 1}
          className="text-2xl font-bold px-3"
        >
          &#62;
        </button>
      </div>

      {orderFormVisible && selectedProduct && (
        <div
          ref={orderFormRef}
          className="mt-6 bg-white p-6 rounded-lg shadow-lg max-w-4xl w-full mx-auto border"
        >
          <h3 className="text-xl font-semibold mb-4 text-center">
            {selectedProduct.name}{" "}
            <span className="text-gray-600 text-sm">Rs. {selectedProduct.price}</span>
          </h3>

          <div className="mb-3 flex flex-col sm:flex-row items-center">
            <label className="text-gray-700 font-medium w-full sm:w-40">Count:</label>
            <input
              type="number"
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full sm:w-20 px-3 py-2 border rounded text-gray-700"
            />
          </div>

          <div>
            <div className="mb-3 flex flex-col sm:flex-row items-center">
              <label className="text-gray-700 font-medium w-full sm:w-40">
                Delivery Method:
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="PICKUP AT STORE"
                    checked={deliveryMethod === "PICKUP AT STORE"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                    className="mr-2"
                  />
                  PICKUP AT STORE
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="DELIVER TO LOCATION"
                    checked={deliveryMethod === "DELIVER TO LOCATION"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                    className="mr-2"
                  />
                  DELIVER TO LOCATION
                </label>
              </div>
            </div>

            {deliveryMethod === "DELIVER TO LOCATION" && (
              <div className="mb-3 flex flex-col sm:flex-row items-center">
                <label className="text-gray-700 font-medium w-full sm:w-40">
                  Address:
                </label>
                <textarea
                  className="w-full px-3 py-2 border rounded h-16"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                ></textarea>
              </div>
            )}
          </div>

          <div className="mb-4 flex flex-col sm:flex-row items-center">
            <label className="text-gray-700 font-medium w-full sm:w-40">Contact Number:</label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full sm:w-60 px-3 py-2 border rounded"
            />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <button
              onClick={() => setOrderFormVisible(false)}
              className="border px-4 py-2 rounded w-full sm:w-32"
            >
              Discard
            </button>

            <button
              onClick={handlePlaceOrder}
              className="bg-orange-500 text-white px-4 py-2 rounded w-full sm:w-32"
            >
              Place Order
            </button>
          </div>
        </div>
      )}

      {popupVisible && selectedProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl relative">
            {/* Close Button */}
            <button
              onClick={() => setPopupVisible(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-2xl"
            >
              &times;
            </button>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-semibold mb-4 text-center">
              <span className="text-orange-500 font-bold text-xl sm:text-2xl">Hii</span> You are about to place the following order
            </h3>

            {/* Order Details */}
            <div className="mt-4 text-gray-700 text-left space-y-2">
              <p><span className="font-medium">Item:</span> {selectedProduct.name}</p>
              <p><span className="font-medium">Count:</span> {count}</p>
              <p><span className="font-medium">Price:</span> Rs. {selectedProduct.price * count}.00</p>
              <p className="mt-3"><span className="font-medium">Contact:</span> {contact}</p>
              <p><span className="font-medium">Address:</span> {address}</p>
              <p><span className="font-medium">Collecting Method:</span> {deliveryMethod}</p>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <button
                onClick={() => setPopupVisible(false)}
                className="border border-black px-4 py-2 rounded-lg w-full sm:w-auto"
              >
                DISCARD
              </button>
              <button
                onClick={handleConfirmOrder}
                className="bg-orange-500 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
              >
                CONFIRM
              </button>
            </div>
          </div>
        </div>
      )}

      {successPopupVisible && selectedProduct && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg text-center">
            <div className="flex justify-center">
              <div className="bg-green-500 rounded-full p-3 md:p-4">
                <svg
                  className="w-8 h-8 md:w-10 md:h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                </svg>
              </div>
            </div>
            <p className="text-gray-700 mt-3 text-lg md:text-xl font-medium">
              Successfully Placed the Order!
            </p>
            <p className="text-black text-2xl md:text-3xl font-bold mt-2">
              Rs. {selectedProduct?.price * count}.00
            </p>
          </div>
        </div>
      )}

    </section>
  );
};








// import { useState, useRef } from "react";
// import ChocoMuffin from "../../assets/choco_muffin.jpeg";

// const categories = ["Cake", "Bread", "Pastry", "Buns", "Doughnuts", "Drinks"] as const;

// type Product = {
//   id: number;
//   name: string;
//   price: number;
//   img: string;
// };

// type ProductData = {
//   [key in (typeof categories)[number]]: Product[];
// };

// const productData: ProductData = {
//   Cake: [
//     { id: 1, name: "Choco Muffin", price: 140, img: ChocoMuffin },
//     { id: 2, name: "Red Nuts Cake", price: 1400, img: ChocoMuffin },
//     { id: 3, name: "Berry Cake Slice", price: 160, img: ChocoMuffin },
//     { id: 4, name: "Vanilla Cake", price: 1300, img: ChocoMuffin },
//     { id: 5, name: "Strawberry Cake", price: 1200, img: ChocoMuffin },
//     { id: 6, name: "Chocolate Truffle", price: 1500, img: ChocoMuffin },
//     { id: 7, name: "Black Forest Cake", price: 1400, img: ChocoMuffin },
//     { id: 8, name: "Fruit Cake", price: 1100, img: ChocoMuffin },
//     { id: 9, name: "Coffee Cake", price: 1350, img: ChocoMuffin },
//     { id: 10, name: "Cheese Cake", price: 1700, img: ChocoMuffin },
//   ],
//   Bread: [{ id: 1, name: "Garlic Bread", price: 250, img: ChocoMuffin }],
//   Pastry: [{ id: 1, name: "Chocolate Pastry", price: 200, img: ChocoMuffin }],
//   Buns: [{ id: 1, name: "Cinnamon Bun", price: 150, img: ChocoMuffin }],
//   Doughnuts: [{ id: 1, name: "Glazed Doughnut", price: 120, img: ChocoMuffin }],
//   Drinks: [{ id: 1, name: "Cold Coffee", price: 250, img: ChocoMuffin }],
// };

// const PRODUCTS_PER_PAGE = 6;

// export const Products = () => {
//   const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("Cake");
//   const [pageIndex, setPageIndex] = useState(0);
//   const [orderFormVisible, setOrderFormVisible] = useState(false);
//   const [count, setCount] = useState(1);
//   const [deliveryMethod, setDeliveryMethod] = useState("PICKUP AT STORE");
//   const [contact, setContact] = useState("");
//   const [address, setAddress] = useState("");
//   const orderFormRef = useRef<HTMLDivElement>(null);

//   const products = productData[selectedCategory];
//   const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
//   const displayedProducts = products.slice(pageIndex * PRODUCTS_PER_PAGE, (pageIndex + 1) * PRODUCTS_PER_PAGE);

//   const handleLeftClick = () => {
//     setPageIndex((prev) => Math.max(prev - 1, 0));
//   };

//   const handleRightClick = () => {
//     setPageIndex((prev) => Math.min(prev + 1, totalPages - 1));
//   };

//   const handleOrderClick = () => {
//     setOrderFormVisible(true);
//     setTimeout(() => {
//       orderFormRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, 100);
//   };

//   return (
//     <section className="text-center py-10">
//       <h2 className="text-3xl font-bold mb-6">Explore More</h2>

//       <div className="flex justify-center space-x-6 border-b pb-2">
//         {categories.map((category) => (
//           <button
//             key={category}
//             className={`pb-2 text-lg font-semibold ${selectedCategory === category ? "border-b-2 border-brown-500 text-black" : "text-gray-500"
//               }`}
//             onClick={() => {
//               setSelectedCategory(category);
//               setPageIndex(0);
//             }}
//           >
//             {category}
//           </button>
//         ))}
//       </div>

//       <div className="mt-6 flex items-center justify-center space-x-4">
//         <button
//           onClick={handleLeftClick}
//           disabled={pageIndex === 0}
//           className={`text-2xl font-bold px-3 ${pageIndex === 0 ? "text-gray-300" : "text-gray-700 hover:text-black"}`}
//         >
//           &#60;
//         </button>

//         <div className="grid grid-cols-3 gap-4">
//           {displayedProducts.map((product) => (
//             <div key={product.id} className="relative shadow-lg rounded-lg overflow-hidden w-96 h-96">
//               <div className="relative w-full h-full">
//                 <img
//                   src={product.img}
//                   alt={product.name}
//                   className="w-full h-full object-cover rounded"
//                 />

//                 {/* Order Button at the Top */}
//                 <button
//                   onClick={handleOrderClick}
//                   className="absolute top-2 right-0 bg-[#8B4513] bg-opacity-80 text-white py-3 px-4 w-40"
//                 >
//                   Order
//                 </button>

//                 {/* Name and Price Overlay at the Bottom */}
//                 <div className="absolute bottom-0 left-0 right-0 bg-[#654321] bg-opacity-90 text-white text-center py-1">
//                   <p className="font-semibold">{product.name}</p>
//                   <p className="text-sm">Rs. {product.price}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <button
//           onClick={handleRightClick}
//           disabled={pageIndex >= totalPages - 1}
//           className={`text-2xl font-bold px-3 ${pageIndex >= totalPages - 1 ? "text-gray-300" : "text-gray-700 hover:text-black"}`}
//         >
//           &#62;
//         </button>
//       </div>

//       {orderFormVisible && (
//         <div ref={orderFormRef} className="mt-6 bg-white p-6 rounded-lg shadow-lg w-[900px] mx-auto border">
//           <h3 className="text-xl font-semibold mb-4 text-center">
//             Choco Muffin <span className="text-gray-600 text-sm">Rs. 120</span>
//           </h3>

//           <div className="mb-3 flex items-center">
//             <label className="text-gray-700 font-medium w-40">Count:</label>
//             <input
//               type="number"
//               value={count}
//               onChange={(e) => setCount(Number(e.target.value))}
//               className="w-20 px-3 py-2 border rounded text-gray-700"
//             />
//           </div>

//           <div className="mb-3 flex items-center">
//             <label className="text-gray-700 font-medium w-40">Delivery Method:</label>
//             <div className="flex items-center gap-4">
//               <label className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   name="delivery"
//                   value="PICKUP AT STORE"
//                   checked={deliveryMethod === "PICKUP AT STORE"}
//                   onChange={() => setDeliveryMethod("PICKUP AT STORE")}
//                   className="form-radio text-orange-500"
//                 />
//                 <span>PICKUP AT STORE</span>
//               </label>
//               <label className="flex items-center space-x-2">
//                 <input
//                   type="radio"
//                   name="delivery"
//                   value="DELIVER TO LOCATION"
//                   checked={deliveryMethod === "DELIVER TO LOCATION"}
//                   onChange={() => setDeliveryMethod("DELIVER TO LOCATION")}
//                   className="form-radio text-orange-500"
//                 />
//                 <span>DELIVER TO LOCATION</span>
//               </label>
//             </div>
//           </div>

//           <div className="mb-3 flex items-center">
//             <label className="text-gray-700 font-medium w-40">Address:</label>
//             <textarea
//               className="w-full px-3 py-2 border rounded h-16"
//               value={address}
//               onChange={(e) => setAddress(e.target.value)}
//             ></textarea>
//           </div>

//           <div className="mb-4 flex items-center">
//             <label className="text-gray-700 font-medium w-40">Contact Number:</label>
//             <input
//               type="text"
//               value={contact}
//               onChange={(e) => setContact(e.target.value)}
//               className="w-60 px-3 py-2 border rounded"
//             />
//           </div>

//           <div className="mt-6 flex justify-center gap-6">
//             <button
//               onClick={() => setOrderFormVisible(false)}
//               className="border px-4 py-2 rounded w-30"
//             >
//               Discard
//             </button>

//             <button className="bg-orange-500 text-white px-4 py-2 rounded">
//               Place Order
//             </button>
//           </div>
//         </div>

//       )}
//     </section>
//   );
// };
