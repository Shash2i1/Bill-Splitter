import React, { useState, useMemo } from 'react'
import DishCard from './DishCard'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default order' },
  { value: 'name-asc', label: 'Name (A → Z)' },
  { value: 'name-desc', label: 'Name (Z → A)' },
  { value: 'price-asc', label: 'Price (Low → High)' },
  { value: 'price-desc', label: 'Price (High → Low)' },
];

function DishList({ dishList, memberList, setDishList, setMemberList }) {
  const [sortBy, setSortBy] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');

  // Step 1: filter by search term (name or description)
  const filteredDishList = useMemo(() => {
    if (!searchTerm.trim()) return dishList;

    const query = searchTerm.trim().toLowerCase();
    return dishList.filter((d) =>
      d.dishName?.toLowerCase().includes(query) ||
      d.description?.toLowerCase().includes(query)
    );
  }, [dishList, searchTerm]);

  // Step 2: sort the filtered results (duplicate array so original dishList/order is untouched)
  const visibleDishList = useMemo(() => {
    const list = [...filteredDishList];
    if (sortBy === 'default') return list;

    switch (sortBy) {
      case 'name-asc':
        return list.sort((a, b) =>
          a.dishName.localeCompare(b.dishName, undefined, { sensitivity: 'base' })
        );
      case 'name-desc':
        return list.sort((a, b) =>
          b.dishName.localeCompare(a.dishName, undefined, { sensitivity: 'base' })
        );
      case 'price-asc':
        return list.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
      case 'price-desc':
        return list.sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0));
      default:
        return list;
    }
  }, [filteredDishList, sortBy]);

  if (dishList.length === 0) {
    return (
      <div className="dishlists flex flex-col items-center justify-center py-16 text-slate-300 gap-3">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-3xl">
          🍽️
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-slate-400">No dishes added yet</p>
          <p className="text-xs text-slate-300 mt-0.5">Use the form above to add your first dish</p>
        </div>
      </div>
    )
  }

  return (
    <div className="dishlists h-full flex flex-col gap-3">
      {/* Fixed header row: count + search + sort — never scrolls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 flex-shrink-0">
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest flex-shrink-0">
          Dishes ({visibleDishList.length}{visibleDishList.length !== dishList.length ? ` of ${dishList.length}` : ''})
        </p>

        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative flex-1 sm:flex-none">
            <svg
              className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
            </svg>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search dishes…"
              className="w-full sm:w-40 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg pl-7 pr-7 py-1.5 outline-none hover:border-slate-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500 transition-colors"
                title="Clear search"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Sort control */}
          <div className="relative flex-shrink-0">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg pl-3 pr-7 py-1.5 outline-none hover:border-slate-300 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <svg
              className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
      </div>

      {/* Scrollable list area — only this part scrolls */}
      <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-1 -mr-1">
        {visibleDishList.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-slate-300 gap-2">
            <span className="text-2xl">🔍</span>
            <p className="text-xs text-slate-400">No dishes match "{searchTerm}"</p>
          </div>
        ) : (
          visibleDishList.map((d) => (
            <DishCard
              key={String(d.id)}
              dish={d}
              dishList={dishList}
              memberList={memberList}
              setDishList={setDishList}
              setMemberList={setMemberList}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default DishList