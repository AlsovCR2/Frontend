import { useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { EventStatus } from '../pages/CreateEvent/constants';
import { translateEnumValue } from '../utils/translate';

const DisplayStatus = ({
	setStatus,
}: {
	setStatus: (value: string) => void;
}) => {
	const [selectedStatus, setSelectedStatus] = useState<EventStatus | null>(
		null,
	);

	const StatusDisplay: { [key in EventStatus]: string } = {
		[EventStatus.Active]: translateEnumValue('EventStatus', EventStatus.Active),
		[EventStatus.Canceled]: translateEnumValue(
			'EventStatus',
			EventStatus.Canceled,
		),
		[EventStatus.Finished]: translateEnumValue(
			'EventStatus',
			EventStatus.Finished,
		),
	};

	function handleStatusChange(status: EventStatus) {
		setSelectedStatus(status);
		setStatus(status);
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={
					selectedStatus ? StatusDisplay[selectedStatus] : 'Estados Disponibles'
				}
			>
				{Object.values(EventStatus).map(status => (
					<Dropdown.Item
						key={status}
						onClick={() => handleStatusChange(status)}
					>
						{StatusDisplay[status as EventStatus]}
					</Dropdown.Item>
				))}
			</DropdownButton>
		</>
	);
};

export default DisplayStatus;
