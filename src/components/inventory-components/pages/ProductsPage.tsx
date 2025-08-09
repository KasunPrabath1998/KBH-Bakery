import React, { useState } from 'react';
import { FaPlus, FaHandPointRight } from 'react-icons/fa';
import AddItemForm from '../components/AddItemForm';
import ItemList from '../components/ItemList';
import SearchBar from '../components/SearchBar';
import Tabs from '../components/Tabs';


const initialItems = [
  { id: '7676', name: 'Grapes Muffin', type: 'Cakes', price: 150, quantity: 3 },
  { id: '7677', name: 'Chocolate Cake', type: 'Cakes', price: 200, quantity: 2 },
  { id: '7678', name: 'Apple Pie', type: 'Pastry', price: 120, quantity: 4 },
  { id: '7679', name: 'Donut', type: 'Doughnuts', price: 50, quantity: 6 },
  { id: '7680', name: 'Buns Special', type: 'Buns', price: 80, quantity: 5 },
  { id: '7681', name: 'Bread Loaf', type: 'Bread', price: 90, quantity: 10 },
  { id: '7682', name: 'Rice Curry Special', type: 'Rice & Curry', price: 120, quantity: 7 },
];

const ProductsPage: React.FC = () => {
  const [items, setItems] = useState(initialItems);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<string>('BUNS');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<{ id: string; name: string; price: string; type: string } | null>(null);

  const filteredItems = items.filter(item =>
    (item.type.toLowerCase() === activeTab.toLowerCase() || activeTab === 'ALL') &&
    (item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
     item.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSuggestionClick = (name: string) => {
    setSearchTerm(name);
  };

  const handleDelete = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const handleEdit = (id: string) => {
    const itemToEdit = items.find(item => item.id === id);
    if (itemToEdit) {
      setEditingItem({
        id: itemToEdit.id,
        name: itemToEdit.name,
        price: String(itemToEdit.price), 
        type: itemToEdit.type,
      });
      setIsFormOpen(true);
    }
  };

  const handleUpdateItem = (updatedItem: { id: string; name: string; price: number }) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === updatedItem.id ? { ...item, name: updatedItem.name, price: updatedItem.price } : item
      )
    );
    setIsFormOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="p-1">
      <div className="flex items-center justify-center">
        <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Button to Add Item */}
        <div className="flex justify-center mb-6">
          <div
            className="w-12 h-12 flex items-center justify-center bg-[#903E0B] rounded-full cursor-pointer"
            onClick={() => {
              setEditingItem(null);
              setIsFormOpen(true);
            }}
          >
            <FaPlus size={24} className="text-white" />
          </div>
        </div>
      </div>

      {/* Search Bar */}
<div className="w-full flex justify-end">
  <div className="w-1/4 pr-4"> 
    <SearchBar 
      searchTerm={searchTerm} 
      setSearchTerm={setSearchTerm} 
      suggestions={filteredItems} 
      handleSuggestionClick={handleSuggestionClick} 
    />
  </div>
</div>



      {/* Item List */}
      <ItemList items={filteredItems} onEdit={handleEdit} onDelete={handleDelete} />


      {isFormOpen && (
        <AddItemForm
          isFormOpen={isFormOpen}
          setIsFormOpen={setIsFormOpen}
          setItems={setItems}
          editingItem={editingItem}
          onUpdateItem={handleUpdateItem}
        />
      )}
    </div>
  );
};

export default ProductsPage;
