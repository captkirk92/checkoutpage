
import React from 'react';
import Header from './components/Header';
import Checkout from './components/Checkout';
import Footer from './components/Footer';

function App(): React.ReactElement {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gray-50">
        <Checkout />
      </main>
      <Footer />
    </div>
  );
}

export default App;
