'use client';

import { useChat } from 'ai/react';
import { SymptomLogger, DatePicker } from '@/components/library';
import { useState, useEffect, useRef } from 'react';

const COMPONENT_MAP: Record<string, React.ComponentType> = {
  SymptomLogger,
  DatePicker,
};

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();
  const [renderedComponents, setRenderedComponents] = useState<Record<number, string[]>>({});
  
  // Track which components have been identified to avoid duplicates in the same response
  const processedRef = useRef<Record<number, Set<string>>>({});

  useEffect(() => {
    messages.forEach((m, idx) => {
      if (m.role === 'assistant') {
        const matches = m.content.match(/\[COMPONENT:(\w+)\]/g);
        if (matches) {
          if (!processedRef.current[idx]) processedRef.current[idx] = new Set();
          
          const newComponents: string[] = [];
          matches.forEach((match) => {
            const type = match.replace('[COMPONENT:', '').replace(']', '');
            if (!processedRef.current[idx].has(type)) {
              processedRef.current[idx].add(type);
              newComponents.push(type);
            }
          });

          if (newComponents.length > 0) {
            setRenderedComponents((prev) => ({
              ...prev,
              [idx]: [...(prev[idx] || []), ...newComponents],
            }));
          }
        }
      }
    });
  }, [messages]);

  const renderTextWithoutMarkers = (content: string) => {
    return content.replace(/\[COMPONENT:(\w+)\]/g, (match, type) => {
      // Return a placeholder or just space to avoid abrupt jumps
      return "";
    }).trim();
  };

  return (
    <div className="flex flex-col w-full max-w-2xl py-24 mx-auto stretch">
      <h1 className="text-2xl font-bold mb-8 text-center italic">Streaming Intent PoC</h1>
      
      <div className="space-y-4 mb-24">
        {messages.map((m, idx) => (
          <div key={m.id} className="whitespace-pre-wrap">
            <div className={`p-4 rounded-lg ${m.role === 'user' ? 'bg-gray-100 ml-12' : 'bg-white border mr-12'}`}>
              <span className="font-bold block mb-1">{m.role === 'user' ? 'You' : 'Agent'}</span>
              {renderTextWithoutMarkers(m.content)}
              
              {/* Incremental Component Mounting */}
              <div className="mt-2">
                {renderedComponents[idx]?.map((type, cIdx) => {
                  const Component = COMPONENT_MAP[type];
                  return Component ? <Component key={cIdx} /> : null;
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="fixed bottom-0 w-full max-w-2xl p-4 bg-white border-t">
        <input
          className="w-full p-3 border border-gray-300 rounded shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={input}
          placeholder="Try 'I have a headache' or 'Schedule an appointment'..."
          onChange={handleInputChange}
        />
      </form>
    </div>
  );
}
