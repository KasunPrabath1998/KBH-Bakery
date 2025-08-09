

// Define the transaction type
interface Transaction {
  orderId: string;
  product: string;
  category: string;
  unitPrice: number;
  count: number;
  amount: number;
  status: string;
}

const TransactionScreen = () => {
  const transactions: Transaction[] = [
    {
      orderId: '#7676',
      product: 'Grapes Muffin',
      category: 'Cake',
      unitPrice: 150,
      count: 3,
      amount: 450,
      status: 'COMPLETED',
    },
    {
      orderId: '#7677',
      product: 'Chocolate Cake',
      category: 'Cake',
      unitPrice: 200,
      count: 2,
      amount: 400,
      status: 'PENDING',
    },
   
  ];

  return (
    <div className="font-sans bg-white p-5">
      <table className="w-full mt-5">
        <thead>
          <tr>
            <th className="p-2 text-center border-b-2 border-b-black">Order ID</th>
            <th className="p-2 text-center border-b-2 border-b-black">Product</th>
            <th className="p-2 text-center border-b-2 border-b-black">Category</th>
            <th className="p-2 text-center border-b-2 border-b-black">Unit Price</th>
            <th className="p-2 text-center border-b-2 border-b-black">Count</th>
            <th className="p-2 text-center border-b-2 border-b-black">Amount</th>
            <th className="p-2 text-center border-b-2 border-b-black">Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction, index) => (
            <tr key={index}>
              <td className="p-2 text-center border-b-2 border-b-black">{transaction.orderId}</td>
              <td className="p-2 text-center border-b-2 border-b-black">{transaction.product}</td>
              <td className="p-2 text-center border-b-2 border-b-black">{transaction.category}</td>
              <td className="p-2 text-center border-b-2 border-b-black">{transaction.unitPrice}</td>
              <td className="p-2 text-center border-b-2 border-b-black">{transaction.count}</td>
              <td className="p-2 text-center border-b-2 border-b-black">{transaction.amount}</td>
              <td className="p-2 text-center border-b-2 border-b-black">
                <span
                  className={`${
                    transaction.status === 'COMPLETED'
                      ? 'bg-green-500'
                      : 'bg-yellow-500'
                  } text-white px-4 py-1 text-[12px]`}
                  style={{ borderRadius: '15px' }}
                >
                  {transaction.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionScreen;
