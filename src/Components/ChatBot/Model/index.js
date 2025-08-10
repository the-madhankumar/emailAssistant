import React from 'react';
import './index.css';

const Modal = ({ emails, onSelect, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <h3>Select an Email Subject</h3>
        <ul style={{ maxHeight: '300px', overflowY: 'auto', padding: 0, listStyle: 'none' }}>
          {emails.map((email, idx) => (
            <li
              key={idx}
              style={{ cursor: 'pointer', margin: '8px 0', color: 'blue' }}
              onClick={() => onSelect(email.subject)}
            >
              {email.subject}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Modal;
