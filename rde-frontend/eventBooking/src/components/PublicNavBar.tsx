import React, { useContext, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { Container, Form, InputGroup, Nav, Navbar } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { SearchContext } from '../App';
import '../App.css';

const PublicNavBar = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { setSearchTerm, setSearchDate } = useContext(SearchContext);

	const [search, setSearch] = useState('');
	const [date, setDate] = useState<Date | null>(null);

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
		if (location.pathname.startsWith('/createdEvents')) {
			navigate('/createdEvents');
		} else {
			navigate('/home');
		}
	};

	const handleCreateEventClick = () => {
		navigate('/createEvent');
	};

	return (
		<Navbar
			expand='lg'
			className='bg-body-tertiary'
			style={{marginTop: '-8px', zIndex: 2 }}
		>
			<Container
				fluid
				style={{ backgroundColor: '#005DA4', height: '70px' }}
				className='mb-4'
			>
				<Navbar.Brand
					href='/home'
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
							href='/bookedEvents'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Eventos Reservados
						</Nav.Link>
						<Nav.Link
							onClick={handleCreateEventClick}
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Crear Mi Evento
						</Nav.Link>
						<Nav.Link
							href='/createdEvents'
							className='fs-5'
							style={{ color: '#F9F6EE' }}
						>
							Eventos Creados
						</Nav.Link>
					</Nav>
					{location.pathname !== '/createEvent' && (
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

export default PublicNavBar;
