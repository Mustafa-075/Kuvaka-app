import { createSlice, nanoid } from '@reduxjs/toolkit';
import { timeNowISO } from '../utils/time';
import { throttle } from '../utils/throttle';
import { toast } from 'react-toastify';
import { dummyMessages } from '../utils/dummyMessages';

const initialState = {
  chatrooms: [],
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    createChatroom: {
      reducer(state, action) {
        state.chatrooms.unshift(action.payload);
      },
      prepare(title) {
        return {
          payload: {
            id: nanoid(),
            title,
            createdAt: timeNowISO(),
            messages: [],
          },
        };
      },
    },
    deleteChatroom(state, action) {
      state.chatrooms = state.chatrooms.filter((c) => c.id !== action.payload);
    },
    addMessage(state, action) {
      const { chatId, message } = action.payload;
      const chat = state.chatrooms.find((c) => c.id === chatId);
      if (chat) chat.messages.push(message);
    },
    prependMessages(state, action) {
      const { chatId, messages } = action.payload;
      const chat = state.chatrooms.find((c) => c.id === chatId);
      if (chat) chat.messages = [...messages, ...chat.messages];
    },
  },
});

export const { createChatroom, deleteChatroom, addMessage, prependMessages } = chatSlice.actions;
export default chatSlice.reducer;

// --- Extra helper function for AI simulation ---
export const sendMessageWithAI = (chatId, text, image) => (dispatch) => {
  const userMsg = {
    id: nanoid(),
    sender: 'user',
    text: text || (image ? '[image]' : ''),
    createdAt: timeNowISO(),
    image: image || null,
  };
  dispatch(addMessage({ chatId, message: userMsg }));
  toast.success('Message sent');

  // AI simulation
  const respond = throttle(() => {
    setTimeout(() => {
      const aiMsg = {
        id: nanoid(),
        sender: 'gemini',
        text: `Gemini reply to: "${text || (image ? 'image' : '')}"`,
        createdAt: timeNowISO(),
        image: null,
      };
      dispatch(addMessage({ chatId, message: aiMsg }));
    }, 1000 + Math.random() * 1000);
  }, 800);

  respond();
};

// --- Load older dummy messages ---
export const loadOlderMessages = (chatId, page = 1) => (dispatch) => {
  setTimeout(() => {
    const msgs = dummyMessages(page);
    dispatch(prependMessages({ chatId, messages: msgs }));
  }, 800);
};
