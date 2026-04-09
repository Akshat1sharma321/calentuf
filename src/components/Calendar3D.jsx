import React, { useState } from 'react';

const Calendar3D = ({ isDark, toggleTheme }) => {
  const [currentMonth, setCurrentMonth] = useState(0); // January 2026
  const [selectionStart, setSelectionStart] = useState(null);
  const [selectionEnd, setSelectionEnd] = useState(null);
  const [hoverDay, setHoverDay] = useState(null);
  const [events, setEvents] = useState({});

  const months = [
    'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
    'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
  ];
  
  const images = [
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511593358241-7eea1f3c84e5?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?w=800&h=600&fit=crop'
  ];
  
  const year = 2026;
  const todayDate = new Date();
  const todayStamp = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate()).getTime();
  
  const getTimeStamp = (month, day) => new Date(year, month, day).getTime();

  const handleDateClick = (day) => {
    if (!day) return;
    const clickedStamp = getTimeStamp(currentMonth, day);
    
    if (!selectionStart || (selectionStart && selectionEnd)) {
      setSelectionStart({ day, month: currentMonth, stamp: clickedStamp });
      setSelectionEnd(null);
    } else {
      if (clickedStamp >= selectionStart.stamp) {
        setSelectionEnd({ day, month: currentMonth, stamp: clickedStamp });
      } else {
        setSelectionEnd(selectionStart);
        setSelectionStart({ day, month: currentMonth, stamp: clickedStamp });
      }
    }
  };

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month, year) => {
    const day = new Date(year, month, 1).getDay();
    return day === 0 ? 6 : day - 1;
  };

  const getRelativeTime = (day) => {
    const targetDate = new Date(year, currentMonth, day);
    const diffTime = targetDate.getTime() - todayStamp;
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Tomorrow";
    if (diffDays === -1) return "Yesterday";
    if (diffDays > 0) return `In ${diffDays} days`;
    return `${Math.abs(diffDays)} days ago`;
  };

  const daysInMonth = getDaysInMonth(currentMonth, year);
  const firstDay = getFirstDayOfMonth(currentMonth, year);
  
  const days = [];
  for (let i = 0; i < firstDay; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);
  while (days.length < 42) days.push(null); // pad grid
  
  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  
  const holidays = {
    0: { 26: "Republic Day" },
    1: { 15: "Maha Shivaratri" },
    2: { 3: "Holi", 20: "Id-ul-Fitr", 28: "Ram Navami" },
    3: { 2: "Mahavir Jayanti", 3: "Good Friday" },
    4: { 27: "Id-ul-Zuha (Bakrid)" },
    5: { 26: "Muharram" },
    7: { 15: "Independence Day", 27: "Milad-un-Nabi" },
    8: { 4: "Janmashtami" },
    9: { 2: "Gandhi Jayanti", 18: "Dussehra" },
    10: { 8: "Diwali", 24: "Guru Nanak Jayanti" },
    11: { 25: "Christmas Day" }
  };
  
  const nextMonth = () => setCurrentMonth((prev) => (prev + 1) % 12);
  const prevMonth = () => setCurrentMonth((prev) => (prev - 1 + 12) % 12);

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center p-6 sm:p-10 transition-colors duration-500 font-['Gilroy',sans-serif] ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-gray-200 to-gray-100'}`}>
      
      {/* Theme Toggle Button */}
      <button 
        onClick={toggleTheme}
        className={`fixed top-6 right-6 px-4 py-2 text-sm font-bold rounded-full shadow-lg transition-transform hover:scale-105 z-50 flex items-center gap-2 ${isDark ? 'bg-gray-800 text-yellow-400 border border-gray-700' : 'bg-white text-gray-800 border border-gray-200'}`}
      >
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      {/* Main 3D Container */}
      <div className="w-full max-w-[900px]" style={{ perspective: '1500px' }}>
        <div style={{ transform: 'rotateX(5deg) rotateY(-2deg)', transformStyle: 'preserve-3d', transition: 'transform 0.6s ease' }} className="relative z-10 w-full rounded-xl">
          
          {/* Top Hook Assembly */}
          <div className="absolute -top-[60px] left-1/2 -translate-x-1/2 z-20">
            <div className={`w-[30px] h-[40px] rounded-t-[15px] shadow-lg relative ${isDark ? 'bg-gradient-to-r from-gray-700 to-gray-600' : 'bg-gradient-to-r from-slate-800 to-slate-700'}`}>
              <div className={`absolute bottom-2 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full shadow-inner ${isDark ? 'bg-gray-800' : 'bg-slate-900'}`}></div>
            </div>
          </div>

          {/* Spiral Binding Header */}
          <div className="absolute -top-[30px] left-0 right-0 h-[30px] flex justify-center gap-2 z-20 overflow-hidden">
            {[...Array(50)].map((_, i) => (
              <div key={i} className={`w-2 h-7 rounded shadow-inner opacity-90 shrink-0 ${isDark ? 'bg-gradient-to-b from-gray-700 via-gray-500 to-gray-700' : 'bg-gradient-to-b from-slate-800 via-slate-600 to-slate-800'}`}></div>
            ))}
          </div>

          {/* Calendar App Background Card */}
          <div className={`rounded-xl overflow-hidden relative transform translate-z-[20px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4),0_50px_100px_-20px_rgba(0,0,0,0.25)] ${isDark ? 'bg-gray-800 text-gray-100 ring-1 ring-gray-700' : 'bg-white text-gray-800 ring-1 ring-black/5'}`}>
            
            {/* Panoramic Header containing dynamic monthly image */}
            <div className="relative h-[220px] md:h-[280px] w-full overflow-hidden bg-gray-300">
               <img src={images[currentMonth]} alt="Month Theme" className="w-full h-full object-cover block" />
               <svg className="absolute bottom-0 left-0 w-full h-[100px] md:h-[120px]" viewBox="0 0 500 120" preserveAspectRatio="none">
                 <defs>
                   <linearGradient id="wave" x1="0%" y1="0%" x2="100%" y2="0%">
                     <stop offset="0%" style={{stopColor: isDark ? '#1f2937' : '#ffffff', stopOpacity: 1}} />
                     <stop offset="100%" style={{stopColor: isDark ? '#374151' : '#f8f9fa', stopOpacity: 1}} />
                   </linearGradient>
                 </defs>
                 <path d="M0,80 Q125,40 250,80 T500,80 L500,120 L0,120 Z" fill="url(#wave)" />
               </svg>
               <div className="absolute bottom-6 right-8 text-right text-white drop-shadow-lg z-10">
                 <div className="text-5xl md:text-6xl font-black tracking-widest leading-none drop-shadow-md">{year}</div>
                 <div className="text-2xl md:text-3xl font-bold tracking-widest mt-1 drop-shadow-md">{months[currentMonth]}</div>
               </div>
            </div>

            {/* Content Container (Split into Two Columns on Desktop) */}
            <div className={`flex flex-col lg:flex-row p-6 md:p-8 gap-8 ${isDark ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-white to-gray-50'}`}>
              
              {/* Left Column: Calendar Grid */}
              <div className="flex-1">
                <div className="grid grid-cols-7 gap-y-2 gap-x-0 mb-4">
                  {weekDays.map((w, i) => (
                    <div key={w} className={`text-center text-xs font-bold tracking-wide ${i >= 5 ? (isDark ? 'text-gray-500' : 'text-gray-400') : (isDark ? 'text-gray-400' : 'text-gray-500')}`}>{w}</div>
                  ))}
                </div>
                
                <div className="grid grid-cols-7 gap-y-1 md:gap-y-2 gap-x-0">
                  {days.map((day, ix) => {
                    const isWeekend = ix % 7 >= 5;
                    const holidayName = day ? holidays[currentMonth]?.[day] : null;
                    
                    let isStart = false, isEnd = false, isBetween = false, isToday = false;
                    const hasEvent = day && events[`${currentMonth}-${day}`];

                    if (day) {
                      const currentStamp = getTimeStamp(currentMonth, day);
                      isToday = currentStamp === todayStamp;
                      isStart = selectionStart && selectionStart.stamp === currentStamp;
                      isEnd = selectionEnd && selectionEnd.stamp === currentStamp;
                      if (!isStart && !isEnd && selectionStart) {
                        const endStamp = selectionEnd ? selectionEnd.stamp : (hoverDay ? hoverDay.stamp : null);
                        if (endStamp && ((currentStamp >= selectionStart.stamp && currentStamp <= endStamp) || (currentStamp <= selectionStart.stamp && currentStamp >= endStamp))) {
                          isBetween = true;
                        }
                      }
                    }
                    
                    const isSelected = isStart || isEnd;
                    
                    // Tailwind coloring logic
                    let bgClass = "bg-transparent";
                    let textClass = isDark ? "text-gray-300" : "text-gray-800";
                    if (isWeekend) textClass = isDark ? "text-gray-500" : "text-gray-400";
                    
                    if (isSelected) {
                      bgClass = holidayName ? "bg-red-500" : (isDark ? "bg-indigo-500" : "bg-slate-700");
                      textClass = "text-white font-bold";
                    } else if (isBetween) {
                      bgClass = holidayName ? "bg-red-100 dark:bg-red-900/30" : (isDark ? "bg-indigo-900/40" : "bg-slate-100");
                      textClass = isDark ? "text-gray-200" : "text-gray-900";
                    } else if (holidayName) {
                      textClass = "text-red-500 font-bold";
                    } else if (isToday) {
                      textClass = "text-green-600 dark:text-green-400 font-bold";
                      bgClass = "bg-green-50 dark:bg-green-900/40";
                    }

                    // Border radiuses for ranges seamless wrapping
                    let roundedClass = "rounded-lg"; 
                    if (isStart && !isEnd && selectionEnd) roundedClass = "rounded-l-lg rounded-r-none";
                    if (isEnd && !isStart) roundedClass = "rounded-r-lg rounded-l-none";
                    if (isBetween) roundedClass = "rounded-none";

                    return (
                      <div 
                        key={ix}
                        title={holidayName || (isToday ? "Today" : undefined)}
                        onClick={() => handleDateClick(day)}
                        onMouseEnter={() => { if (day) setHoverDay({ day, month: currentMonth, stamp: getTimeStamp(currentMonth, day) }); }}
                        onMouseLeave={() => { if (day) setHoverDay(null); }}
                        className={`
                          relative flex flex-col items-center justify-center w-full aspect-square text-[15px] transition-colors overflow-hidden
                          ${day ? 'cursor-pointer' : 'opacity-0 pointer-events-none'}
                          ${bgClass} ${textClass} ${roundedClass}
                          ${isToday && !isSelected && !isBetween ? 'ring-2 ring-inset ring-green-400/60 dark:ring-green-400/30 shadow-sm' : ''}
                        `}
                      >
                        <span className="relative z-10">{day}</span>
                        <div className="absolute bottom-1.5 flex gap-1 z-10">
                          {holidayName && <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : 'bg-red-500'}`} />}
                          {hasEvent && <div className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : (isDark ? 'bg-indigo-400' : 'bg-slate-500')}`} />}
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                {/* Embedded Navigation */}
                <div className="flex justify-between mt-8 gap-4">
                  <button onClick={prevMonth} className={`flex-1 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md hover:-translate-y-0.5 border ${isDark ? 'bg-gray-800 border-gray-600 hover:bg-gray-700 text-gray-200' : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-white'}`}>
                    &larr; Previous Month
                  </button>
                  <button onClick={nextMonth} className={`flex-1 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md hover:-translate-y-0.5 border ${isDark ? 'bg-gray-800 border-gray-600 hover:bg-gray-700 text-gray-200' : 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-white'}`}>
                    Next Month &rarr;
                  </button>
                </div>
              </div>

              {/* Right Column: Details Side Panel */}
              <div className="w-full lg:w-[320px] shrink-0 mt-4 lg:mt-0">
                <div className={`h-full min-h-[140px] p-5 rounded-2xl border flex flex-col ${isDark ? 'bg-gray-800/80 border-gray-600 shadow-inner' : 'bg-slate-50/80 border-slate-200 shadow-sm'}`}>
                   {selectionStart && !selectionEnd ? (
                      <>
                        <div className="flex justify-between items-center mb-3">
                          <div className={`text-[15px] font-black ${isDark ? 'text-gray-100' : 'text-slate-900'}`}>{months[selectionStart.month]} {selectionStart.day}, {year}</div>
                          <div className={`text-xs font-bold px-2.5 py-1 rounded-full ${isDark ? 'bg-indigo-900/70 text-indigo-300' : 'bg-indigo-50 text-indigo-600 shadow-sm'}`}>
                            {selectionStart.month === currentMonth ? getRelativeTime(selectionStart.day) : 'Selected Date'}
                          </div>
                        </div>
                        <div className="h-6 mb-3">
                          {holidays[selectionStart.month]?.[selectionStart.day] && (
                            <div className="text-sm text-red-500 font-bold flex items-center gap-1.5">
                              <span>🎉</span> {holidays[selectionStart.month][selectionStart.day]}
                            </div>
                          )}
                        </div>
                        <input
                          type="text"
                          value={events[`${selectionStart.month}-${selectionStart.day}`] || ''}
                          onChange={(e) => setEvents({ ...events, [`${selectionStart.month}-${selectionStart.day}`]: e.target.value })}
                          placeholder="Add an event note for this date..."
                          className={`w-full p-3 rounded-xl text-sm font-semibold outline-none transition-colors border shadow-sm ${isDark ? 'bg-gray-900 border-gray-600 focus:border-indigo-400 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-200 focus:border-slate-400 text-slate-800 placeholder-gray-400'}`}
                        />
                      </>
                   ) : selectionStart && selectionEnd ? (
                      <>
                        <div className="flex justify-between items-center mb-3">
                          <div className={`text-[15px] font-black tracking-tight ${isDark ? 'text-gray-100' : 'text-slate-900'}`}>
                            {months[selectionStart.month].substring(0,3)} {selectionStart.day} - {months[selectionEnd.month].substring(0,3)} {selectionEnd.day}
                          </div>
                          <div className={`text-xs font-bold px-2.5 py-1 rounded-full ${isDark ? 'bg-indigo-900/70 text-indigo-300' : 'bg-indigo-50 text-indigo-600 shadow-sm'}`}>
                            {Math.round((selectionEnd.stamp - selectionStart.stamp) / (1000 * 60 * 60 * 24)) + 1} days
                          </div>
                        </div>
                        <div className="h-6 mb-3">
                          <div className={`text-xs font-bold uppercase tracking-wide flex items-center gap-1.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                             Range selected. Notes apply to interval.
                          </div>
                        </div>
                        <input
                          type="text"
                          value={events[`range-${selectionStart.stamp}-${selectionEnd.stamp}`] || ''}
                          onChange={(e) => setEvents({ ...events, [`range-${selectionStart.stamp}-${selectionEnd.stamp}`]: e.target.value })}
                          placeholder="Add an event for this duration..."
                          className={`w-full p-3 rounded-xl text-sm font-semibold outline-none transition-colors border shadow-sm ${isDark ? 'bg-gray-900 border-gray-600 focus:border-indigo-400 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-200 focus:border-slate-400 text-slate-800 placeholder-gray-400'}`}
                        />
                      </>
                   ) : (
                      <div className={`flex-1 flex flex-col justify-center items-center text-[15px] font-bold ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                         <span className="mb-1">Select a Start Date...</span>
                         <span className="text-xs font-medium">Click and set a range!</span>
                      </div>
                   )}
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar3D;
