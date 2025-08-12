import React, { useRef, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sendMessageWithAI, loadOlderMessages } from '../../redux/chatSlice';
import ChatBubble from '../../components/ChatBubble';
import MessageInput from '../../components/MessageInput';
import { useParams } from 'react-router-dom';
import LoadingSkeleton from '../../components/LoadingSkeleton';
import copy from 'copy-to-clipboard';
import { toast } from 'react-toastify';

export default function ChatroomPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const chatroom = useSelector((state) =>
    state.chat.chatrooms.find((c) => c.id === id)
  );
  const [loadingOlder, setLoadingOlder] = useState(false);
  const [page, setPage] = useState(1);
  const listRef = useRef();

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [chatroom?.messages?.length]);

  const handleSend = (text, image) => {
    dispatch(sendMessageWithAI(chatroom.id, text, image));
  };

  const handleCopy = (text) => {
    copy(text);
    toast.info('Copied to clipboard');
  };

  const handleLoadOlder = () => {
    if (loadingOlder) return;
    setLoadingOlder(true);
    dispatch(loadOlderMessages(chatroom.id, page + 1));
    setPage((p) => p + 1);
    setTimeout(() => setLoadingOlder(false), 800);
  };

  if (!chatroom) return <div className="p-4">No chat found</div>;

  return (
    <div className="flex flex-col h-[70vh] border rounded bg-white dark:bg-gray-800">
      <div className="p-3 border-b">
        <h2 className="font-semibold">{chatroom.title}</h2>
      </div>
      <div ref={listRef} className="flex-1 overflow-auto p-3 flex flex-col">
        <button
          onClick={handleLoadOlder}
          className="px-2 py-1 border rounded mb-3"
        >
          Load older
        </button>
        {loadingOlder && <LoadingSkeleton className="h-8 w-32 mb-2" />}
        {chatroom.messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${
              m.sender === 'gemini' ? 'justify-start' : 'justify-end'
            }`}
          >
            <ChatBubble m={m} onCopy={handleCopy} />
          </div>
        ))}
      </div>
      <MessageInput onSend={handleSend} />
    </div>
  );
}
