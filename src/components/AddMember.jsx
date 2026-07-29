import React from 'react'

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-600',
  'bg-violet-100 text-violet-600',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-600',
  'bg-teal-100 text-teal-600',
  'bg-orange-100 text-orange-600',
];

function AddMember({ memberList, dish, dishList, onClose, setDishList }) {

  const handleAddMemberToDish = (member) => {
    const updatedDishList = dishList.map(d =>
      d.id === dish.id
        ? { ...d, members: [...d.members, member] }
        : d
    );
    setDishList(updatedDishList);
  };

  const availableMembers = memberList.filter(
    m => !dish.members.some(member => member.id === m.id)
  );

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">

        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-800">Add members</h2>
            <p className="text-sm text-slate-400 mt-0.5">{dish.dishName}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-4 flex flex-col gap-2 max-h-72 overflow-y-auto">
          {availableMembers.length === 0 ? (
            <div className="text-center py-10">
              <span className="text-3xl">✅</span>
              <p className="text-sm text-slate-400 mt-3">All members already added</p>
            </div>
          ) : (
            availableMembers.map((m, idx) => (
              <button
                key={String(m.id)}
                onClick={() => handleAddMemberToDish(m)}
                className="flex items-center gap-3 border border-slate-200 rounded-xl px-4 py-3 hover:border-emerald-300 hover:bg-emerald-50 active:scale-[0.98] transition-all group text-left"
              >
                <div className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0 ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
                  {m.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm font-medium text-slate-700 flex-1">{m.name}</span>
                <span className="text-xs font-medium text-emerald-500 opacity-0 group-hover:opacity-100 transition">
                  Tap to add →
                </span>
              </button> 
            ))
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm font-medium hover:bg-black transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddMember