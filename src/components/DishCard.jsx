import React, { useState } from 'react'
import AddMember from './AddMember'

function DishCard({ dish, memberList, dishList, setDishList, setMemberList }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showMembers, setShowMembers] = useState(false);

  const removeDish = (dish) => {
    setDishList([...dishList].filter(d => d.id !== dish.id));
  }

  const removeMemberFromDish = (memberId) => {
    const updatedDishList = dishList.map(d => {
      if (d.id === dish.id) {
        return { ...d, members: d.members.filter(m => m.id !== memberId) };
      }
      return d;
    });
    setDishList(updatedDishList);
  };

  return (
    <>
      <div className="group flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3 bg-white border border-slate-200 rounded-xl px-3 sm:px-4 py-3 hover:border-slate-300 hover:shadow-sm transition-all">

        {/* Row 1 (mobile): indicator + name + price. On desktop this is just the left chunk */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />

          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-800 truncate">{dish.dishName}</p>
            {dish.description && (
              <p className="text-xs text-slate-400 truncate mt-0.5">{dish.description}</p>
            )}
          </div>

          <span className="text-sm font-bold text-slate-800 whitespace-nowrap flex-shrink-0">
            ₹{parseFloat(dish.price).toFixed(2)}
          </span>
        </div>

        {/* Row 2 (mobile) / right side (desktop): members badge + actions */}
        <div className="flex items-center justify-between sm:justify-end gap-2 flex-shrink-0">
          {dish.members && dish.members.length > 0 && (
            <button
              onClick={() => setShowMembers(true)}
              className="text-xs bg-blue-50 text-blue-500 font-medium px-2.5 py-1 rounded-full whitespace-nowrap hover:bg-blue-100 transition flex-shrink-0"
            >
              {dish.members.length} member{dish.members.length > 1 ? 's' : ''}
            </button>
          )}

          <div className="flex items-center gap-1.5 flex-shrink-0 ml-auto sm:ml-0">
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-xs font-medium text-slate-500 border border-slate-200 rounded-lg px-2.5 py-1.5 hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50 active:scale-95 transition-all whitespace-nowrap"
            >
              + Member
            </button>

            <button
              onClick={() => removeDish(dish)}
              className="text-xs font-medium text-slate-400 border border-slate-200 rounded-lg px-2.5 py-1.5 hover:border-red-200 hover:text-red-500 hover:bg-red-50 active:scale-95 transition-all flex-shrink-0"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Add Member Modal */}
      {isModalOpen && (
        <AddMember
          memberList={memberList}
          dishList={dishList}
          dish={dish}
          setDishList={setDishList}
          setMemberList={setMemberList}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {/* View Members Modal */}
      {showMembers && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">

            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-800">Members on this dish</h2>
                <p className="text-sm text-slate-400 mt-0.5">{dish.dishName}</p>
              </div>
              <button
                onClick={() => setShowMembers(false)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 transition"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Members */}
            <div className="p-4 flex flex-col gap-2 max-h-80 overflow-y-auto">
              {dish.members.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No members added to this dish</p>
              ) : (
                dish.members.map(member => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between border border-slate-100 rounded-xl px-4 py-3 hover:bg-slate-50 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">
                        {member.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-slate-700">{member.name}</span>
                    </div>
                    <button
                      onClick={() => removeMemberFromDish(member.id)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition font-medium"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                onClick={() => setShowMembers(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm font-medium hover:bg-black transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default DishCard