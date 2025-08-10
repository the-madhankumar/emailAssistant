import React, { Component } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import Profile from './Components/Profile';
import Ordinal from './Components/Ordinal';
import emails from './Components/Data';
import DisplayEmails from './Components/DisplayEmails';
import ChatBot from './Components/ChatBot';
import HomePage from './Components/Home';

// Dashboard Layout as a separate component
class Dashboard extends Component {
  
  render() {
    const { easy, medium, hard, fetch, onFetchData } = this.props;
    return (
      <div className="main-layout">
        <div className="left-panel">
          <Profile onFetchData={onFetchData} />
          <ChatBot />
        </div>
        <div className="right-panel">
          <Ordinal easy={easy} medium={medium} hard={hard} />
          <DisplayEmails fetching={fetch} emails={emails} />
        </div>
      </div>
    );
  }
}

// Wrapper to handle state for Dashboard
class App extends Component {
  state = {
    easy: 0,
    medium: 0,
    hard: 0,
    fetch: false,
  };

  fetchData = () => {
    let easy = 0, medium = 0, hard = 0;
    emails.forEach(email => {
      if (email.ordinalValue === 'easy') easy++;
      if (email.ordinalValue === 'medium') medium++;
      if (email.ordinalValue === 'hard') hard++;
    });
    this.setState({ easy, medium, hard, fetch: true });
  };

  render() {
    const { easy, medium, hard, fetch } = this.state;

    return (
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/dashboard"
          element={
            <Dashboard
              easy={easy}
              medium={medium}
              hard={hard}
              fetch={fetch}
              onFetchData={this.fetchData}
            />
          }
        />
      </Routes>
    );
  }
}

export default App;
