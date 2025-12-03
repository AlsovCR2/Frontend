import { useState } from 'react';

const useFormFields = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(e.target.value);
	};

	const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setPassword(e.target.value);
	};

	return {
		email,
		password,
		message,
		option,
		setMessage,
		setOption,
		handleEmailChange,
		handlePasswordChange,
	};
};

export default useFormFields;
