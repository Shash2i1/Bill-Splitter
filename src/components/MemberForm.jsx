import React, { useState } from 'react'

function MemberForm({ memberList, setMemberList }) {
  const [isOpen, setIsOpen] = useState(false);
  const [memberInput, setMemberInput] = useState({ id: "", name: "", amount: 0 });

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!memberInput.name.trim()) {
      alert("Name is required!");
      return;
    }
    setMemberList([...memberList, { ...memberInput, id: new Date() }]);
    setMemberInput({ id: "", name: "", amount: 0 });
    setIsOpen(false);
  }

  const handleCancel = () => {
    setMemberInput({ id: "", name: "", amount: 0 });
    setIsOpen(false);
  }

  return (
    <>
      {/* Trigger button */}
      <button
        onClick={() => setIsOpen(true)}
        className="addmemberbtn w-full flex items-center justify-center gap-1.5 h-9 px-3 text-sm font-medium text-emerald-600 bg-emerald-50 border border-emerald-100 rounded-lg hover:bg-emerald-100 active:scale-[0.98] transition-all"
      >
        <span className="text-base leading-none">+</span>
        Add Member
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
                  👤
                </div>
                <h3 className="text-sm font-semibold text-slate-800">Add Member</h3>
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

            <form onSubmit={handleAddMember} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs text-slate-400 font-medium">Name</label>
                <input
                  autoFocus
                  type="text"
                  placeholder="Enter name…"
                  value={memberInput.name}
                  onChange={(e) => setMemberInput({ ...memberInput, name: e.target.value })}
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
                  Add member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default MemberForm