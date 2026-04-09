import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { Save, Trash2 } from 'lucide-react';

export function Notes({ currentDate, selectedDate }) {
  const [notes, setNotes] = useState('');
  const storageKey = selectedDate 
    ? `calendar-notes-${format(selectedDate, 'yyyy-MM-dd')}` 
    : `calendar-notes-${format(currentDate, 'yyyy-MM')}`;

  const heading = selectedDate ? format(selectedDate, 'MMM do, yyyy') : format(currentDate, 'MMMM yyyy');

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setNotes(saved);
    } else {
      setNotes('');
    }
  }, [storageKey]);

  const handleSave = () => {
    localStorage.setItem(storageKey, notes);
  };

  const handleClear = () => {
    setNotes('');
    localStorage.removeItem(storageKey);
  };

  return (
    <div className="lg:w-64 xl:w-72 flex flex-col pt-6 lg:pt-0 lg:pr-8 lg:border-r border-gray-200 dark:border-gray-800 border-t lg:border-t-0 mt-6 lg:mt-0">
      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Notes</h3>
      <p className="text-xs text-blue-500 font-semibold mb-4">{heading}</p>
      
      <div className="flex-1 relative min-h-[200px]">
         <textarea
          className="absolute inset-0 w-full h-full bg-transparent resize-none outline-none text-sm text-gray-700 dark:text-gray-300 leading-relaxed custom-scrollbar"
          placeholder="Write your notes here..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          style={{
            backgroundImage: 'repeating-linear-gradient(transparent, transparent 27px, rgba(100,100,100,0.1) 28px)',
            lineHeight: '28px',
            paddingTop: '3px'
          }}
        />
      </div>

      <div className="flex gap-2 mt-4 pt-4">
        <button 
          onClick={handleSave}
          className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold bg-gray-900 dark:bg-white text-white dark:text-gray-900 py-2 rounded-lg hover:opacity-90 transition active:scale-95"
        >
          <Save size={14} /> Save
        </button>
        <button 
          onClick={handleClear}
          className="flex items-center justify-center text-xs font-semibold bg-red-50 dark:bg-red-900/20 text-red-500 p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/40 transition active:scale-95"
          title="Clear Note"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
