import currencies from '../currency/currencies';

const CurrencyDropdown = ({ label, value, onChange }) => {
  return (
    <>
      <label className='block mb-2 text-sm font-medium text-gray-600'>{label}</label>
      <select
        value={value}
        onChange={onChange}
        className='w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-300 text-gray-700 shadow-inner focus:outline-none focus:ring-2 focus:ring-indigo-400 transition'
      >
        {currencies.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.symbol} {currency.code} - {currency.name}
          </option>
        ))}
      </select>
    </>
  );
};

export default CurrencyDropdown;
