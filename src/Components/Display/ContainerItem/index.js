import React, { Component } from "react";
import './index.css';

class Container extends Component {
  stripHtml(html) {
    const tmp = document.createElement("DIV");
    tmp.innerHTML = html;
    const text = tmp.textContent || tmp.innerText || "";
    return text.length > 150 ? text.slice(0, 150) + "..." : text;
  }

  render() {
    const { from, subject, date, body, onClick, status, isRead } = this.props;

    return (
      <div className={`container-card ${isRead ? 'is-read' : 'is-unread'}`} onClick={onClick}>
        <div className='header'>
          <h3 className='subject'>{subject || '(No Subject)'}</h3>
          <span className={`badge ${status || ''}`}>{status ? status.toUpperCase() : 'UNKNOWN'}</span>
        </div>
        <p className='content'>{this.stripHtml(body)}</p>
        <div className='footer'>
          <span className='sender'>From: {from || 'Unknown Sender'}</span>
          <span className='timestamp'>{date ? new Date(date).toLocaleString() : 'Unknown Date'}</span>
        </div>
      </div>
    );
  }
}

export default Container;
