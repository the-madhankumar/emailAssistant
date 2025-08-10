import React from 'react';
import './index.css';

const Modal = ({ email, onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>&times;</button>
        <div className="modal-header">
          <div className="modal-from">From: {email.from}</div>
          <div className="modal-subject">Subject: {email.subject}</div>
          <div className="modal-date">Date: {new Date(email.date).toLocaleString()}</div>
        </div>
        <div className="modal-body" dangerouslySetInnerHTML={{ __html: email.body }}></div>
      </div>
    </div>
  );
};

export default Modal;