import { useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { EventTarget } from '../pages/CreateEvent/constants';
import { translateEnumValue } from '../utils/translate';

const DisplayTarget = ({
	setTarget,
}: {
	setTarget: (value: string) => void;
}) => {
	const [selectedTarget, setSelectedTarget] = useState<EventTarget | null>(
		null,
	);

	const TargetDisplay: { [key in EventTarget]: string } = {
		[EventTarget.General]: translateEnumValue(
			'EventTarget',
			EventTarget.General,
		),
		[EventTarget.Adult]: translateEnumValue('EventTarget', EventTarget.Adult),
	};

	function handleTargetChange(target: EventTarget) {
		setSelectedTarget(target);
		setTarget(target);
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={
					selectedTarget ? TargetDisplay[selectedTarget] : 'Público Disponible'
				}
			>
				{Object.values(EventTarget).map(target => (
					<Dropdown.Item
						key={target}
						onClick={() => handleTargetChange(target)}
					>
						{TargetDisplay[target as EventTarget]}
					</Dropdown.Item>
				))}
			</DropdownButton>
		</>
	);
};

export default DisplayTarget;
