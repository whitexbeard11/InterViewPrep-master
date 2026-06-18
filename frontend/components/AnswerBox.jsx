import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

const SUPPORTED_LANGUAGES = ['javascript', 'typescript', 'cpp', 'java', 'python', 'css'];

const AnswerBox = ({ text }) => {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1500);
  };

  return (
    <div className="space-y-4 text-white w-[80%]">
      <ReactMarkdown
        children={text}
        components={{
          p({ children }) {
            // Use <div> instead of <p> to avoid hydration errors with <pre> inside
            return <div className="text-white">{children}</div>;
          },
          code({ inline, className, children }) {
            const match = /language-(\w+)/.exec(className || '');
            let language = match?.[1]?.toLowerCase();
            const codeString = String(children).trim();

            // Fix Prism compatibility
            if (language === 'c++') language = 'cpp';

            if (inline) {
              return (
                <code className="bg-gray-800 text-white px-1 rounded font-mono text-sm font-semibold">
                  {children}
                </code>
              );
            }

            if (SUPPORTED_LANGUAGES.includes(language)) {
              return (
                <div className="relative my-4 rounded-lg overflow-hidden border border-gray-700 bg-[#1e1e1e]">
                  <div className="flex justify-between items-center px-4 py-2 bg-[#2a2a2a] border-b border-gray-700 text-xs text-gray-300 uppercase font-semibold">
                    <span>{language}</span>
                    <button
                      onClick={() => handleCopy(codeString)}
                      className="text-xs text-white hover:text-black px-2 py-1 rounded transition-all"
                    >
                      {copiedCode === codeString ? 'Copied!' : 'Copy'}
                    </button>
                  </div>
                  <SyntaxHighlighter
                    language={language}
                    style={oneDark}
                    customStyle={{
                      margin: 0,
                      padding: '0.75rem',
                      fontSize: '14px',
                      backgroundColor: '#1e1e1e',
                      lineHeight: '1.4',
                    }}
                    wrapLongLines
                    PreTag="div"
                  >
                    {codeString}
                  </SyntaxHighlighter>
                </div>
              );
            }

            // Fallback for unsupported languages
            return <pre className="text-sm text-white">{codeString}</pre>;
          }
        }}
      />
    </div>
  );
};

export default AnswerBox;
