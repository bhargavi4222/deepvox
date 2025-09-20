const Orders = () => {
  const orders = [
    { id: '1001', customer: 'Alice Smith', amount: 250.0, status: 'Shipped' },
    { id: '1002', customer: 'Bob Johnson', amount: 180.5, status: 'Processing' },
    { id: '1003', customer: 'Carol Davis', amount: 320.75, status: 'Delivered' },
    { id: '1004', customer: 'David Brown', amount: 150.0, status: 'Cancelled' }
  ];

  return (
    <div className="p-5 font-sans text-gray-900 dark:text-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Orders</h2>
      <table className="w-full border-collapse mt-2">
        <thead>
          <tr>
            <th className="border border-gray-300 dark:border-gray-600 p-3 bg-gray-200 dark:bg-gray-700 text-left">Order ID</th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 bg-gray-200 dark:bg-gray-700 text-left">Customer</th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 bg-gray-200 dark:bg-gray-700 text-left">Amount ($)</th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 bg-gray-200 dark:bg-gray-700 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
              <td className="border border-gray-300 dark:border-gray-600 p-3">{order.id}</td>
              <td className="border border-gray-300 dark:border-gray-600 p-3">{order.customer}</td>
              <td className="border border-gray-300 dark:border-gray-600 p-3">{order.amount.toFixed(2)}</td>
              <td className="border border-gray-300 dark:border-gray-600 p-3">{order.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;
