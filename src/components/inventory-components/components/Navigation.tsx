import React, { useState } from 'react';
import Header from '../Header/Header';
import TransactionPage from '../pages/TansactionScreen';
import SellingPage from '../pages/SellingPage';
import StockPage from '../pages/StockPage';
import ProductsPage from '../pages/ProductsPage';
import OrdersPage from '../pages/OrdersPage';
import WebsitePage from '../pages/WebsitePage';


const products = [
  { id: '7676', name: 'Grapes Muffin', type: 'Cakes', price: 150, count: 3 }, 
  { id: '7677', name: 'Chocolate Cake', type: 'Cakes', price: 200, count: 2 },
  { id: '7678', name: 'Apple Pie', type: 'Pastry', price: 120, count: 4 },
  { id: '7679', name: 'Donut', type: 'Doughnuts', price: 50, count: 6 },
  { id: '7680', name: 'Buns Special', type: 'Buns', price: 80, count: 5 },
  { id: '7681', name: 'Bread Loaf', type: 'Bread', price: 90, count: 10 },
  { id: '7682', name: 'Rice Curry Special', type: 'Rice & Curry', price: 120, count: 7 },
];


const Navigation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'selling' | 'transactions' | 'stock' | 'products' | 'orders' | 'website'>('selling');

  return (
    <div className="mt-0">
      <Header
        title="KBH"
        subtitle="BAKING FRESHNESS, LEADING TASTE"
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      {activeTab === 'transactions' && <TransactionPage />}
      {activeTab === 'selling' && <SellingPage products={products} />} 
      {activeTab === 'stock' && <StockPage />}
      {activeTab === 'products' && <ProductsPage />}
      {activeTab === 'orders' && <OrdersPage />}
      {activeTab === 'website' && <WebsitePage />}
    </div>
  );
};

export default Navigation;
