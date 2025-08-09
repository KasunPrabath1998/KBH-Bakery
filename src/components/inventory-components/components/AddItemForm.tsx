import React, { useState, useEffect } from 'react';
import { FiX } from 'react-icons/fi'; 

interface FormData {
  id: string;
  name: string;
  price: string;
  type: string;
}

interface AddItemFormProps {
  isFormOpen: boolean;
  setIsFormOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setItems: React.Dispatch<React.SetStateAction<any[]>>;
  editingItem: FormData | null; 
  onUpdateItem: (updatedItem: { id: string; name: string; price: number }) => void; 
}

const AddItemForm: React.FC<AddItemFormProps> = ({
  isFormOpen,
  setIsFormOpen,
  setItems,
  editingItem,
  onUpdateItem, 
}) => {
  const [formData, setFormData] = useState<FormData>({
    id: '',
    name: '',
    price: '',
    type: 'BUNS',
  });

  // Generate Item ID for new items
  const generateItemId = () => {
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += Math.floor(Math.random() * 10);
    }
    return result;
  };


  useEffect(() => {
    if (isFormOpen && editingItem) {
      setFormData({
        id: editingItem.id,
        name: editingItem.name,
        price: editingItem.price,
        type: editingItem.type,
      });
    } else if (isFormOpen) {
      setFormData({
        id: generateItemId(),
        name: '',
        price: '',
        type: 'BUNS',
      });
    }
  }, [isFormOpen, editingItem]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem) {
  
      onUpdateItem({ id: editingItem.id, name: formData.name, price: Number(formData.price) });
    } else {
    
      const newItem = { ...formData, price: Number(formData.price), quantity: 1 };
      setItems((prevItems) => [...prevItems, newItem]);
    }
    setIsFormOpen(false);
    setFormData({ id: '', name: '', price: '', type: 'BUNS' });
  };

  return isFormOpen ? (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-500 bg-opacity-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-1/3">
        <div className="flex justify-end mb-4">
          <FiX size={24} className="cursor-pointer" onClick={() => setIsFormOpen(false)} />
        </div>
        <form onSubmit={handleFormSubmit} className="space-y-4">
    
          {!editingItem && (
            <div className="mb-4">
              <label htmlFor="id" className="block text-sm font-semibold text-gray-700">
                Item ID
              </label>
              <input
                type="text"
                id="id"
                value={formData.id}
                readOnly
                className="border p-2 w-full rounded-lg"
              />
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="name" className="block text-sm font-semibold text-gray-700">
              Item Name
            </label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="border p-2 w-full rounded-lg"
              required
            />
          </div>

          <div className="mb-4">
            <label htmlFor="price" className="block text-sm font-semibold text-gray-700">
              Unit Price
            </label>
            <input
              type="number"
              id="price"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className="border p-2 w-full rounded-lg"
              required
            />
          </div>

          {!editingItem && (
            <div className="mb-4">
              <label htmlFor="type" className="block text-sm font-semibold text-gray-700">
                Category
              </label>
              <select
                id="type"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="border p-2 w-full rounded-lg"
                required
              >
                <option value="BUNS">Buns</option>
                <option value="CAKES">Cakes</option>
                <option value="PASTRY">Pastry</option>
                <option value="DOUGHNUTS">Doughnuts</option>
                <option value="BREAD">Bread</option>
                <option value="RICE & CURRY">Rice & Curry</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="bg-orange-600 text-white p-2 w-full rounded-lg"
          >
            {editingItem ? 'Update Item' : 'Add Item'}
          </button>

        </form>
      </div>
    </div>
  ) : null;
};

export default AddItemForm;
