import React from 'react';

import CurrencyConverter from './components/CurrencyConverter';

const App = () => {
  return (
    <>
      <div className='min-h-screen flex items-center justify-center bg-blue-100  p-4'>
        <CurrencyConverter />
      </div>
    </>
  );
};

export default App;
