const useValidation = () => {
	const validateForm = (site: string, capacity: number, campusId: string) => {
		if (!site || !capacity || !campusId) {
			return false;
		}
		return true;
	};

	return {
		validateForm,
	};
};

export default useValidation;
