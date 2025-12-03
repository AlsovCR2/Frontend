import { Card, CardBody, Container, Form, Row, Col } from 'react-bootstrap';
import useFormFields from './hooks/useFormFields';
import useHandleSubmit from './hooks/useHandleSubmit';
import PrivateNavbar from '../../components/PrivateNavBar';
import DisplayCampus from '../../components/DisplayCampus';
import DisplayHeadquarters from '../../components/DisplayHeadquarters';
import PopAlert from '../../components/PopAlert';

const Register = () => {
	const fields = useFormFields();
	const { handleSubmit } = useHandleSubmit(
		fields,
		fields.setMessage,
		fields.setOption,
	);

	return (
		<>
			<PrivateNavbar />
			<Container>
				<Row>
					<Col md={{ span: 6, offset: 3 }}>
						<h2
							className='text-center mt-3'
							style={{ fontSize: '45px', color: '#005DA4' }}
						>
							Registro de Lugares
						</h2>
						<Card className='shadow-lg my-5'>
							<CardBody
								className='p-lg-4'
								style={{ backgroundColor: '#DCF2FF' }}
							>
								<Form onSubmit={handleSubmit}>
									<div className='mb-4'>
										<label htmlFor='Site'>Lugar:</label>
										<input
											type='text'
											className='form-control mt-1'
											value={fields.site}
											onChange={fields.handleSiteChange}
											id='Site'
											aria-describedby='siteHelp'
											placeholder='Nombre del lugar'
										/>
									</div>
									<div className='mb-2'>
										<label htmlFor='Capacity'>Capacidad:</label>
										<input
											type='number'
											className='form-control mt-1'
											value={fields.capacity}
											onChange={fields.handleCapacityChange}
											id='Capacity'
											aria-describedby='capacityHelp'
											placeholder='Capacidad'
										/>
									</div>
									<div className='d-flex justify-content-center align-items-center mt-1'>
										<div className='me-4 mt-4'>
											<DisplayHeadquarters
												setHeadquarter={fields.setHeadquarterId}
											/>
										</div>
										<div className='mt-4'>
											<DisplayCampus
												setCampus={fields.setCampusId}
												selectedHeadquarter={fields.headquarterId}
											/>
										</div>
									</div>
									<div className='text-center'>
										<button
											className='btn px-5 mb-1 mt-3'
											style={{
												backgroundColor: '#005DA4',
												color: '#F9F6EE',
												width: '373px',
												fontSize: '18px',
											}}
										>
											Registrar
										</button>
									</div>
								</Form>
							</CardBody>
						</Card>
					</Col>
				</Row>
			</Container>
			<PopAlert
				message={fields.message}
				setMessage={fields.setMessage}
				option={fields.option}
			/>
		</>
	);
};

export default Register;
