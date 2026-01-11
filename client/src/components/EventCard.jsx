import { useContext } from 'react';
import AuthContext from '../context/AuthContext';
import './EventCard.css';

const EventCard = ({ event, onDelete }) => {
  const { user } = useContext(AuthContext);
  const isCreator = user && event.creator._id === user._id;

  return (
    <div className="event-card">
      <div className="event-date">
        <span>{new Date(event.date).toLocaleDateString()}</span>
      </div>
      <div className="event-content">
        <h3>{event.title}</h3>
        <p>{event.description}</p>
        <p className="event-creator">Created by: {event.creator.name}</p>
      </div>
      {isCreator && (
        <button className="delete-btn" onClick={() => onDelete(event._id)}>Delete</button>
      )}
    </div>
  );
};

export default EventCard;
