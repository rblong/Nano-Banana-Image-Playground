
import React from 'react';
import { UseCase } from '../types';

interface UseCaseSelectorProps {
  categories: [string, UseCase[]][];
  selectedUseCase: UseCase | null;
  onSelect: (useCase: UseCase) => void;
}

const StepNumber: React.FC<{ number: string }> = ({ number }) => (
    <div className="absolute -left-4 -top-3 flex items-center justify-center w-8 h-8 bg-sky-500 rounded-full text-white font-bold text-sm border-4 border-slate-900">
        {number}
    </div>
);


export const UseCaseSelector: React.FC<UseCaseSelectorProps> = ({ categories, selectedUseCase, onSelect }) => {
  return (
    <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700/50 relative">
        <StepNumber number="1" />
        <h2 className="text-xl font-semibold mb-4 text-white">Select a Playbook</h2>
        <div className="space-y-6 max-h-[80vh] overflow-y-auto pr-2">
        {categories.map(([category, useCases]) => (
            <div key={category}>
            <h3 className="text-sm font-semibold text-sky-400 uppercase tracking-wider mb-3">{category}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {useCases.map((useCase) => (
                <button
                    key={useCase.id}
                    onClick={() => onSelect(useCase)}
                    className={`p-4 rounded-lg text-left transition-all duration-200 border-2 ${
                    selectedUseCase?.id === useCase.id
                        ? 'bg-sky-500/20 border-sky-500 ring-2 ring-sky-500/50'
                        : 'bg-slate-700/50 border-slate-600/50 hover:bg-slate-700 hover:border-slate-500'
                    }`}
                >
                    <p className="font-semibold text-white">{useCase.title}</p>
                    <p className="text-xs text-slate-400 mt-1">{useCase.description}</p>
                </button>
                ))}
            </div>
            </div>
        ))}
        </div>
    </div>
  );
};
