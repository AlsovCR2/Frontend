import './DateDisplay.css';

const DateDisplay = ({ date }: { date: Date }) => {
	const day = date.toLocaleString('en-US', { day: 'numeric' });
	const month = date.toLocaleString('en-US', { month: 'short' });
	const year = date.getFullYear();
	const weekday = date.toLocaleString('en-US', { weekday: 'short' });

	return (
		<div className='date-display'>
			<div className='date-display-weekday'>{weekday}</div>
			<div className='date-display-date'>
				<span className='date-display-day'>{day}</span>
				<span className='date-display-month'>{month}</span>
				<span className='date-display-year'>{year}</span>
			</div>
		</div>
	);
};

export default DateDisplay;
