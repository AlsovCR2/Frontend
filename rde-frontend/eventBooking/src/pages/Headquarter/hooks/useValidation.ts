const useValidation = (fields: any) => {
	const { name, location, setMessage, setOption } = fields;

	const validateForm = () => {
		if (!name || !location) {
			setMessage('Por favor complete todos los campos.');
			setOption(0);
			return false;
		}
		return true;
	};

	return { validateForm };
};

export default useValidation;
