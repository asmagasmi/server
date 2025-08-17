import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: 'Jane Doe',
        bio: 'Software Developer with a passion for UI/UX and open-source.',
        imgSrc: 'https://randomuser.me/api/portraits/women/44.jpg',
        profession: 'Frontend Engineer'
      },
      shows: false,
      mountedTime: 0
    };
    this.intervalId = null;
  }

  // Lifecycle method: runs once after component mounts
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  // Cleanup when component unmounts
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  };

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <h1>React Profile Toggle App</h1>
        <button onClick={this.toggleShow}>
          {shows ? 'Hide Profile' : 'Show Profile'}
        </button>

        {shows && (
          <div className="profile">
            <img src={person.imgSrc} alt="Profile" />
            <h2>{person.fullName}</h2>
            <p><strong>Profession:</strong> {person.profession}</p>
            <p><strong>Bio:</strong> {person.bio}</p>
          </div>
        )}

        <p>Component mounted since: {mountedTime} second(s)</p>
      </div>
    );
  }
}

export default App;

