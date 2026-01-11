import { useState, useEffect } from 'react';
import axios from '../api/axios';
import FriendCard from '../components/FriendCard';
import './Friends.css';

const Friends = () => {
  const [friends, setFriends] = useState([]);
  const [requests, setRequests] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('friends');

  useEffect(() => {
    fetchFriends();
    fetchRequests();
  }, []);

  const fetchFriends = async () => {
    try {
      const { data } = await axios.get('/users/friends');
      setFriends(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRequests = async () => {
    try {
      const { data } = await axios.get('/users/requests');
      setRequests(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    try {
      const { data } = await axios.get(`/users/search?q=${searchQuery}`);
      setSearchResults(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAction = async (action, id) => {
    try {
      if (action === 'accept') {
        await axios.put(`/users/friend-request/accept/${id}`);
        fetchFriends();
        fetchRequests();
      } else if (action === 'reject') {
        await axios.put(`/users/friend-request/reject/${id}`);
        fetchRequests();
      } else if (action === 'add') {
        await axios.put(`/users/friend-request/${id}`);
        alert('Friend request sent!');
      }
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.msg || 'Error performing action');
    }
  };

  return (
    <div className="friends-container">
      <div className="friends-tabs">
        <button className={activeTab === 'friends' ? 'active' : ''} onClick={() => setActiveTab('friends')}>Friends</button>
        <button className={activeTab === 'requests' ? 'active' : ''} onClick={() => setActiveTab('requests')}>Requests ({requests.length})</button>
        <button className={activeTab === 'search' ? 'active' : ''} onClick={() => setActiveTab('search')}>Search</button>
      </div>

      <div className="friends-content">
        {activeTab === 'friends' && (
          <div>
            <h2>My Friends</h2>
            {friends.length === 0 ? <p>No friends yet.</p> : (
              friends.map(friend => (
                <FriendCard key={friend._id} user={friend} type="friend" onAction={handleAction} />
              ))
            )}
          </div>
        )}

        {activeTab === 'requests' && (
          <div>
            <h2>Friend Requests</h2>
            {requests.length === 0 ? <p>No pending requests.</p> : (
              requests.map(req => (
                <FriendCard key={req._id} user={req} type="request" onAction={handleAction} />
              ))
            )}
          </div>
        )}

        {activeTab === 'search' && (
          <div>
            <h2>Find Friends</h2>
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit">Search</button>
            </form>
            <div className="search-results">
              {searchResults.map(user => (
                <FriendCard key={user._id} user={user} type="search" onAction={handleAction} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Friends;
