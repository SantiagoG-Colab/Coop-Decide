
import React, { useState, useRef } from 'react';
import { Criterion } from '../types';
import { ArrowRightIcon, Bars3Icon, TrashIcon, PencilIcon } from './icons';

interface CriteriaSetupProps {
  initialCriteria: Criterion[];
  onComplete: (criteria: Criterion[]) => void;
}

const CriteriaSetup: React.FC<CriteriaSetupProps> = ({ initialCriteria, onComplete }) => {
  const [criteria, setCriteria] = useState<Criterion[]>(initialCriteria);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const handleDragStart = (e: React.DragEvent<HTMLLIElement>, position: number) => {
    dragItem.current = position;
  };

  const handleDragEnter = (e: React.DragEvent<HTMLLIElement>, position: number) => {
    dragOverItem.current = position;
  };

  const handleDrop = (e: React.DragEvent<HTMLLIElement>) => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    const copyListItems = [...criteria];
    const dragItemContent = copyListItems[dragItem.current];
    copyListItems.splice(dragItem.current, 1);
    copyListItems.splice(dragOverItem.current, 0, dragItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    setCriteria(copyListItems);
  };
  
  const handleRemoveCriterion = (index: number) => {
    setCriteria(criteria.filter((_, i) => i !== index));
  };
  
  const handleStartEditing = (index: number, text: string) => {
    setEditingIndex(index);
    setEditingText(text);
  };

  const handleSaveEdit = (index: number) => {
    if(editingText.trim()){
        const updatedCriteria = [...criteria];
        updatedCriteria[index] = editingText.trim();
        setCriteria(updatedCriteria);
    }
    setEditingIndex(null);
    setEditingText('');
  };
  
  const handleSubmit = () => {
    if (criteria.length >= 5 && criteria.length <= 7) {
      onComplete(criteria);
    } else {
      alert("Please select between 5 and 7 criteria to ensure a focused and effective decision.");
    }
  };
  
  const criteriaCount = criteria.length;
  const isValidCount = criteriaCount >= 5 && criteriaCount <= 7;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Step 2: Refine Criteria</h2>
        <p className="mt-2 text-lg text-slate-400">Drag to rank, edit, and delete criteria to finalize your evaluation list. Aim for 5-7 of the most important factors.</p>
      </div>

      <div className="p-8 bg-transparent rounded-xl border border-slate-700">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Your Criteria</h3>
            <span className={`px-3 py-1 text-sm font-bold rounded-full ${isValidCount ? 'bg-green-500/20 text-green-300' : 'bg-yellow-500/20 text-yellow-300'}`}>
                {criteriaCount} selected (5-7 recommended)
            </span>
        </div>
        <ul className="space-y-3">
          {criteria.map((criterion, index) => (
            <li
              key={index}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragEnter={(e) => handleDragEnter(e, index)}
              onDragEnd={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg cursor-grab active:cursor-grabbing"
            >
              <Bars3Icon className="text-2xl text-slate-500 flex-shrink-0" />
              {editingIndex === index ? (
                 <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    onBlur={() => handleSaveEdit(index)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit(index)}
                    className="flex-grow bg-slate-700 text-white px-3 py-1 rounded-md"
                    autoFocus
                />
             ) : (
                <p className="flex-grow text-slate-200">{criterion}</p>
             )}
              <button onClick={() => handleStartEditing(index, criterion)} className="p-2 text-slate-400 hover:text-white transition-colors"><PencilIcon className="text-lg"/></button>
              <button onClick={() => handleRemoveCriterion(index)} className="p-2 text-slate-400 hover:text-red-400 transition-colors"><TrashIcon className="text-lg"/></button>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={!isValidCount}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 font-semibold text-white bg-brand-accent rounded-lg shadow-md transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          Confirm Criteria & Continue
          <ArrowRightIcon className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default CriteriaSetup;
