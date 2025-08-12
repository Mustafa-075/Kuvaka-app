import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createChatroom, deleteChatroom } from "../../redux/chatSlice";
;
import SearchBar from '../../components/SearchBar';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const chatrooms = useSelector((state) => state.chat.chatrooms);
  const [q, setQ] = useState('');

  const filtered = useMemo(() => {
    return q
      ? chatrooms.filter((c) =>
          c.title.toLowerCase().includes(q.toLowerCase())
        )
      : chatrooms;
  }, [q, chatrooms]);

  const handleCreate = () => {
    const title = `Chat ${new Date().toLocaleTimeString()}`;
    dispatch(createChatroom(title));
    toast.success('Chatroom created');
  };

  const handleDelete = (id) => {
    dispatch(deleteChatroom(id));
    toast.info('Chatroom deleted');
  };

  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="w-full md:w-80 border rounded p-2 bg-white dark:bg-gray-800">
        <div className="flex items-center gap-2 mb-3">
          <button
            onClick={handleCreate}
            className="px-3 py-1 bg-green-600 text-white rounded"
          >
            + New
          </button>
          <SearchBar value={q} onChange={setQ} placeholder="Search chats..." />
        </div>
        <div className="space-y-2 max-h-[60vh] overflow-auto">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="p-2 rounded cursor-pointer flex justify-between hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => navigate(`/chat/${c.id}`)}
            >
              <div>
                <div className="font-medium">{c.title}</div>
                <div className="text-xs text-gray-500">
                  {c.messages.length} messages
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(c.id);
                }}
                className="text-red-500 text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
      <div className="flex-1 border rounded p-2 bg-white dark:bg-gray-800">
        <div className="text-gray-500">Select a chat to start messaging.</div>
      </div>
    </div>
  );
}
