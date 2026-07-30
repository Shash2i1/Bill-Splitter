import React, { useEffect, useState } from 'react'
import DishForm from './components/DishForm'
import MemberForm from './components/MemberForm'
import MemberList from './components/MemberList'
import DishList from './components/DishList'
import ExtraAmountForm from './components/ExtraAmountForm'
import ExtraAmountList from './components/ExtraAmountList'
import DiscountForm from './components/DiscountForm'
import { EVENTS, Joyride } from 'react-joyride'

function App() {
  const [memberList, setMemberList] = useState(JSON.parse(localStorage.getItem("memberList")) || []);
  const [dishList, setDishList] = useState(JSON.parse(localStorage.getItem("dishList")) || []);
  const [extraAmountList, setExtraAmountList] = useState(JSON.parse(localStorage.getItem("extras")) || []);
  const [discount, setDiscount] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCompletedTour, setIsCompletedTour] = useState(localStorage.getItem("tool-tour") || "pending");

  // Small reusable wrapper so every step has the same look: icon badge + title + body
  const TourStep = ({ icon, title, children }) => (
    <div className="text-left">
      <div className="flex items-center gap-2.5 mb-2">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-sm flex-shrink-0">
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-slate-800 m-0">{title}</h3>
      </div>
      <p className="text-[13px] leading-relaxed text-slate-500 m-0">{children}</p>
    </div>
  );

  //tool tour steps
  const steps = [
    {
      target: "body",
      placement: "center",
      content: (
        <TourStep icon="🍽" title="Why this application is built?">
          <p>Picture this: dinner's over and someone says, <b>"Let's split it equally!"</b> 😅</p>
          <p>Different orders, shared items, GST, and payment discounts make it unfair. <b>Bills Splitter</b> does the math instantly, so you can enjoy dinner—not calculators.</p>
        </TourStep>
      ),
      disableBeacon: true,
    },
    {
      target: "body",
      placement: "center",
      content: (
        <TourStep icon="🍽" title="Welcome to Bills Splitter!">
          Let's take a quick tour of the application so you know exactly where everything is.
        </TourStep>
      ),
      disableBeacon: true,
    },
    {
      target: ".addmemberbtn",
      content: (
        <TourStep icon="👤" title="Add Members">
          Click here to add everyone who's splitting the bill.
        </TourStep>
      ),
    },
    {
      target: ".memberslist",
      content: (
        <TourStep icon="👥" title="Members List">
          Shows every member's name along with their exact share of the total amount.
        </TourStep>
      ),
    },
    {
      target: ".printbtn",
      content: (
        <TourStep icon="🖨️" title="Print / Save">
          Click here to print or save a copy of the members list and their final bill.
        </TourStep>
      ),
    },
    {
      target: ".adddishbtn",
      content: (
        <TourStep icon="🍴" title="Add a Dish">
          Add a dish by clicking this button, then tag which members shared it.
        </TourStep>
      ),
    },
    {
      target: ".dishlists",
      content: (
        <TourStep icon="📋" title="Dish List">
          Shows all the dishes and items you've added so far.
        </TourStep>
      ),
    },
    {
      target: ".discountbtn",
      content: (
        <TourStep icon="🏷️" title="Apply a Discount">
          Got a discount on your bill? Apply it here — it's split fairly across everyone.
        </TourStep>
      ),
    },
    {
      target: ".addextrabtn",
      content: (
        <TourStep icon="➕" title="Extra Charges">
          Add common costs like GST, SGST, or service charge here — split equally among all members.
        </TourStep>
      ),
    },
    {
      target: ".stats",
      content: (
        <TourStep icon="📊" title="Quick Stats">
          A snapshot of your bill — total dishes, total amount, per-person share, members, and extras.
        </TourStep>
      ),
    },
    {
      target: ".clearbtn",
      content: (
        <TourStep icon="🗑️" title="Clear All Data">
          Clears all saved members, dishes, and extras to start fresh.
        </TourStep>
      ),
    }
  ];

  // Visual theme for the tour — matches the app's emerald/slate palette
  const joyrideStyles = {
    options: {
      zIndex: 10000,
      primaryColor: '#10b981',       // emerald-500
      textColor: '#334155',          // slate-700
      backgroundColor: '#ffffff',
      arrowColor: '#ffffff',
      overlayColor: 'rgba(15, 23, 42, 0.55)', // slate-900 overlay
    },
    tooltip: {
      borderRadius: 16,
      padding: 20,
    },
    tooltipContainer: {
      textAlign: 'left',
    },
    tooltipContent: {
      padding: '4px 0 0 0',
    },
    buttonNext: {
      backgroundColor: '#10b981',
      borderRadius: 8,
      padding: '8px 16px',
      fontSize: 13,
      fontWeight: 600,
      boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    },
    buttonBack: {
      color: '#64748b',
      fontSize: 13,
      fontWeight: 500,
      marginRight: 8,
    },
    buttonSkip: {
      color: '#94a3b8',
      fontSize: 12,
      fontWeight: 500,
    },
    buttonClose: {
      color: '#94a3b8',
    },
    spotlight: {
      borderRadius: 12,
    },
    beaconInner: {
      backgroundColor: '#10b981',
    },
    beaconOuter: {
      backgroundColor: 'rgba(16, 185, 129, 0.3)',
      border: '2px solid #10b981',
    },
  };

  // Friendlier button labels for the tour
  const joyrideLocale = {
    back: 'Back',
    close: 'Close',
    last: "Let's go!",
    next: 'Next',
    skip: 'Skip tour',
  };

  const calculateMemberAmount = (memberId) => {

    // Dish share total
    const dishTotal = dishList.reduce((total, dish) => {

      const isMemberIncluded = dish.members.some(
        m => m.id === memberId
      );

      if (isMemberIncluded && dish.members.length > 0) {
        return total + (Number(dish.price) / dish.members.length);
      }

      return total;

    }, 0);

    // Extras total
    const totalExtraAmount = extraAmountList.reduce(
      (sum, a) => sum + parseFloat(a.amount || 0),
      0
    );

    // Split extras equally
    const extraShare =
      memberList.length > 0
        ? totalExtraAmount / memberList.length
        : 0;

    //Divide the discount amount correctly
    const perPersonDiscount = discount / memberList.length;

    return dishTotal + extraShare - perPersonDiscount;
  };


  //method to handle onEvent of tool tour
  const handleToolTour = (event) => {

    //don't show the tool tour after first visit
    if (event.type === EVENTS.TOUR_END) setIsCompletedTour("completed");

    const currentStep = event.index;

    if ([2, 3, 4, 8, 10].includes(currentStep)) {
      setSidebarOpen(true);
    } else {
      setSidebarOpen(false);
    }

  }

  const clearStorage = () => {
    localStorage.setItem("memberList", JSON.stringify([]));
    localStorage.setItem("dishList", JSON.stringify([]));
    localStorage.setItem("extras", JSON.stringify([]));
    setDishList([]);
    setMemberList([]);
    setExtraAmountList([]);
  }

  const totalAmount = dishList.reduce((sum, d) => sum + parseFloat(d.price || 0), 0);
  const perPerson = memberList.length > 0 ? totalAmount / memberList.length : 0;
  const extraAmount = extraAmountList.reduce((sum, a) => sum + parseFloat(a.amount || 0), 0);

  useEffect(() => {
    localStorage.setItem("memberList", JSON.stringify(memberList));
    localStorage.setItem("dishList", JSON.stringify(dishList));
    localStorage.setItem("extras", JSON.stringify(extraAmountList));
    localStorage.setItem("tool-tour", isCompletedTour);
  }, [memberList, dishList, extraAmountList, isCompletedTour]);

  const stats = [
    { label: 'Dishes', value: dishList.length, icon: '🍴' },
    { label: 'Total', value: `₹${totalAmount.toFixed(2)}`, icon: '💰', highlight: true },
    { label: 'Per person', value: `₹${perPerson.toFixed(2)}`, icon: '👤' },
    { label: 'Members', value: memberList.length, icon: '👥' },
    { label: 'Extras', value: `₹${extraAmount.toFixed(2)}`, icon: '➕' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">

      {/**Tool tour wrapper */}
      <Joyride
        steps={steps}
        run={isCompletedTour === "pending"}
        continuous
        showProgress
        showSkipButton
        disableScrolling
        styles={joyrideStyles}
        locale={joyrideLocale}
        onEvent={handleToolTour}
      />

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── SIDEBAR ── */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-30
        w-72 flex-shrink-0 bg-white border-r border-slate-200
        flex flex-col
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>

        {/* Brand header */}
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-sm">
              🍽
            </div>
            <div>
              <h1 className="text-sm font-semibold text-slate-800 leading-tight">Bills Splitter</h1>
              <p className="text-[10px] text-slate-400">Split bills easily</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={clearStorage}
              className="clearbtn text-[11px] text-slate-500 border border-slate-200 rounded-lg px-2.5 py-1.5 hover:bg-red-50 hover:text-red-500 hover:border-red-200 transition-all"
            >
              Clear all
            </button>
            <button
              className="lg:hidden text-slate-400 hover:text-slate-600"
              onClick={() => setSidebarOpen(false)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Add Member */}
        <div className="px-5 pt-5 pb-3 flex-shrink-0">
          <MemberForm memberList={memberList} setMemberList={setMemberList} />
        </div>

        {/* Member List */}
        <div className="flex-1 overflow-y-auto px-5 pb-3 min-h-0">
          <MemberList
            calculateMemberAmount={calculateMemberAmount}
            memberList={memberList}
            setMemberList={setMemberList}
            dishList={dishList}
            setDishList={setDishList}
          />
        </div>

        {/* Extras Section */}
        <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex flex-col gap-3 flex-shrink-0">
          <ExtraAmountForm
            extraAmountList={extraAmountList}
            setExtraAmountList={setExtraAmountList}
          />
          {extraAmountList.length > 0 && (
            <div className="max-h-36 overflow-y-auto rounded-xl border border-slate-100 bg-slate-50">
              <ExtraAmountList
                extraAmountList={extraAmountList}
                setExtraAmountList={setExtraAmountList}
              />
            </div>
          )}
        </div>
      </aside>

      {/* ── MAIN AREA ── */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Mobile topbar */}
        <div className="lg:hidden flex items-center gap-3 px-4 py-3 bg-white border-b border-slate-200 flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-slate-500 hover:text-slate-700 p-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center text-white text-xs">🍽</div>
            <span className="text-sm font-semibold text-slate-800">Dish Splitter</span>
          </div>
        </div>

        {/* KPI / Summary bar — now at the top, compact on mobile */}
        <div className="stats bg-white border-b border-slate-200 px-3 sm:px-6 lg:px-8 py-2.5 sm:py-4 flex-shrink-0">
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5 sm:gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`flex items-center gap-1.5 sm:gap-3 rounded-lg sm:rounded-xl px-2 sm:px-3 py-1.5 sm:py-3 ${stat.highlight ? 'bg-emerald-50 border border-emerald-100' : 'bg-slate-50 border border-slate-100'}`}
              >
                <span className="text-sm sm:text-lg leading-none flex-shrink-0">{stat.icon}</span>
                <div className="min-w-0">
                  <p className="text-[8px] sm:text-[10px] uppercase tracking-wider text-slate-400 font-medium truncate">{stat.label}</p>
                  <p className={`text-xs sm:text-base font-semibold truncate ${stat.highlight ? 'text-emerald-700' : 'text-slate-800'}`}>{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fixed row: Add Dish + Bill Settings — never scrolls */}
        <div className="px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex-shrink-0">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <DishForm dishList={dishList} setDishList={setDishList} />
            <DiscountForm discount={discount} setDiscount={setDiscount} />
          </div>
        </div>

        {/* Only the dish cards inside DishList scroll; its header (count/search/sort) stays fixed */}
        <div className="flex-1 overflow-hidden px-4 sm:px-6 lg:px-8 pb-4">
          <DishList
            dishList={dishList}
            memberList={memberList}
            setDishList={setDishList}
            setMemberList={setMemberList}
          />
        </div>

      </main>
    </div>
  )
}

export default App