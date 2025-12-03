import { useEffect, useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { Campus } from '../pages/Campus/types/Campus';
import { fetchCampuses } from '../services/events.service';
import PopAlert from './PopAlert';

const DisplayCampus = ({
	setCampus,
	selectedHeadquarter,
}: {
	setCampus: (value: string) => void;
	selectedHeadquarter: string;
}) => {
	const [campuses, setCampuses] = useState<Campus[]>([]);
	const [selectedCampus, setSelectedCampus] = useState('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	useEffect(() => {
		setSelectedCampus('');
		setCampus('');
		const fetchData = async () => {
			try {
				const data = await fetchCampuses();
				const filteredData = data.filter(
					campus => campus.headquarters_id === selectedHeadquarter,
				);
				setCampuses(filteredData);
			} catch (error) {
				setMessage(error);
				setOption(0);
			}
		};
		fetchData();
	}, [selectedHeadquarter]);

	function handleSearchCampus(value: string) {
		let campusData = campuses.find(camp => camp.id === value);
		setCampus(campusData.id);
		if (campusData.name === selectedCampus) setSelectedCampus('');
		else setSelectedCampus(campusData.name);
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={selectedCampus ? selectedCampus : 'Campus Disponibles'}
			>
				{campuses.map(campus => (
					<Dropdown.Item
						key={campus.id}
						onClick={() => handleSearchCampus(campus.id)}
					>
						{campus.name}
					</Dropdown.Item>
				))}
			</DropdownButton>
			<PopAlert message={message} setMessage={setMessage} option={option} />
		</>
	);
};

export default DisplayCampus;
