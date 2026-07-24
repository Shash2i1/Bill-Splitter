import React from 'react'
import DishCard from './DishCard'

function DishList({ dishList, memberList, setDishList, setMemberList }) {
  if (dishList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-300 gap-3">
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
    <div className="flex flex-col gap-3">
      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
        Dishes ({dishList.length})
      </p>
      {dishList.map((d, idx) => (
        <DishCard
          key={String(d.id)}
          dish={d}
          dishList={dishList}
          memberList={memberList}
          setDishList={setDishList}
          setMemberList={setMemberList}
        />
      ))}
    </div>
  )
}

export default DishList