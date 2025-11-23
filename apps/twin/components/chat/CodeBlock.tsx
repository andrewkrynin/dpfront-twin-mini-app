'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  children: string;
  className?: string;
  inline?: boolean;
}

export const CodeBlock = ({ children, className, inline }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Extract language from className (format: language-xxx)
  const language = className?.replace('language-', '') || 'text';

  // Inline code
  if (inline) {
    return (
      <code className="bg-[#F3F4FF] text-[#5800C3] px-1.5 py-0.5 rounded text-[0.875em] font-mono">
        {children}
      </code>
    );
  }

  // Code block
  return (
    <div className="relative group my-4 rounded-lg overflow-hidden bg-[#1E1E1E] border border-[#E5E7EB]">
      {/* Header with language and copy button */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#2D2D2D] border-b border-[#3E3E3E]">
        <span className="text-xs text-[#A0A0A0] font-mono uppercase">{language}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-1 rounded hover:bg-[#3E3E3E] transition-colors text-[#A0A0A0] hover:text-white"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={14} />
              <span className="text-xs">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span className="text-xs">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <pre className="overflow-x-auto p-4">
        <code className="text-sm font-mono text-[#D4D4D4] leading-relaxed">{children}</code>
      </pre>
    </div>
  );
};
