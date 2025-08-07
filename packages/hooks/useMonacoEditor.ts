'use client';
import { useState } from 'react';

export const useMonacoEditor = () => {
  const [code, setCode] = useState('// Example code');

  return { code, setCode };
};