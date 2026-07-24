import React from 'react'

function ExtraAmountList({ extraAmountList, setExtraAmountList }) {

  const handleRemove = (idx) => {
    setExtraAmountList(prev => prev.filter((_, i) => i !== idx));
  }

  if (extraAmountList.length === 0) return null;

  return (
    <div className="flex flex-col divide-y divide-slate-100">
      {extraAmountList.map((ele, idx) => (
        <div
          key={idx}
          className="flex items-center gap-2 px-3 py-2 hover:bg-white transition-colors"
        >
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-slate-600 truncate">
              {ele.description || 'Extra charge'}
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-700 whitespace-nowrap">
            ₹{parseFloat(ele.amount).toFixed(2)}
          </span>
          <button
            onClick={() => handleRemove(idx)}
            className="text-slate-300 hover:text-red-400 transition-colors flex-shrink-0"
            title="Remove"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ))}
    </div>
  )
}

export default ExtraAmountList