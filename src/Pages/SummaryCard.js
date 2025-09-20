const SummaryCard = ({ title, value, change }) => {
  const isPositive = change >= 0;

  return (
    <div className="bg-gray-100 dark:bg-gray-800 p-5 flex-1 rounded-lg text-center shadow-sm dark:shadow-md mx-2 min-w-[150px] text-gray-900 dark:text-gray-100">
      <h4 className="text-lg font-medium mb-2">{title}</h4>
      <p className="text-2xl font-semibold mb-1">
        {typeof value === 'number' ? value.toLocaleString() : value}
      </p>
      <p className={`font-bold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
        {isPositive ? '▲' : '▼'} {Math.abs(change)}%
      </p>
    </div>
  );
};

export default SummaryCard;
