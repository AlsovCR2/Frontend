import { useEffect, useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { Headquarter } from '../pages/Headquarter/types/Headquarter';
import { fetchHeadquarters } from '../services/events.service';
import PopAlert from './PopAlert';

const DisplayHeadquarters = ({
	setHeadquarter,
}: {
	setHeadquarter: (value: string) => void;
}) => {
	const [headquarters, setHeadquarters] = useState<Headquarter[]>([]);
	const [selectedHeadquarter, setSelectedHeadquarter] = useState('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	useEffect(() => {
		const fetchData = async () => {
			try {
				const data = await fetchHeadquarters();
				setHeadquarters(data);
			} catch (error) {
				setMessage(error);
				setOption(0);
			}
		};
		fetchData();
	}, []);

	function handleSearchHeadquarter(value: string) {
		let headquarterData = headquarters.find(headq => headq.id === value);
		setHeadquarter(headquarterData.id);
		if (headquarterData.name === selectedHeadquarter)
			setSelectedHeadquarter('');
		else setSelectedHeadquarter(headquarterData.name);
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={selectedHeadquarter ? selectedHeadquarter : 'Sedes Disponibles'}
			>
				{headquarters.map(headquarter => (
					<Dropdown.Item
						key={headquarter.id}
						onClick={() => handleSearchHeadquarter(headquarter.id)}
					>
						{headquarter.name}
					</Dropdown.Item>
				))}
			</DropdownButton>
			<PopAlert message={message} setMessage={setMessage} option={option} />
		</>
	);
};

export default DisplayHeadquarters;
