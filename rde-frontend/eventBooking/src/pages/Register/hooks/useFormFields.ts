import { useState, ChangeEvent } from 'react';

const useFormFields = () => {
	const [name, setName] = useState('');
	const [studentid, setStudentId] = useState('');
	const [birthdate, setBirthdate] = useState('');
	const [emailAddress, setEmailAddress] = useState('');
	const [phone, setPhone] = useState('');
	const [address, setAddress] = useState('');
	const [scholarship, setScholarship] = useState('0');
	const [password, setPassword] = useState('');
	const [repeatPassword, setRepeatPassword] = useState('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	const handleNameChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (/^[a-zA-Z\s]*$/.test(value)) {
			setName(value);
		}
	};

	const handleStudentIdChange = (e: ChangeEvent<HTMLInputElement>) =>
		setStudentId(e.target.value);

	const handleBirthdateChange = (e: ChangeEvent<HTMLInputElement>) =>
		setBirthdate(e.target.value);

	const handleEmailAddressChange = (e: ChangeEvent<HTMLInputElement>) =>
		setEmailAddress(e.target.value);

	const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		if (/^\d*$/.test(value)) {
			setPhone(value);
		}
	};

	const handleAddressChange = (e: ChangeEvent<HTMLInputElement>) =>
		setAddress(e.target.value);

	const handleScholarshipChange = (e: ChangeEvent<HTMLSelectElement>) =>
		setScholarship(e.target.value);

	const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) =>
		setPassword(e.target.value);

	const handleRepeatPasswordChange = (e: ChangeEvent<HTMLInputElement>) =>
		setRepeatPassword(e.target.value);

	return {
		name,
		studentid,
		birthdate,
		emailAddress,
		phone,
		address,
		scholarship,
		password,
		repeatPassword,
		message,
		option,
		setMessage,
		setOption,
		handleNameChange,
		handleStudentIdChange,
		handleBirthdateChange,
		handleEmailAddressChange,
		handlePhoneChange,
		handleAddressChange,
		handleScholarshipChange,
		handlePasswordChange,
		handleRepeatPasswordChange,
	};
};

export default useFormFields;
