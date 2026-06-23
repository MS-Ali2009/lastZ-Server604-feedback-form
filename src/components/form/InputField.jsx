import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useSound } from '../../context/SoundContext';
import FieldError from './FieldError';

const InputField = ({ name, type = 'text', placeholder, register, required, error, errorMessage }) => {
  const { themeData } = useTheme();
  const { playSound } = useSound();

  return (
    <>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name, { required })}
        className={`input-glow w-full ${error ? 'border-cyberRed/50 focus:border-theme-primary' : ''}`}
        style={{ borderColor: themeData.primary }}
        onMouseEnter={() => playSound('hover')}
      />
      {error && <FieldError message={errorMessage} />}
    </>
  );
};

export default InputField;
