const useValidation = () => {
	function isValidEmail(email: string) {
		return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
	}

	function isValidPhoneNumber(phoneNumber: string) {
		return /^\d{8}$/.test(phoneNumber);
	}

	function isValidPassword(password: string) {
		const hasUppercase = /[A-Z]/.test(password);
		const hasSymbol = /[!@#$%^&*()_\-+=[\]{};':"\\|,.<>/?]/.test(password);
		const hasNumber = /\d/.test(password);
		return password.length >= 8 && hasUppercase && hasSymbol && hasNumber;
	}

	return {
		isValidEmail,
		isValidPhoneNumber,
		isValidPassword,
	};
};

export default useValidation;
