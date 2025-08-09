import React from 'react';

interface TabsProps {
  activeTab: string;
  setActiveTab: React.Dispatch<React.SetStateAction<string>>;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
  const tabNames = ['BUNS', 'PASTRY', 'DOUGHNUTS', 'BREAD', 'CAKES', 'RICE & CURRY'];

  return (
    <div className="font-sans bg-white p-5 mt-2">
      <div className="font-sans bg-white p-5 flex justify-center items-center space-x-10">
        <div className="flex space-x-4 mb-6 p-2 bg-[#FFDBBB] rounded-lg">
          {tabNames.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-semibold border-2 ${
                activeTab === tab ? 'bg-orange-500 text-white border-orange-500' : 'bg-white text-[#903E0B] border-[#903E0B]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Tabs;
