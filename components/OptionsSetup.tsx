
import React, { useState } from 'react';
import { Option } from '../types';
import { ArrowRightIcon, PlusIcon, TrashIcon, PencilIcon } from './icons';

interface OptionsSetupProps {
  initialOptions: Option[];
  onComplete: (options: Option[]) => void;
}

const OptionsSetup: React.FC<OptionsSetupProps> = ({ initialOptions, onComplete }) => {
  const [options, setOptions] = useState<Option[]>(initialOptions);
  const [newOption, setNewOption] = useState('');
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');

  const handleAddOption = () => {
    if (newOption.trim()) {
      setOptions([...options, newOption.trim()]);
      setNewOption('');
    }
  };

  const handleRemoveOption = (index: number) => {
    setOptions(options.filter((_, i) => i !== index));
  };

  const handleStartEditing = (index: number, text: string) => {
    setEditingIndex(index);
    setEditingText(text);
  };

  const handleSaveEdit = (index: number) => {
    const updatedOptions = [...options];
    updatedOptions[index] = editingText.trim();
    setOptions(updatedOptions);
    setEditingIndex(null);
    setEditingText('');
  };

  const handleSubmit = () => {
    if (options.length >= 2) {
      onComplete(options);
    } else {
      alert("Please provide at least two options to compare.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white">Step 1: Confirm Options</h2>
        <p className="mt-2 text-lg text-slate-400">Review, add, or remove the potential solutions for this decision. These are the choices you will ultimately be ranked on.</p>
      </div>

      <div className="p-8 bg-transparent rounded-xl border border-slate-700 space-y-4">
        {options.map((option, index) => (
          <div key={index} className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg">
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
                <p className="flex-grow text-slate-200">{option}</p>
             )}
            <button onClick={() => handleStartEditing(index, option)} className="p-2 text-slate-400 hover:text-white transition-colors"><PencilIcon className="text-lg"/></button>
            <button onClick={() => handleRemoveOption(index)} className="p-2 text-slate-400 hover:text-red-400 transition-colors"><TrashIcon className="text-lg"/></button>
          </div>
        ))}
         {options.length === 0 && (
             <p className="text-center text-slate-500 italic py-4">No options defined yet. Add some below.</p>
         )}
      </div>
      
      <div className="mt-6 flex gap-4 p-4 bg-slate-800/50 rounded-lg">
        <input
          type="text"
          value={newOption}
          onChange={(e) => setNewOption(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddOption()}
          placeholder="Add a new option..."
          className="flex-grow px-4 py-2 bg-slate-800 border border-slate-600 text-white rounded-md focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition"
        />
        <button
          onClick={handleAddOption}
          className="flex items-center justify-center gap-2 px-5 py-2.5 font-semibold text-white bg-slate-700 rounded-lg hover:bg-slate-600 focus:outline-none transition-all text-sm"
        >
          <PlusIcon className="text-lg" />
          Add
        </button>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={options.length < 2}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 font-semibold text-white bg-brand-accent rounded-lg shadow-md transition-all hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent disabled:bg-slate-600 disabled:cursor-not-allowed"
        >
          Confirm Options & Continue
          <ArrowRightIcon className="text-lg" />
        </button>
      </div>
    </div>
  );
};

export default OptionsSetup;
