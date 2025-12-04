import React from 'react';
import { createRoot } from 'react-dom/client';
import ProductList from './ProductList';
import { FiPackage } from 'react-icons/fi';

function App() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <div className="max-w-6xl mx-auto p-8">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-1">
                        <FiPackage className="text-gray-700 text-2xl" />
                        <h1 className="text-2xl font-bold text-gray-900">Product Inventory Management</h1>
                    </div>
                </div>

                <ProductList />
            </div>
        </div>
    );
}

export default App;

const container = document.getElementById('app');
if (container) {
    const root = createRoot(container);
    root.render(<App />);
}
