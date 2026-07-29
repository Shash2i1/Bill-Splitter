import React, { useState } from 'react'

const initialState = {
  id: "",
  dishName: "",
  price: "",
  description: "",
  members: []
}

function DishForm({ dishList, setDishList }) {
  const [isOpen, setIsOpen] = useState(false);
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
    setIsOpen(false);
  }

  const handleCancel = () => {
    setDishInput(initialState);
    setIsOpen(false);
  }

  return (
    <>
      {/* Trigger card */}
      <button
        onClick={() => setIsOpen(true)}
        className="adddishbtn w-full bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-sm hover:border-emerald-200 hover:shadow-md active:scale-[0.99] transition-all flex items-center gap-2.5 sm:gap-3 text-left"
      >
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm sm:text-lg flex-shrink-0">
          +
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-sm font-semibold text-slate-800 truncate">Add Dish</h3>
          <p className="text-[10px] sm:text-xs text-slate-400 truncate">Add a new dish to the bill</p>
        </div>
        <svg className="w-4 h-4 text-slate-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
          onClick={handleCancel}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-md p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-sm">
                  🍴
                </div>
                <h3 className="text-sm font-semibold text-slate-800">Add Dish</h3>
              </div>
              <button
                onClick={handleCancel}
                className="text-slate-300 hover:text-slate-500 transition-colors"
                title="Close"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleAddDish} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">Dish name</label>
                <input
                  autoFocus
                  type="text"
                  name="dishName"
                  placeholder="e.g. Chicken Biryani"
                  value={dishInput.dishName}
                  onChange={handleInputChange}
                  className="h-10 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  placeholder="0.00"
                  min="0"
                  value={dishInput.price}
                  onChange={handleInputChange}
                  className="h-10 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">
                  Description <span className="text-slate-300">(optional)</span>
                </label>
                <input
                  type="text"
                  name="description"
                  placeholder="Add a note…"
                  value={dishInput.description}
                  onChange={handleInputChange}
                  className="h-10 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
                />
              </div>

              <div className="flex gap-2 justify-end pt-1">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="h-9 px-4 text-sm font-medium text-slate-500 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 bg-emerald-500 text-white text-sm font-medium rounded-lg hover:bg-emerald-600 active:scale-95 transition-all shadow-sm"
                >
                  Add dish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default DishForm