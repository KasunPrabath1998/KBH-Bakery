import React from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  suggestions: Array<{ id: string; name: string; type?: string }>;
  handleSuggestionClick: (name: string) => void;
  placeholder?: string; 
  filterByType?: string; 
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  setSearchTerm,
  suggestions,
  handleSuggestionClick,
  placeholder = 'Search...',
  filterByType,
}) => {
  // Filter suggestions based on the filterByType 
  const filteredSuggestions = suggestions.filter(item =>
    (!filterByType || item.type === filterByType) && 
    (item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.id.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="relative w-full">
      {/* Input Field with Search Icon */}
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={placeholder}
          className="w-full py-2 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#903E0B] focus:border-[#903E0B]"
        />
        {/* Magnifying Glass (Search) Icon */}
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer" size={18} />
      </div>

      {/* Suggestions */}
      {searchTerm && filteredSuggestions.length > 0 && (
        <ul className="absolute top-full left-0 w-full bg-white border border-gray-300 rounded-lg shadow-lg mt-1 max-h-60 overflow-auto z-10">
          {filteredSuggestions.map((item) => (
            <li
              key={item.id}
              className="px-4 py-2 cursor-pointer hover:bg-[#f3f3f3]"
              onClick={() => handleSuggestionClick(item.name)}
            >
              {item.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
