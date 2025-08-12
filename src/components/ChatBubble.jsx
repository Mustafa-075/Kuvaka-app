import React from 'react';
import { niceTime } from '../utils/time';

export default function ChatBubble({ m, onCopy }) {
  const isAI = m.sender === 'gemini';
  return (
    <div
      className={`max-w-[80%] p-2 my-1 rounded-md ${
        isAI
          ? 'bg-gray-100 dark:bg-gray-800 self-start'
          : 'bg-blue-600 text-white self-end'
      }`}
    >
      {m.text && <div className="text-sm whitespace-pre-wrap">{m.text}</div>}
      {m.image && (
        <img
          src={m.image}
          alt="img"
          className="w-24 h-24 object-cover rounded mt-2"
        />
      )}
      <div className="text-xs text-gray-500 mt-1 flex justify-between">
        <span>{niceTime(m.createdAt)}</span>
        {m.text && (
          <button
            onClick={() => onCopy(m.text)}
            className="ml-2 text-xs hover:underline"
          >
            Copy
          </button>
        )}
      </div>
    </div>
  );
}
