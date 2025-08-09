import React from 'react';
import { FaPen, FaTrash } from 'react-icons/fa';

interface Item {
  id: string;
  name: string;
  type: string;
  price: number;
  quantity: number;
}

interface ItemListProps {
  items: Item[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;  
}

const ItemList: React.FC<ItemListProps> = ({ items, onEdit, onDelete }) => {
  const handleDelete = (id: string) => {
    const isConfirmed = window.confirm('Are you sure you want to delete this item?');
    if (isConfirmed) {
      onDelete(id);
    }
  };

  return (
    <table className="w-full mt-5 border-collapse">
      <thead>
        <tr>
          <th className="p-2 text-center border-b-2 border-b-black">ITEM ID</th>
          <th className="p-2 text-center border-b-2 border-b-black">ITEM NAME</th>
          <th className="p-2 text-center border-b-2 border-b-black">CATEGORY</th>
          <th className="p-2 text-center border-b-2 border-b-black">UNIT PRICE</th>
          <th className="p-2 text-center border-b-2 border-b-black">ACTION</th>
        </tr>
      </thead>
      <tbody>
        {items.length > 0 ? (
          items.map((item) => (
            <tr key={item.id} className="border-b">
              <td className="p-2 text-center">{item.id}</td>
              <td className="p-2 text-center">{item.name}</td>
              <td className="p-2 text-center">{item.type}</td>
              <td className="p-2 text-center">{item.price}</td>
              <td className="p-2 text-center">
                <div className="flex justify-center items-center space-x-4">
                  <FaPen
                    className="text-blue-500 cursor-pointer"
                    onClick={() => onEdit(item.id)}
                  />
                  <FaTrash
                    className="text-red-500 cursor-pointer"
                    onClick={() => handleDelete(item.id)} 
                  />
                </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={5} className="p-2 text-center">No items found</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default ItemList;
