import SummaryCard from './SummaryCard';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend, PieChart, Pie, Cell
} from 'recharts';

const summaryData = [
  { title: 'Total Customers', value: 1240, change: +8.2 },
  { title: 'Total Revenue', value: 98240, change: +12.5 },
  { title: 'Total Orders', value: 540, change: +5.3 },
  { title: 'Total Returns', value: 23, change: -1.4 },
];

const barData = [
  { name: 'Product A', revenue: 4000, margin: 2400 },
  { name: 'Product B', revenue: 3000, margin: 1398 },
  { name: 'Product C', revenue: 2000, margin: 980 },
  { name: 'Product D', revenue: 2780, margin: 3908 },
];

const pieData = [
  { name: 'Electronics', value: 400 },
  { name: 'Fashion', value: 300 },
  { name: 'Grocery', value: 300 },
  { name: 'Home', value: 200 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const countryData = [
  { country: 'USA', percentage: 40 },
  { country: 'UK', percentage: 25 },
  { country: 'India', percentage: 20 },
  { country: 'Germany', percentage: 15 },
];

const Dashboard = () => {
  return (
    <div className="p-5 font-sans">
      <h2 className="text-2xl font-semibold mb-6">Dashboard</h2>

      {/* Summary Cards */}
      <div className="flex justify-between mb-10 gap-4 flex-wrap">
        {summaryData.map((item, index) => (
          <SummaryCard key={index} {...item} />
        ))}
      </div>

      <div className="flex justify-between mb-10 flex-wrap gap-4">
        {/* Bar Chart */}
        <div className="w-full md:w-[48%] bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
            Product Sales (Revenue vs Gross Margin)
          </h3>
          <BarChart width={450} height={300} data={barData}>
            <XAxis dataKey="name" stroke="#ccc" />
            <YAxis stroke="#ccc" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#333',
                border: 'none',
                color: '#fff',
              }}
            />
            <Legend />
            <Bar dataKey="revenue" fill="#8884d8" />
            <Bar dataKey="margin" fill="#82ca9d" />
          </BarChart>
        </div>

        {/* Pie Chart */}
        <div className="w-full md:w-[48%] bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">
            Sales by Product Category
          </h3>

          <PieChart width={400} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>

          {/* Custom Legend */}
          <div className="mt-4 flex flex-wrap gap-4">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <div
                  className="w-4 h-4 rounded-sm"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></div>
                <span className="text-sm text-gray-800 dark:text-gray-200">
                  {entry.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Sales by Country Table */}
      <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-gray-100">Sales by Country</h3>
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 dark:border-gray-600 p-3 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 text-left">Country</th>
              <th className="border border-gray-300 dark:border-gray-600 p-3 bg-gray-200 dark:bg-gray-700 dark:text-gray-100 text-left">Sales (%)</th>
            </tr>
          </thead>
          <tbody>
            {countryData.map((item, idx) => (
              <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="border border-gray-300 dark:border-gray-600 p-3">{item.country}</td>
                <td className="border border-gray-300 dark:border-gray-600 p-3">{item.percentage}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Dashboard;
