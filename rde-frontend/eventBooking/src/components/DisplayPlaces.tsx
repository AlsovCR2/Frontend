import { useEffect, useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { fetchPlaces } from '../services/events.service';
import { Place } from '../pages/Places/types/Place';
import PopAlert from './PopAlert';

const DisplayPlaces = ({
	setPlace,
	selectedCampus,
	setCapacity,
}: {
	setPlace: (value: string) => void;
	selectedCampus: string;
	setCapacity: (value: number) => void;
}) => {
	const [places, setPlaces] = useState<Place[]>([]);
	const [selectedPlace, setSelectedPlace] = useState('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	useEffect(() => {
		setSelectedPlace('');
		setPlace('');
		const fetchData = async () => {
			try {
				const data = await fetchPlaces();
				const filteredData = data.filter(
					place => place.campus_id === selectedCampus,
				);
				setPlaces(filteredData);
			} catch (error) {
				setMessage(error);
				setOption(0);
			}
		};
		fetchData();
	}, [selectedCampus]);

	function handleSearchPlace(value: string) {
		let placeData = places.find(place => place.id === value);
		setPlace(placeData ? placeData.id : '');
		setCapacity(placeData ? placeData.capacity : 0);
		if (placeData?.site === selectedPlace) setSelectedPlace('');
		else setSelectedPlace(placeData?.site ?? '');
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={selectedPlace ? selectedPlace : 'Lugares Disponibles'}
			>
				{places.map(place => (
					<Dropdown.Item
						key={place.id}
						onClick={() => handleSearchPlace(place.id)}
					>
						{place.site}
					</Dropdown.Item>
				))}
			</DropdownButton>
			<PopAlert message={message} setMessage={setMessage} option={option} />
		</>
	);
};

export default DisplayPlaces;
