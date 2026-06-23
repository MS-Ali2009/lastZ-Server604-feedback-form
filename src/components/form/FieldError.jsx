import React from 'react';

const FieldError = ({ message = 'Required Field' }) => (
  <span className="text-[10px] text-cyberRed font-orbitron uppercase tracking-widest mt-1 block">
    {message}
  </span>
);

export default FieldError;
