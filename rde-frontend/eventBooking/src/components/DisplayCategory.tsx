import { useState } from 'react';
import { Dropdown, DropdownButton } from 'react-bootstrap';
import { EventCategory } from '../pages/CreateEvent/constants';
import { translateEnumValue } from '../utils/translate';

const DisplayCategory = ({
	setCategory,
}: {
	setCategory: (value: string) => void;
}) => {
	const [selectedCategory, setSelectedCategory] =
		useState<EventCategory | null>(null);

	const CategoryDisplay: { [key in EventCategory]: string } = {
		[EventCategory.Festival]: translateEnumValue(
			'EventCategory',
			EventCategory.Festival,
		),
		[EventCategory.Library]: translateEnumValue(
			'EventCategory',
			EventCategory.Library,
		),
		[EventCategory.Sport]: translateEnumValue(
			'EventCategory',
			EventCategory.Sport,
		),
		[EventCategory.Conference]: translateEnumValue(
			'EventCategory',
			EventCategory.Conference,
		),
		[EventCategory.Workshop]: translateEnumValue(
			'EventCategory',
			EventCategory.Workshop,
		),
	};

	function handleCategoryChange(category: EventCategory) {
		setSelectedCategory(category);
		setCategory(category);
	}

	return (
		<>
			<DropdownButton
				id='dropdown'
				title={
					selectedCategory
						? CategoryDisplay[selectedCategory]
						: 'Categorías Disponibles'
				}
			>
				{Object.values(EventCategory).map(category => (
					<Dropdown.Item
						key={category}
						onClick={() => handleCategoryChange(category)}
					>
						{CategoryDisplay[category as EventCategory]}
					</Dropdown.Item>
				))}
			</DropdownButton>
		</>
	);
};

export default DisplayCategory;
