import React from 'react';
import { Filter, X } from 'lucide-react';

interface FilterSidebarProps {
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  priceRange,
  onPriceRangeChange,
  selectedCategory,
  onCategoryChange,
  isOpen,
  onClose
}) => {
  const categories = ['All', 'Electronics', 'Fashion', 'Home'];
  const brands = ['AudioTech', 'FitTech', 'ModernLight', 'EcoWear', 'PhotoPro', 'ComfortSeating'];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300 z-50 lg:relative lg:translate-x-0 lg:shadow-none lg:w-64 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 border-b border-slate-200 lg:hidden">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center space-x-2">
              <Filter className="h-5 w-5" />
              <span>Filters</span>
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`block w-full text-left px-3 py-2 text-sm rounded-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Price Range</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange[0]}
                  onChange={(e) => onPriceRangeChange([Number(e.target.value), priceRange[1]])}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="text-slate-500">to</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange[1]}
                  onChange={(e) => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => onPriceRangeChange([0, 100])}
                  className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Under $100
                </button>
                <button
                  onClick={() => onPriceRangeChange([100, 500])}
                  className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  $100 - $500
                </button>
                <button
                  onClick={() => onPriceRangeChange([500, 2000])}
                  className="flex-1 px-3 py-2 text-xs border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  $500+
                </button>
              </div>
            </div>
          </div>

          {/* Brands */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Brands</h3>
            <div className="space-y-2">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-700">{brand}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};