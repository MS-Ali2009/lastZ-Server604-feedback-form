import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../context/SoundContext';
import FieldError from './FieldError';

const SelectField = ({ name, options, register, required, error, placeholder = 'Choose Option', errorMessage }) => {
  const { themeData } = useTheme();
  const { playSound } = useSound();

  return (
    <>
      <select
        {...register(name, { required })}
        className="input-glow w-full appearance-none bg-deepNavy/10"
        style={{ borderColor: themeData.primary }}
        onMouseEnter={() => playSound('hover')}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-deepNavy text-white">
            {opt}
          </option>
        ))}
      </select>
      {error && <FieldError message={errorMessage} />}
    </>
  );
};

export default SelectField;
