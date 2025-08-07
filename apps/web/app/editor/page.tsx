'use client';
import Editor from '@monaco-editor/react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function EditorPage() {
  const [code, setCode] = useState('// Write your code here');

  const handleFixCode = async () => {
    const res = await fetch('/api/agents/fixer', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    const data = await res.json();
    setCode(data.fixedCode);
  };

  return (
    <div className="p-4 space-y-4">
      <Editor
        height="60vh"
        defaultLanguage="javascript"
        defaultValue={code}
        onChange={(value) => setCode(value || '')}
      />
      <Button onClick={handleFixCode}>💡 Fix with AI</Button>
    </div>
  );
}