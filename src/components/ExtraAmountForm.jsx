import React, { useState } from 'react'

function ExtraAmountForm({ extraAmountList, setExtraAmountList }) {
  const [input, setInput] = useState({ amount: "", description: "" });

  const handleInputChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  }

  const handleAddExtraAmount = (e) => {
    e.preventDefault();
    if (!input.amount || input.amount <= 0) {
      alert("Enter a valid amount");
      return;
    }
    setExtraAmountList([...extraAmountList, input]);
    setInput({ amount: "", description: "" });
  }

  return (
    <div className='addextrabtn'>
      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5">
        Extras &amp; Charges
      </p>

      <form onSubmit={handleAddExtraAmount} className="flex flex-col gap-2">
        <input
          type="text"
          name="description"
          placeholder="e.g. GST, Service charge…"
          value={input.description}
          onChange={handleInputChange}
          className="h-8 px-2.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white transition-all placeholder:text-slate-300"
        />
        <div className="flex gap-2">
          <input
            type="number"
            name="amount"
            placeholder="Amount (₹)"
            min="0"
            value={input.amount}
            onChange={handleInputChange}
            className="flex-1 h-8 px-2.5 text-xs border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white transition-all placeholder:text-slate-300"
          />
          <button
            type="submit"
            className="h-8 px-3 text-xs bg-slate-800 text-white font-medium rounded-lg hover:bg-black active:scale-95 transition-all whitespace-nowrap"
          >
            Add
          </button>
        </div>
      </form>
    </div>
  )
}

export default ExtraAmountForm