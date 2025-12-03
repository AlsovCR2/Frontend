import { useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { EventModality } from '../pages/CreateEvent/constants';
import { translateEnumValue } from '../utils/translate';

const DisplayModality = ({
	setModality,
}: {
	setModality: (value: string) => void;
}) => {
	const [selectedModality, setSelectedModality] =
		useState<EventModality | null>(null);

	const ModalityDisplay: { [key in EventModality]: string } = {
		[EventModality.Virtual]: translateEnumValue(
			'EventModality',
			EventModality.Virtual,
		),
		[EventModality.Onsite]: translateEnumValue(
			'EventModality',
			EventModality.Onsite,
		),
	};

	function handleModalityChange(modality: EventModality) {
		setSelectedModality(modality);
		setModality(modality);
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={
					selectedModality
						? ModalityDisplay[selectedModality]
						: 'Desplegar modalidades'
				}
			>
				{Object.values(EventModality).map(modality => (
					<Dropdown.Item
						key={modality}
						onClick={() => handleModalityChange(modality)}
					>
						{ModalityDisplay[modality as EventModality]}
					</Dropdown.Item>
				))}
			</DropdownButton>
		</>
	);
};

export default DisplayModality;
