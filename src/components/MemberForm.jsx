import React, { useState } from 'react'

function MemberForm({ memberList, setMemberList }) {
  const [memberInput, setMemberInput] = useState({ id: "", name: "", amount: 0 });

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!memberInput.name.trim()) {
      alert("Name is required!");
      return;
    }
    setMemberList([...memberList, { ...memberInput, id: new Date() }]);
    setMemberInput({ id: "", name: "", amount: 0 });
  }

  return (
    <div>
      <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest mb-2.5">
        Add Member
      </p>
      <form onSubmit={handleAddMember} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter name…"
          value={memberInput.name}
          onChange={(e) => setMemberInput({ ...memberInput, name: e.target.value })}
          className="flex-1 h-9 px-3 text-sm border border-slate-200 rounded-lg bg-slate-50 text-slate-800 outline-none focus:border-emerald-400 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all placeholder:text-slate-300"
        />
        <button
          type="submit"
          className="w-9 h-9 flex items-center justify-center bg-emerald-500 text-white rounded-lg text-lg font-light hover:bg-emerald-600 active:scale-95 transition-all flex-shrink-0 shadow-sm"
          title="Add member"
        >
          +
        </button>
      </form>
    </div>
  )
}

export default MemberForm