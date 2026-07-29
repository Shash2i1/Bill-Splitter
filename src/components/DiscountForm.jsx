import React, { useState } from 'react';

function DiscountForm({ discount, setDiscount }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState(discount || 0);

  const addDiscount = (e) => {
    e.preventDefault();
    setDiscount(Number(input) || 0);
    setIsOpen(false);
  };

  const handleCancel = () => {
    setInput(discount || 0);
    setIsOpen(false);
  };

  return (
    <>
      {/* Trigger card */}
      <button
        onClick={() => setIsOpen(true)}
        className="discountbtn w-full bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 shadow-sm hover:border-emerald-200 hover:shadow-md active:scale-[0.99] transition-all flex items-center gap-2.5 sm:gap-3 text-left"
      >
        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm sm:text-lg flex-shrink-0">
          ⚙️
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="text-xs sm:text-sm font-semibold text-slate-800 truncate">Bill Settings</h3>
          <p className="text-[10px] sm:text-xs text-slate-400 truncate">
            {discount > 0 ? `Discount: ₹${discount}` : 'Discount & more'}
          </p>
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
            className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-sm">
                  ⚙️
                </div>
                <h3 className="text-sm font-semibold text-slate-800">Bill Settings</h3>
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

            <form onSubmit={addDiscount} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">Discount amount (₹)</label>
                <input
                  autoFocus
                  type="number"
                  placeholder="0.00"
                  min="0"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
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
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default DiscountForm;