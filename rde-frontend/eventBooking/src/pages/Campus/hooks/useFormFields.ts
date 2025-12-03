import { useState } from 'react';

const useFormFields = () => {
	const [name, setName] = useState('');
	const [location, setLocation] = useState('');
	const [headquarterId, setHeadquarterId] = useState<string | null>(null);
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (/^[a-zA-Z\s]*$/.test(value)) {
			setName(value);
		}
	};

	const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setLocation(e.target.value);
	};

	return {
		name,
		location,
		headquarterId,
		message,
		option,
		setMessage,
		setOption,
		handleNameChange,
		handleLocationChange,
		setHeadquarterId,
	};
};

export default useFormFields;
