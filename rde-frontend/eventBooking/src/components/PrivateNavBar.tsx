import React, { useContext, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { useLocation } from 'react-router-dom';
import { Container, Form, InputGroup, Nav, Navbar } from 'react-bootstrap';
import { SearchContext } from '../App';
import DatePicker from 'react-datepicker';

const PrivateNavBar = () => {
	const { setSearchTerm, setSearchDate } = useContext(SearchContext);
	const [search, setSearch] = useState('');
	const [date, setDate] = useState<Date | null>(null);
	const location = useLocation();

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const searchTerm = e.target.value;
		setSearch(searchTerm);
		setSearchTerm(searchTerm);
	};

	const handleDateChange = (date: Date | null) => {
		setDate(date);
		setSearchDate(date ? date.toISOString() : null);
	};

	const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
	};

	return (
		<Navbar
			expand='lg'
			className='bg-body-tertiary'
			style={{ marginTop: '-8px', marginBottom: '15px', zIndex: 2 }}
		>
			<Container
				fluid
				style={{ backgroundColor: '#005DA4', height: '70px' }}
				className='mb-4'
			>
				<Navbar.Brand
					href='/AdminHome'
					className='fs-4'
					style={{ color: '#F9F6EE' }}
				>
					Urganízalo
				</Navbar.Brand>
				<Navbar.Toggle
					aria-controls='navbarScroll'
					className='m-1'
					style={{ backgroundColor: '#F9F6EE' }}
				/>
				<Navbar.Collapse
					id='navbarScroll'
					style={{ backgroundColor: '#005DA4' }}
				>
					<Nav
						className='me-auto my-2 my-lg-0'
						style={{ maxHeight: '100px' }}
						navbarScroll
					>
						<Nav.Link
							href='/RegisterAdmin'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Registrar Administradores
						</Nav.Link>
						<Nav.Link
							href='/RegisterHq'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Gestión de Sedes
						</Nav.Link>
						<Nav.Link
							href='/RegisterCampus'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Gestión de Campus
						</Nav.Link>
						<Nav.Link
							href='/RegisterPlace'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Gestión de Lugares
						</Nav.Link>
						<Nav.Link
							href='/ManageUsers'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Gestión de Usuarios
						</Nav.Link>
					</Nav>
					{location.pathname === '/AdminHome' && (
						<Form
							className='d-flex align-items-center'
							onSubmit={handleSearchSubmit}
						>
							<div className='flex-grow-1'>
								<DatePicker
									selected={date}
									onChange={handleDateChange}
									dateFormat='dd/MM/yyyy'
									isClearable
									placeholderText='Seleccionar fecha'
									className='form-control'
									popperPlacement='bottom-end'
									wrapperClassName='date-picker-wrapper'
								/>
							</div>
							<InputGroup>
								<Form.Control
									type='search'
									placeholder='Buscar'
									aria-label='Buscar'
									value={search}
									onChange={handleSearchChange}
									className='form-control form-control-m'
								/>
								<InputGroup.Text
									style={{ backgroundColor: '#ffffff', border: 'none' }}
								>
									<FontAwesomeIcon icon={faSearch} style={{ color: '#aaa' }} />
								</InputGroup.Text>
							</InputGroup>
						</Form>
					)}
				</Navbar.Collapse>
			</Container>
		</Navbar>
	);
};

export default PrivateNavBar;
