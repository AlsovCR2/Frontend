import React, { useEffect, useState } from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import PrivateNavBar from '../../components/PrivateNavBar';
import { getUsers, deleteUser } from '../../services/admin.service';
import {
	Button,
	Card,
	Col,
	Container,
	Form,
	Modal,
	Row,
} from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrashAlt } from '@fortawesome/free-solid-svg-icons';
import PopAlert from '../../components/PopAlert';
import { decodeToken } from '../../utils/jwtUtils';
import { User } from './types/UserResponse';

const UsersManagement: React.FC = () => {
	const [users, setUsers] = useState<User[]>([]);
	const [filteredData, setFilteredData] = useState<User[]>([]);
	const [search, setSearch] = useState('');
	const [showModal, setShowModal] = useState(false);
	const [selectedId, setSelectedId] = useState<string | null>(null);
	const [selectedName, setSelectedName] = useState<string>('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);

	const fetchData = async () => {
		try {
			const data = await getUsers();
			setUsers(data);
			setFilteredData(data);
		} catch (error) {
			setMessage(String(error));
			setOption(0);
		}
	};

	useEffect(() => {
		fetchData();
	}, []);

	const filterUsers = (userData: User[]) => {
		const results = userData.filter(
			user =>
				user.name.toLowerCase().includes(search.toLowerCase()) ||
				user.email.toLowerCase().includes(search.toLowerCase()),
		);
		setFilteredData(results);
	};

	const handleDelete = async (id: string) => {
		let adminId: string | undefined;
		const user_token = localStorage.getItem('token') || '';
		try {
			const decodedT = decodeToken(user_token);
			adminId = decodedT?.id;
		} catch (error) {
			setMessage(`Error al obtener el token: ${error.message}`);
			setOption(0);
			return;
		}

		if (!adminId) {
			setMessage('Error: adminId no encontrado');
			setOption(0);
			return;
		}

		try {
			await deleteUser(adminId, id);
			setFilteredData(filteredData.filter(user => user.id !== id));
			await fetchData();
			setMessage('Se eliminó el usuario');
			setOption(1);
		} catch (error) {
			setMessage('Error al eliminar el usuario');
			setOption(0);
		}
		setShowModal(false);
	};

	const confirmDelete = (id: string, name: string) => {
		setSelectedId(id);
		setSelectedName(name);
		setShowModal(true);
	};

	const handleConfirm = () => {
		if (selectedId) {
			handleDelete(selectedId);
		}
	};

	const DeleteButton = ({ id, name }: { id: string; name: string }) => (
		<button onClick={() => confirmDelete(id, name)} className='btn btn-danger'>
			<FontAwesomeIcon icon={faTrashAlt} />
		</button>
	);

	const headers: TableColumn<User>[] = [
		{ name: 'ID', selector: row => row.id, sortable: true, omit: true },
		{ name: 'Nombre', selector: row => row.name, sortable: true },
		{
			name: 'Fecha de Nacimiento',
			selector: row => String(row.birth),
			sortable: true,
		},
		{ name: 'Carnet', selector: row => row.studentId, sortable: true },
		{ name: 'Correo', selector: row => row.email, sortable: true },
		{
			name: 'Eliminar',
			cell: row => <DeleteButton id={row.id} name={row.name} />,
			ignoreRowClick: true,
		},
	];

	const DeleteModal = ({
		show,
		handleClose,
		handleConfirm,
		userName,
	}: {
		show: boolean;
		handleClose: () => void;
		handleConfirm: () => void;
		userName: string;
	}) => (
		<Modal show={show} onHide={handleClose}>
			<Modal.Header closeButton>
				<Modal.Title>Confirmación de borrado</Modal.Title>
			</Modal.Header>
			<Modal.Body>
				¿Está seguro de desea eliminar al usuario {userName}?
			</Modal.Body>
			<Modal.Footer>
				<Button variant='secondary' onClick={handleClose}>
					Cancelar
				</Button>
				<Button variant='danger' onClick={handleConfirm}>
					Borrar
				</Button>
			</Modal.Footer>
		</Modal>
	);

	return (
		<>
			<PrivateNavBar />
			<Container>
				<Card>
					<Card.Body>
						<Form>
							<Form.Group className='mb-3' controlId='search'>
								<Form.Label>
									<strong className='fs-5'>Usuarios del Sistema</strong>
								</Form.Label>
							</Form.Group>
						</Form>
						<Form>
							<Form.Group className='mb-3' controlId='search'>
								<Form.Control
									type='text'
									placeholder='Buscar por Nombre o Correo'
									value={search}
									onChange={e => {
										setSearch(e.target.value);
										filterUsers(users);
									}}
									style={{
										marginBottom: '20px',
										padding: '8px',
										width: '300px',
									}}
								/>
							</Form.Group>
						</Form>
						<Row>
							<Col>
								<DataTable
									columns={headers}
									data={filteredData}
									pagination
									highlightOnHover
									responsive
									noDataComponent='Ningún usuario coincide con la búsqueda'
									paginationComponentOptions={{
										rowsPerPageText: 'Filas por página',
										rangeSeparatorText: 'de',
										noRowsPerPage: false,
										selectAllRowsItem: true,
										selectAllRowsItemText: 'Todos',
									}}
								/>
							</Col>
						</Row>
					</Card.Body>
				</Card>
				<DeleteModal
					show={showModal}
					handleClose={() => setShowModal(false)}
					handleConfirm={handleConfirm}
					userName={selectedName}
				/>
				<PopAlert message={message} setMessage={setMessage} option={option} />
			</Container>
		</>
	);
};

export default UsersManagement;
