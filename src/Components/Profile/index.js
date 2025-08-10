import React, { Component } from "react";
import './index.css';
import { PacmanLoader } from "react-spinners";


class Profile extends Component {
  state = {
    email: null,
    loading: false,
  };

  handleFetch = async () => {
    try {
      this.setState({ loading: true });

      const response = await fetch("http://localhost:5000/emails");
      await response.json();
      const user = await fetch("http://localhost:5000/useremail");
      if (!user.ok) throw new Error('Network userData was not ok');
      const userData = await user.json();

      this.setState({ email: userData.email || userData, loading: false });

      this.props.onFetchData && this.props.onFetchData();
    } catch (error) {
      console.error("Fetch error:", error);
      this.setState({ loading: false });
    }
  };

  handleLogout = async () => {
    await fetch("http://localhost:5000/logout");
    window.location.href = "http://localhost:3000";
  }

  render() {
    const { email, loading } = this.state;
    const firstChar = email ? email.charAt(0).toUpperCase() : null;

    return (
      <div className="main-container">
        <div className="sub-container1">
          <div className="profile-section">
            <div className="profile-img">{firstChar || "?"}</div>
            <div className="profile-name" title={email}>
              {loading ? (
                <PacmanLoader
                  color="#7ecbff"
                  loading={loading}
                  margin={1}
                  size={25}
                />
              ) : email ? (
                <span className="email-text">{email}</span>
              ) : (
                "No user loaded"
              )}
            </div>
          </div>
          <div className="Buttons">
            <button className="fetch-btn" onClick={this.handleFetch} disabled={loading}>
              {loading ? "Fetching..." : (
                "Fetch"
              )}
            </button>
            <button className="fetch-btn" onClick={this.handleLogout} disabled={loading}>
              LogOut
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default Profile;
