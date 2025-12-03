import { useState, ChangeEvent } from 'react';

const useFormFields = () => {
	const [name, setName] = useState('');
	const [emailAddress, setEmailAddress] = useState('');
	const [phone, setPhone] = useState('');
	const [birthdate, setBirthdate] = useState('');
	const [password, setPassword] = useState('');
	const [repeatPassword, setRepeatPassword] = useState('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);
	const [loading, setLoading] = useState(false);

	const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (/^[a-zA-Z\s]*$/.test(value)) {
			setName(value);
		}
	};

	const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
		setEmailAddress(e.target.value);
	};

	const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (/^\d*$/.test(value)) {
			setPhone(value);
		}
	};
	const handleBirthdateChange = (e: ChangeEvent<HTMLInputElement>) => {
		setBirthdate(e.target.value);
	};

	const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
		setPassword(e.target.value);
	};

	const handleRepeatPasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
		setRepeatPassword(e.target.value);
	};

	return {
		name,
		emailAddress,
		phone,
		birthdate,
		password,
		repeatPassword,
		message,
		option,
		loading,
		setMessage,
		setOption,
		setLoading,
		handleNameChange,
		handleEmailChange,
		handlePhoneChange,
		handleBirthdateChange,
		handlePasswordChange,
		handleRepeatPasswordChange,
	};
};

export default useFormFields;
