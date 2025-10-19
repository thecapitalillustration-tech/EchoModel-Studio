import React, { useState } from 'react';
import { Button } from './ui/Button';
import { GENDERS, ETHNICITIES, AGES, EXPRESSIONS, HAIR_STYLES, MAKEUP_STYLES } from '../constants';
import type { ModelGenerationParams } from '../types';

interface ModelConstructorProps {
  onGenerate: (params: ModelGenerationParams) => void;
  onCancel: () => void;
  isLoading: boolean;
}

export const ModelConstructor: React.FC<ModelConstructorProps> = ({ onGenerate, onCancel, isLoading }) => {
  const [params, setParams] = useState<ModelGenerationParams>({
    gender: GENDERS[0],
    ethnicity: ETHNICITIES[0],
    age: AGES[0],
    expression: EXPRESSIONS[0],
    hairStyle: HAIR_STYLES[0],
    makeupStyle: MAKEUP_STYLES[0],
  });

  const handleGenerate = () => {
    onGenerate(params);
  };

  const handleChange = <K extends keyof ModelGenerationParams>(
    key: K,
    value: ModelGenerationParams[K]
  ) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-brand-secondary p-8 rounded-lg shadow-2xl w-full max-w-lg animate-fade-in">
        <h2 className="text-2xl font-bold mb-6 text-center">Construct Your EchoModel</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectInput label="Gender" options={GENDERS} value={params.gender} onChange={(e) => handleChange('gender', e.target.value)} />
          <SelectInput label="Ethnicity" options={ETHNICITIES} value={params.ethnicity} onChange={(e) => handleChange('ethnicity', e.target.value)} />
          <SelectInput label="Age Range" options={AGES} value={params.age} onChange={(e) => handleChange('age', e.target.value)} />
          <SelectInput label="Base Expression" options={EXPRESSIONS} value={params.expression} onChange={(e) => handleChange('expression', e.target.value)} />
          <SelectInput label="Hair Style" options={HAIR_STYLES} value={params.hairStyle} onChange={(e) => handleChange('hairStyle', e.target.value)} />
          <SelectInput label="Makeup Style" options={MAKEUP_STYLES} value={params.makeupStyle} onChange={(e) => handleChange('makeupStyle', e.target.value)} />
        </div>
        <div className="mt-8 flex justify-end gap-4">
          <Button variant="secondary" onClick={onCancel} disabled={isLoading}>Cancel</Button>
          <Button onClick={handleGenerate} isLoading={isLoading}>Generate Model (5 Credits)</Button>
        </div>
      </div>
    </div>
  );
};

interface SelectInputProps {
    label: string;
    options: readonly string[];
    value: string;
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SelectInput: React.FC<SelectInputProps> = ({ label, options, value, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-400 mb-1">{label}</label>
        <select value={value} onChange={onChange} className="w-full bg-brand-primary border border-gray-600 rounded-md p-2 focus:ring-brand-accent focus:border-brand-accent">
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);
