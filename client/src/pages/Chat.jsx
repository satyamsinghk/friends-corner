import { useState, useEffect, useContext, useRef } from 'react';
import { io } from 'socket.io-client';
import AuthContext from '../context/AuthContext';
import axios from '../api/axios';
import ChatBox from '../components/ChatBox';
import './Chat.css';

const Chat = () => {
  const { user } = useContext(AuthContext);
  const [friends, setFriends] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const socket = useRef();

  useEffect(() => {
    if (user) {
      const socketUrl = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';
      socket.current = io(socketUrl);
      socket.current.emit('join_room', user._id);

      return () => {
        socket.current.disconnect();
      };
    }
  }, [user]);

  useEffect(() => {
    const fetchFriends = async () => {
      try {
        const { data } = await axios.get('/users/friends');
        setFriends(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchFriends();
  }, []);

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <h3>Friends</h3>
        <div className="chat-friends-list">
          {friends.map((friend) => (
            <div
              key={friend._id}
              className={`chat-friend ${currentChat?._id === friend._id ? 'active' : ''}`}
              onClick={() => setCurrentChat(friend)}
            >
              <div className="friend-avatar-small">
                {friend.profilePicture ? (
                  <img src={friend.profilePicture} alt={friend.name} />
                ) : (
                  <span>{friend.name.charAt(0)}</span>
                )}
              </div>
              <span>{friend.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="chat-main">
        {currentChat && socket.current ? (
          <ChatBox currentUser={user} friend={currentChat} socket={socket.current} />
        ) : (
          <div className="no-chat">
            <p>Select a friend to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
