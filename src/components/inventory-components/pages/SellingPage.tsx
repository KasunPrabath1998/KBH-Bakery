import React, { useState, useEffect, useRef } from 'react';
import { FaSearch } from 'react-icons/fa';


interface Item {
  id: string;
  name: string;
  price: number;
  type: string;
  count: number;
}

interface SellingPageProps {
  products: Item[];
}

const SellingPage: React.FC<SellingPageProps> = ({ products }) => {
  const [items, setItems] = useState<Item[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestions, setSuggestions] = useState<Item[]>([]);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const suggestionsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const filteredSuggestions = products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setSuggestions(filteredSuggestions);
  }, [searchTerm, products]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSuggestionClick = (product: Item) => {
    setItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems; 
      }
      return [...prevItems, { ...product, count: 1 }]; 
    });
    setSearchTerm('');
    setSuggestions([]); 
  };

  const handleCountChange = (index: number, change: 'increment' | 'decrement') => {
    setItems((prevItems) => {
      const newItems = [...prevItems];
      if (change === 'increment') {
        newItems[index] = { ...newItems[index], count: newItems[index].count + 1 };
      } else if (change === 'decrement' && newItems[index].count > 0) {
        newItems[index] = { ...newItems[index], count: newItems[index].count - 1 };
      }
      return newItems;
    });
  };

  const totalAmount = items.reduce((acc, item) => acc + item.price * item.count, 0);

  const handleClickOutside = (e: MouseEvent) => {
    if (
      searchInputRef.current && !searchInputRef.current.contains(e.target as Node) &&
      suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node)
    ) {
      setSuggestions([]); 
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="font-sans bg-white p-5">
      <div className="mb-4 flex justify-center">
        <div className="relative w-1/3">
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search Item Name"
            className="border border-gray-300 p-2 w-full pl-10"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
          {suggestions.length > 0 && (
            <div
              ref={suggestionsRef}
              className="absolute top-full left-0 w-full bg-white border border-gray-300 mt-1 rounded-md shadow-lg"
            >
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className="p-2 hover:bg-gray-200 cursor-pointer"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  {suggestion.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mb-5 text-center">
        <h2 className="text-1xl font-bold mb-5 text-left">ORDER ID: 0002</h2>
      </div>

      <table className="w-full mt-5">
        <thead>
          <tr>
            <th className="p-2 text-center border-b-2 border-b-black">Product</th>
            <th className="p-2 text-center border-b-2 border-b-black">Category</th>
            <th className="p-2 text-center border-b-2 border-b-black">Unit Price</th>
            <th className="p-2 text-center border-b-2 border-b-black">Count</th>
            <th className="p-2 text-center border-b-2 border-b-black">Amount</th>
          </tr>
        </thead>
        <tbody>
          {items.length > 0 ? (
            items.map((item, index) => (
              <tr key={index} className="border-b-2 border-b-black">
                <td className="p-2 text-center">{item.name}</td>
                <td className="p-2 text-center">{item.type}</td>
                <td className="p-2 text-center">{item.price}</td>
                <td className="p-2 text-center flex justify-center items-center">
                  <button
                    onClick={() => handleCountChange(index, 'decrement')}
                    className="bg-[#d1cac6] px-2 border rounded-full h-7 flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="mx-2">{item.count}</span>
                  <button
                    onClick={() => handleCountChange(index, 'increment')}
                    className="bg-[#d1cac6] px-2 border rounded-full h-7 flex items-center justify-center"
                  >
                    +
                  </button>
                </td>
                <td className="p-2 text-center">{item.price * item.count}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="p-2 text-center border-b-2 border-b-black">
                No items added
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {items.length > 0 && (
        <>
          <div className="flex justify-between mt-4">
            <div className="font-bold text-right w-full mr-12">TOTAL: {totalAmount}</div>
          </div>

          <div className="flex justify-center mt-4 space-x-4">
            <button className="bg-white text-[#770404] border-2 border-[#770404] px-4 py-2 rounded-[20px]">DISCARD</button>
            <button className="bg-[#3D6438] text-white px-4 py-2 rounded-[20px]">COMPLETE</button>
          </div>
        </>
      )}
    </div>
  );
};

export default SellingPage;
