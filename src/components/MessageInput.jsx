import React, { useRef, useState } from 'react';

export default function MessageInput({ onSend }) {
  const [text, setText] = useState('');
  const [filePreview, setFilePreview] = useState(null);
  const fileRef = useRef();

  function attach(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setFilePreview({ url });
  }

  function submit(e) {
    e.preventDefault();
    if (!text.trim() && !filePreview) return;
    onSend(text.trim(), filePreview?.url || null);
    setText('');
    if (fileRef.current) fileRef.current.value = '';
    setFilePreview(null);
  }

  return (
    <form onSubmit={submit} className="p-2 border-t flex gap-2 items-center">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a message..."
        className="flex-1 border rounded p-2"
      />
      <input
        type="file"
        ref={fileRef}
        onChange={attach}
        className="hidden"
        id="file-input"
      />
      <label
        htmlFor="file-input"
        className="px-3 py-2 border rounded cursor-pointer"
      >
        📎
      </label>
      <button
        type="submit"
        className="px-3 py-2 bg-blue-600 text-white rounded"
      >
        Send
      </button>
      {filePreview && (
        <img
          src={filePreview.url}
          alt="preview"
          className="w-12 h-12 object-cover rounded"
        />
      )}
    </form>
  );
}
