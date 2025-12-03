const translations: { [key: string]: { [value: string]: string } } = {
	EventCategory: {
		FESTIVAL: 'Festival',
		LIBRARY: 'Biblioteca',
		SPORT: 'Deporte',
		CONFERENCE: 'Conferencia',
		WORKSHOP: 'Taller',
	},
	EventTarget: {
		GENERAL: 'General',
		ADULT: 'Adulto',
	},
	EventModality: {
		VIRTUAL: 'Virtual',
		ONSITE: 'Presencial',
	},
	EventStatus: {
		ACTIVE: 'Activo',
		CANCELED: 'Cancelado',
		FINISHED: 'Terminado',
	},
	EventApproval: {
		APPROVED: 'Aprobado',
		REJECTED: 'Rechazado',
	},
};

export function translateEnumValue(enumType: string, value: string): string {
	const enumTranslations = translations[enumType];
	if (!enumTranslations) {
		throw new Error(`No translations found for enum type: ${enumType}`);
	}

	const translatedValue = enumTranslations[value];
	if (!translatedValue) {
		throw new Error(
			`No translation found for value: ${value} in enum type: ${enumType}`,
		);
	}

	return translatedValue;
}
