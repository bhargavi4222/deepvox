const Customers = () => {
  const customers = [
    { name: 'Alice Smith', email: 'alice@example.com', country: 'USA' },
    { name: 'Bob Johnson', email: 'bob@example.com', country: 'Canada' },
    { name: 'Carol Davis', email: 'carol@example.com', country: 'UK' },
    { name: 'David Brown', email: 'david@example.com', country: 'Australia' }
  ];

  return (
    <div className="p-5 font-sans text-gray-900 dark:text-gray-100">
      <h2 className="text-2xl font-semibold mb-4">Customers</h2>
      <table className="w-full border-collapse mt-2">
        <thead>
          <tr>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left bg-gray-100 dark:bg-gray-700">Name</th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left bg-gray-100 dark:bg-gray-700">Email</th>
            <th className="border border-gray-300 dark:border-gray-600 p-3 text-left bg-gray-100 dark:bg-gray-700">Country</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer, index) => (
            <tr key={index} className="hover:bg-gray-100 dark:hover:bg-gray-700">
              <td className="border border-gray-300 dark:border-gray-600 p-3">{customer.name}</td>
              <td className="border border-gray-300 dark:border-gray-600 p-3">{customer.email}</td>
              <td className="border border-gray-300 dark:border-gray-600 p-3">{customer.country}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Customers;
