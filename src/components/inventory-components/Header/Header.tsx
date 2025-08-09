import React, { useState } from 'react';
import { Package, Boxes, ShoppingCart, Globe, Calculator as CalculatorIcon } from 'lucide-react';
import { FaTimes } from 'react-icons/fa'; // Import the close icon from react-icons
import Calculator from '../pages/Calculator';  // Import your Calculator component

interface HeaderProps {
  title: string;
  subtitle: string;
  activeTab: 'selling' | 'transactions' | 'stock' | 'products' | 'orders' | 'website';
  setActiveTab: React.Dispatch<React.SetStateAction<'selling' | 'transactions' | 'stock' | 'products' | 'orders' | 'website'>>;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, activeTab, setActiveTab }) => {
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false); 

  const toggleCalculator = () => {
    setIsCalculatorOpen(!isCalculatorOpen); 
  };

  return (
    <header className="flex flex-col p-4">
      <div className="flex items-center gap-12">
        <div className="text-center m-0 p-0">
          <div className="text-8xl font-bold text-[#ff6600] m-0 p-0">{title}</div>
          <div className="text-[11.2px] text-[#666] m-0 p-0">{subtitle}</div>
        </div>

        <div className="flex gap-6">
          {/* Tab links */}
          <a onClick={() => setActiveTab('stock')} className="flex flex-col items-center cursor-pointer">
            <Package className={`w-12 h-12 ${activeTab === 'stock' ? 'text-orange-500' : 'text-[#BA630C]'}`} />
            <span className="text-sm text-gray-700 mt-1">Stock</span>
          </a>
          <a onClick={() => setActiveTab('products')} className="flex flex-col items-center cursor-pointer">
            <Boxes className={`w-12 h-12 ${activeTab === 'products' ? 'text-orange-500' : 'text-[#BA630C]'}`} />
            <span className="text-sm text-gray-700 mt-1">Products</span>
          </a>
          <a onClick={() => setActiveTab('orders')} className="flex flex-col items-center cursor-pointer">
            <ShoppingCart className={`w-12 h-12 ${activeTab === 'orders' ? 'text-orange-500' : 'text-[#BA630C]'}`} />
            <span className="text-sm text-gray-700 mt-1">Orders</span>
          </a>
          <a onClick={() => setActiveTab('website')} className="flex flex-col items-center cursor-pointer">
            <Globe className={`w-12 h-12 ${activeTab === 'website' ? 'text-orange-500' : 'text-[#BA630C]'}`} />
            <span className="text-sm text-gray-700 mt-1">Website</span>
          </a>
        </div>

        <div className="ml-auto">
          <div className="text-[25px] font-semibold">Cashier</div>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-6 justify-end">
        <button
          onClick={() => setActiveTab('selling')}
          className={`border border-black px-6 py-2 rounded ${activeTab === 'selling' ? 'bg-orange-500 text-white' : 'bg-white'}`}
        >
          SELLING
        </button>

        <button
          onClick={() => setActiveTab('transactions')}
          className={`border border-black px-6 py-2 rounded ${activeTab === 'transactions' ? 'bg-orange-500 text-white' : 'bg-white'}`}
        >
          TRANSACTIONS
        </button>

        {/* Calculator button */}
        <div className="flex items-center gap-4">
          <CalculatorIcon
            color="#4240c4"
            strokeWidth={1.25}
            className="w-12 h-12 cursor-pointer"
            onClick={toggleCalculator} 
          />
        </div>
      </div>

      {/* Show the calculator when the state is true */}
      {isCalculatorOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
  <div className="bg-white p-4 rounded shadow-lg w-full sm:w-[400px] md:w-[450px] relative min-h-[300px]">
    <div className="border h-[600px]">
      <Calculator />  {/* Your Calculator component */}
    </div>
    <button
      onClick={toggleCalculator}
      className="absolute top-1 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition duration-200"
    >
      <FaTimes className="w-6 h-6" /> {/* Close icon */}
    </button>
  </div>
</div>

     
      )}
    </header>
  );
};

export default Header;
