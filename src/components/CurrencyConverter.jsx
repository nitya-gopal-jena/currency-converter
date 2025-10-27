import { useState } from 'react';
import CurrencyDropdown from './CurrencyDropdown';
import currencies from '../currency/currencies';

const CurrencyConverter = () => {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('INR');
  const [amount, setAmount] = useState(0);
  const [converted, setConverted] = useState(null);

  const handleConvert = () => {
    const fromRate = currencies.find((c) => c.code === fromCurrency)?.rate;
    const toRate = currencies.find((c) => c.code === toCurrency)?.rate;

    if (fromRate && toRate && amount) {
      const covertedAmount = (amount / fromRate) * toRate;
      setConverted(covertedAmount.toFixed(2));
    }
  };

  return (
    <div className='bg-gray-50 p-8 rounded-2xl shadow-xl w-3xl mx-auto space-y-6'>
      <h2 className='text-3xl font-bold text-center text-gray-800'>💱 Currency Converter</h2>

      <div className='bg-white rounded-xl shadow-inner p-4'>
        <label className='block text-sm font-medium text-gray-600 mb-2'>Amount</label>
        <input
          type='number'
          placeholder='Enter amount'
          onChange={(e) => setAmount(parseFloat(e.target.value))}
          className='w-full px-4 py-2 rounded-lg bg-gray-100 border border-gray-300 text-gray-700 placeholder-gray-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 transition'
        />
      </div>

      <div className='grid grid-cols-2 gap-4'>
        <div className='bg-white rounded-xl shadow-inner p-4'>
          <CurrencyDropdown label='From' value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} />
        </div>
        <div className='bg-white rounded-xl shadow-inner p-4'>
          <CurrencyDropdown label='To' value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} />
        </div>
      </div>

      <button
        onClick={handleConvert}
        className='w-full py-3 mt-4 bg-linear-to-r from-indigo-400 to-purple-500 text-white font-semibold rounded-xl shadow-md hover:scale-[1.02] transition-transform cursor-pointer'
      >
        🔄 Convert
      </button>

      <div className='text-center text-xl font-semibold text-indigo-600 mt-6 transition-opacity duration-300'>
        {converted ? `Converted Amount: ${converted} ${toCurrency}` : 'Converted Amount: ₹ 0.00'}
      </div>
    </div>
  );
};

export default CurrencyConverter;
