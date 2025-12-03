import { Button, Modal } from 'react-bootstrap';

const DeleteModal = ({
	show,
	handleClose,
	handleConfirm,
	selectedEventName,
}: {
	show: boolean;
	handleClose: () => void;
	handleConfirm: () => void;
	selectedEventName: string;
}) => (
	<Modal show={show} onHide={handleClose}>
		<Modal.Header closeButton>
			<Modal.Title>Confirmación de borrado</Modal.Title>
		</Modal.Header>
		<Modal.Body>
			¿Está seguro de desea eliminar el evento{' '}
			<strong>{selectedEventName}</strong>?
		</Modal.Body>
		<Modal.Footer>
			<Button variant='secondary' onClick={handleClose}>
				Cancelar
			</Button>
			<Button variant='danger' onClick={handleConfirm}>
				Eliminar
			</Button>
		</Modal.Footer>
	</Modal>
);

export default DeleteModal;
