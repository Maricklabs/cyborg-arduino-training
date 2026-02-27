'use client';

import { useState } from 'react';

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({ code, language = 'cpp', title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="relative my-4 rounded-xl overflow-hidden border-2 border-[#003d06] shadow-lg">
      {title && (
        <div className="bg-[#003d06] px-4 py-3 text-sm font-semibold text-white flex items-center gap-2">
          <i className="fas fa-file-code"></i>
          {title}
        </div>
      )}
      <div className="relative">
        <pre className="bg-gray-900 text-gray-100 p-4 overflow-x-auto text-sm md:text-base">
          <code className={`language-${language}`}>{code}</code>
        </pre>
        <button
          onClick={copyToClipboard}
          className="absolute top-2 right-2 bg-[#003d06] hover:bg-[#005a0a] text-white px-4 py-2 rounded-lg text-sm transition duration-300 flex items-center gap-2 shadow-md"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <i className="fas fa-check"></i>
              <span>Copied!</span>
            </>
          ) : (
            <>
              <i className="fas fa-copy"></i>
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
