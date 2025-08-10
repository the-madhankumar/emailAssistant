import './index.css';
import Box from '../Ordinal/Box';
import { Component } from 'react';

class Ordinal extends Component {
  render() {
    const { easy, medium, hard } = this.props;
    return (
      <div className='ordinal-container'>
        <Box title='Easy' count={easy} section='easy-section' />
        <Box title='Medium' count={medium} section='medium-section' />
        <Box title='Hard' count={hard} section='hard-section' />
      </div>
    );
  }
}

export default Ordinal;
