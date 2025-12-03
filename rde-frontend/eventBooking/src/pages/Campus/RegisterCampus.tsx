import { Card, CardBody, Container, Form, Row, Col } from 'react-bootstrap';
import PrivateNavbar from '../../components/PrivateNavBar';
import DisplayHeadquarters from '../../components/DisplayHeadquarters';
import PopAlert from '../../components/PopAlert';
import useFormFields from './hooks/useFormFields';
import useValidation from './hooks/useValidation';
import useHandleSubmit from './hooks/useHandleSubmit';

const Register = () => {
	const fields = useFormFields();
	const { validateForm } = useValidation(fields);
	const { handleSubmit } = useHandleSubmit(fields, validateForm);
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
							Registro de Campus
						</h2>
						<Card className='shadow-lg my-5'>
							<CardBody
								className='p-lg-4'
								style={{ backgroundColor: '#DCF2FF' }}
							>
								<Form onSubmit={handleSubmit}>
									<div className='mb-4'>
										<label htmlFor='Name'>Nombre:</label>
										<input
											type='text'
											className='form-control mt-1'
											value={fields.name}
											onChange={fields.handleNameChange}
											id='Name'
											aria-describedby='nameHelp'
											placeholder='Nombre del Campus'
										/>
									</div>
									<div className='mb-2'>
										<label htmlFor='Location'>Ubicación:</label>
										<input
											type='text'
											className='form-control mt-1'
											value={fields.location}
											onChange={fields.handleLocationChange}
											id='Location'
											aria-describedby='locationHelp'
											placeholder='Ubicación'
										/>
									</div>
									<div className='mt-4'>
										<DisplayHeadquarters
											setHeadquarter={fields.setHeadquarterId}
										/>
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
