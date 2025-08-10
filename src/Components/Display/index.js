import React, { useState } from "react";
import Container from "../Display/ContainerItem/index";
import Model from "../Display/Model/index";
import './index.css';

const data = require('../Server/unreadEmails.json');

const Display = () => {
  const [selectedEmail, setSelectedEmail] = useState(null);

  const handleEmailClick = (email) => {
    setSelectedEmail(email);
  };

  const handleCloseModal = () => {
    setSelectedEmail(null);
  };

  return (
    <div className="display-wrapper">
      {data.map((email, idx) => (
        <Container 
          key={idx} 
          from={email.from} 
          subject={email.subject} 
          date={email.date} 
          body={email.body} 
          onClick={() => handleEmailClick(email)} 
        />
      ))}
      {selectedEmail && (
        <Model email={selectedEmail} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default Display;