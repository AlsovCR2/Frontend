import { Alert } from 'react-bootstrap';

const PopAlert = ({
	message,
	setMessage,
	option,
}: {
	message: string;
	setMessage: (message: string) => void;
	option: Number;
}) => {
	const header = option === 0 ? 'Ocurrió un problema' : 'Información';
	const buttonType = option === 0 ? 'danger' : 'info';

	return message ? (
		<div
			style={{
				position: 'fixed',
				bottom: 20,
				right: 20,
				zIndex: 9999,
			}}
		>
			<Alert variant={buttonType} onClose={() => setMessage('')} dismissible>
				<Alert.Heading>{header}</Alert.Heading>
				<p>{message}</p>
			</Alert>
		</div>
	) : (
		''
	);
};

export default PopAlert;
