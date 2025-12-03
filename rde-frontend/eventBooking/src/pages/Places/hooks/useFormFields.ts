import { useState, ChangeEvent } from 'react';

const useFormFields = () => {
	const [site, setSite] = useState('');
	const [capacity, setCapacity] = useState(0);
	const [campusId, setCampusId] = useState<string>('');
	const [headquarterId, setHeadquarterId] = useState<string>('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	const handleSiteChange = (e: ChangeEvent<HTMLInputElement>) =>
		setSite(e.target.value);
	const handleCapacityChange = (e: ChangeEvent<HTMLInputElement>) =>
		setCapacity(parseInt(e.target.value, 10));

	return {
		site,
		capacity,
		campusId,
		headquarterId,
		message,
		option,
		setMessage,
		setOption,
		handleSiteChange,
		handleCapacityChange,
		setCampusId,
		setHeadquarterId,
	};
};

export default useFormFields;
