import { useState, useEffect, useRef } from 'react';
import axios from '../api/axios';
import './ChatBox.css';

const ChatBox = ({ currentUser, friend, socket }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const scrollRef = useRef();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const { data } = await axios.get(`/messages/${friend._id}`);
        setMessages(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMessages();
  }, [friend]);

  useEffect(() => {
    const handleMessage = (message) => {
      if (message.sender === friend._id || message.sender === currentUser._id) {
        setMessages((prev) => [...prev, message]);
      }
    };

    socket.on('receive_message', handleMessage);

    return () => {
      socket.off('receive_message', handleMessage);
    };
  }, [socket, friend, currentUser]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      sender: currentUser._id,
      recipient: friend._id,
      content: newMessage
    };

    try {
      socket.emit('send_message', messageData);
      setMessages((prev) => [...prev, { ...messageData, createdAt: Date.now() }]);
      setNewMessage('');
    } catch (err) {
      console.error(err);
    }
  };

  if (!currentUser) return null;

  return (
    <div className="chat-box">
      <div className="chat-header">
        <h3>{friend.name}</h3>
      </div>
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={index}
            ref={scrollRef}
            className={`message ${msg.sender === currentUser._id ? 'sent' : 'received'}`}
          >
            <p>{msg.content}</p>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="chat-input">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default ChatBox;
