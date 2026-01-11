import './FriendCard.css';

const FriendCard = ({ user, type, onAction }) => {
  return (
    <div className="friend-card">
      <div className="friend-info">
        <div className="friend-avatar">
          {user.profilePicture ? (
            <img src={user.profilePicture} alt={user.name} />
          ) : (
            <div className="avatar-placeholder">{user.name.charAt(0)}</div>
          )}
        </div>
        <div>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      </div>
      <div className="friend-actions">
        {type === 'friend' && (
          <button className="btn-secondary">Message</button>
        )}
        {type === 'request' && (
          <>
            <button className="btn-primary" onClick={() => onAction('accept', user._id)}>Accept</button>
            <button className="btn-danger" onClick={() => onAction('reject', user._id)}>Reject</button>
          </>
        )}
        {type === 'search' && (
          <button className="btn-primary" onClick={() => onAction('add', user._id)}>Add Friend</button>
        )}
      </div>
    </div>
  );
};

export default FriendCard;
