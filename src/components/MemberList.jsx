import React, { useRef } from 'react'
import { useReactToPrint } from 'react-to-print';

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-600',
  'bg-violet-100 text-violet-600',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-600',
  'bg-teal-100 text-teal-600',
  'bg-orange-100 text-orange-600',
];

function MemberList({ calculateMemberAmount, memberList, setMemberList, dishList, setDishList }) {
  const printRef = useRef();

  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Member bill"
  })

  const handleRemoveMember = (id) => {
    setDishList(prev =>
      prev.map(dish => ({ ...dish, members: dish.members.filter(m => m.id !== id) }))
    );
    setMemberList(prev => prev.filter(m => m.id !== id));
  }

  if (memberList.length === 0) {
    return (
      <div className="memberslist flex flex-col items-center justify-center text-slate-300 gap-2 py-10">
        <span className="text-3xl">👥</span>
        <p className="text-xs">No members yet</p>
      </div>
    )
  }

  return (
    <div>
      <p className="memberslist text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5">
        Members ({memberList.length})
      </p>
      <button
        onClick={handlePrint}
        className="printbtn px-3 py-2 bg-black text-white rounded-lg text-sm"
      >
        Print PDF
      </button>
      <div className="flex flex-col gap-1.5" ref={printRef}>
        {memberList.map((member, idx) => {
          const colorClass = AVATAR_COLORS[idx % AVATAR_COLORS.length];
          return (
            <div
              key={String(member.id)}
              className="group flex items-center gap-3 rounded-xl border border-slate-100 bg-white px-3 py-2.5 hover:border-slate-200 hover:shadow-sm transition-all"
            >
              {/* Avatar */}
              <div className={`w-7 h-7 rounded-full ${colorClass} text-xs font-semibold flex items-center justify-center flex-shrink-0`}>
                {member.name.charAt(0).toUpperCase()}
              </div>

              {/* Name */}
              <span className="text-sm font-medium text-slate-700 truncate flex-1 min-w-0">
                {member.name}
              </span>

              {/* Amount */}
              <span className="text-xs font-semibold text-emerald-600 whitespace-nowrap">
                ₹{calculateMemberAmount(member.id).toFixed(2)}
              </span>

              {/* Remove */}
              <button
                onClick={() => handleRemoveMember(member.id)}
                className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-400 transition-all flex-shrink-0"
                title="Remove member"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  )
}

export default MemberList