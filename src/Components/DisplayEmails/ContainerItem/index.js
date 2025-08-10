import './index.css';

const ContainerItem = (props) => {
    const { item, doAction } = props;
    const { subject, sender, timestamp, content, ordinalValue, completed } = item;

    return (
        <div className={`container-card ${completed ? 'completed' : 'not-completed'}`}>
            <div className='header'>
                <h3 className='subject'>{subject}</h3>
                <span className={`badge ${ordinalValue}`}>{ordinalValue.toUpperCase()}</span>
            </div>
            <p className='content'>{content}</p>
            <div className='footer'>
                <span className='sender'>From: {sender}</span>
                <span className='timestamp'>{timestamp}</span>
                <button className='complete-button' onClick={doAction}>
                    {completed ? 'Completed' : 'Mark as Completed'}
                </button>
            </div>
        </div>
    );
};

export default ContainerItem;
