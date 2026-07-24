import React, { useState } from 'react';

function DiscountForm({ discount, setDiscount }) {
  const [input, setInput] = useState(0);

  const addDiscount = (e) => {
    e.preventDefault();
    setDiscount(Number(input));
    setInput(0);
  };

  return (
    <div className="bg-white rounded-lg shadow p-3 w-full max-w-xs">
      <h2 className="text-sm font-semibold text-slate-800 mb-2">
        Discount
      </h2>

      <form onSubmit={addDiscount} className="flex gap-2">
        <input
          type="number"
          placeholder="Amount"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-2 py-1.5 text-sm border border-slate-300 rounded-md outline-none focus:ring-1 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Add
        </button>
      </form>

      {discount > 0 && (
        <p className="mt-2 text-xs text-green-600">
          Current: ₹{discount}
        </p>
      )}
    </div>
  );
}

export default DiscountForm;