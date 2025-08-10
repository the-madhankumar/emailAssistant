import './index.css';

const Box = props => {
  const { title, count, section } = props;

  return (
    <div className={`box-container ${section}`}>
      <p className='box-title'>{title}</p>
      <p className='box-count'>{count}</p>
    </div>
  );
};

export default Box;
