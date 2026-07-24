import React, { useState } from 'react'

const initialState = {
  id: "",
  dishName: "",
  price: "",
  description: "",
  members: []
}

function DishForm({ dishList, setDishList }) {
  const [dishInput, setDishInput] = useState(initialState);

  const handleInputChange = (event) => {
    setDishInput({
      ...dishInput,
      [event.target.name]: event.target.value
    });
  }

  const handleAddDish = (e) => {
    e.preventDefault();
    let { dishName, price } = dishInput;
    if (!dishName.trim()) {
      alert("Dish name cannot be empty");
      return;
    }
    if (!price || price <= 0) {
      alert("Price should be greater than 0");
      return;
    }
    setDishList([...dishList, { ...dishInput, id: new Date() }]);
    setDishInput(initialState);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-xs">+</div>
        <h3 className="text-sm font-semibold text-slate-700">Add Dish</h3>
      </div>

      <form onSubmit={handleAddDish} className="flex flex-col sm:flex-row items-stretch sm:items-end gap-3">
        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <label className="text-xs text-slate-400 font-medium">Dish name</label>
          <input
            type="text"
            name="dishName"
            placeholder="e.g. Chicken Biryani"
            value={dishInput.dishName}
            onChange={handleInputChange}
            className="h-9 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
          />
        </div>

        <div className="flex flex-col gap-1.5 w-full sm:w-28 flex-shrink-0">
          <label className="text-xs text-slate-400 font-medium">Price (₹)</label>
          <input
            type="number"
            name="price"
            placeholder="0.00"
            min="0"
            value={dishInput.price}
            onChange={handleInputChange}
            className="h-9 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
          />
        </div>

        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
          <label className="text-xs text-slate-400 font-medium">
            Description <span className="text-slate-300">(optional)</span>
          </label>
          <input
            type="text"
            name="description"
            placeholder="Add a note…"
            value={dishInput.description}
            onChange={handleInputChange}
            className="h-9 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
          />
        </div>

        <button
          type="submit"
          className="h-9 px-5 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 active:scale-95 transition-all whitespace-nowrap shadow-sm flex-shrink-0"
        >
          Add dish
        </button>
      </form>
    </div>
  )
}

export default DishForm