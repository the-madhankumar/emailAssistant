import React, { Component } from "react";
import Modal from './Model';
import './index.css';
const data = require('../Server/unreadEmails.json');

class ChatBot extends Component {
  constructor(props) {
    super(props);
    this.state = {
      messages: [],
      inputText: "",
      showModal: false,
    };
  }

  handleInputChange = (e) => {
    this.setState({ inputText: e.target.value });
  };

  handleSendMessage = () => {
    const userMessage = this.state.inputText.trim();
    if (!userMessage) return;

    this.loadEmailBySubject(userMessage);
  };

  loadEmailBySubject = (subject) => {
    const email = data.find(
      (email) => email.subject.toLowerCase() === subject.toLowerCase()
    );

    if (!email) {
      this.setState((prevState) => ({
        messages: [
          ...prevState.messages,
          { type: 'user', text: subject },
          { type: 'bot', text: "Sorry, I couldn't find an email with that subject." }
        ],
        inputText: "",
        showModal: false,
      }));
      return;
    }

    // Show user's message and the email body as bot response
    this.setState((prevState) => ({
      messages: [
        ...prevState.messages,
        { type: 'user', text: subject },
        { type: 'bot', text: email.body }
      ],
      inputText: "",
      showModal: false,
    }));
  };

  handleAddClick = () => {
    this.setState({ showModal: true });
  };

  handleModalClose = () => {
    this.setState({ showModal: false });
  };

  handleSubjectSelect = (subject) => {
    this.loadEmailBySubject(subject);
  };

  render() {
    return (
      <div className="chatbot-container">
        <div className="chatbot-header">AI Assistant</div>
        <div className="chatbot-body">
          {this.state.messages.map((msg, idx) => (
            <div key={idx} className={`chat-message ${msg.type}`}>
              {msg.text.split('\n').map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          ))}
        </div>
        <div className="chatbot-input-section">
          <button className="chatbot-send-btn" onClick={this.handleAddClick}>+</button>
          <input
            className="chatbot-input"
            type="text"
            placeholder="Enter email subject here..."
            value={this.state.inputText}
            onChange={this.handleInputChange}
            onKeyDown={(e) => e.key === 'Enter' && this.handleSendMessage()}
          />
          <button className="chatbot-send-btn" onClick={this.handleSendMessage}>
            Send
          </button>
        </div>

        {this.state.showModal && (
          <Modal
            emails={data}
            onSelect={this.handleSubjectSelect}
            onClose={this.handleModalClose}
          />
        )}
      </div>
    );
  }
}

export default ChatBot;
