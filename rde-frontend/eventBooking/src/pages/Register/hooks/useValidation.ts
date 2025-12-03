const useValidation = () => {
	const isValidStudentId = (studentId: string) =>
		/^[A-Za-z0-9]{6}$/.test(studentId);
	const isValidEmail = (email: string) =>
		/^[A-Za-z0-9._%+-]+@ucr\.ac\.cr$/.test(email);
	const isValidPhoneNumber = (phoneNumber: string) =>
		/^\d{8}$/.test(phoneNumber);
	const isValidPassword = (password: string) => {
		const hasUppercase = /[A-Z]/.test(password);
		const hasSymbol = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password);
		const hasNumber = /\d/.test(password);
		return password.length >= 8 && hasUppercase && hasSymbol && hasNumber;
	};
	const isValidAge = (birthdate: string) => {
		const birthDateObj = new Date(birthdate);		
		const currentDate = new Date();
		
		let age = currentDate.getFullYear() - birthDateObj.getFullYear();
	
		if (
			birthDateObj.getMonth() > currentDate.getMonth() ||
			(birthDateObj.getMonth() === currentDate.getMonth() && birthDateObj.getDate() > currentDate.getDate())
		) {
			age--;
		}
		return age >= 16;
	};
	

	return {
		isValidStudentId,
		isValidEmail,
		isValidPhoneNumber,
		isValidPassword,
		isValidAge
	};
};

export default useValidation;
