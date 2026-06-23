import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../context/SoundContext';
import FieldError from './FieldError';

const TextareaField = ({ name, placeholder, register, required, error, errorMessage, rows = 3 }) => {
  const { themeData } = useTheme();
  const { playSound } = useSound();

  return (
    <>
      <textarea
        placeholder={placeholder}
        rows={rows}
        {...register(name, { required })}
        className={`input-glow w-full resize-none ${error ? 'border-red-500/70' : ''}`}
        style={{ borderColor: error ? '#f43f5e' : themeData.primary }}
        onMouseEnter={() => playSound('hover')}
      />
      {error && <FieldError message={errorMessage} />}
    </>
  );
};

export default TextareaField;
