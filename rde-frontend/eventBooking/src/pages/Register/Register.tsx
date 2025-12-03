import { Card, CardBody, Container, Form, Row, Col } from 'react-bootstrap';
import useFormFields from './hooks/useFormFields';
import useHandleSubmit from './hooks/useHandleSubmit';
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
			<Container>
				<Row>
					<Col md={{ span: 6, offset: 3 }}>
						<h2
							className='text-center mt-3'
							style={{ fontSize: '45px', color: '#005DA4' }}
						>
							¡Bienvenido a Urganizalo!
						</h2>
						<Card className='shadow-lg my-5'>
							<CardBody
								className='p-lg-4'
								style={{ backgroundColor: '#DCF2FF' }}
							>
								<Form onSubmit={handleSubmit}>
									<div className='d-flex w-100 justify-content-center'>
										<h2 style={{ fontSize: '35px', color: '#005DA4' }}>Regístrate</h2>
									</div>
									<div className='mb-3'>
										<label htmlFor='Name'>Nombre Completo</label>
										<input
											type='text'
											className='form-control'
											value={fields.name}
											onChange={fields.handleNameChange}
											id='Name'
											aria-describedby='nameHelp'
											placeholder='Nombre Completo'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='StudentId'>Carnet de estudiante</label>
										<input
											type='text'
											className='form-control'
											value={fields.studentid}
											onChange={fields.handleStudentIdChange}
											id='StudentId'
											aria-describedby='studenIdHelp'
											placeholder='Carnet de estudiante'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='birthdate'>Fecha de nacimiento</label>
										<input
											type='date'
											className='form-control'
											value={fields.birthdate}
											onChange={fields.handleBirthdateChange}
											id='birthdate'
											placeholder='Fecha de nacimiento'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='emailAddress'>Correo electrónico</label>
										<input
											type='email'
											className='form-control'
											value={fields.emailAddress}
											onChange={fields.handleEmailAddressChange}
											id='emailAddress'
											placeholder='Correo electrónico'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='phone'>Teléfono</label>
										<input
											type='tel'
											className='form-control'
											value={fields.phone}
											onChange={fields.handlePhoneChange}
											id='phone'
											placeholder='Teléfono'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='address'>Dirección</label>
										<input
											type='text'
											className='form-control'
											value={fields.address}
											onChange={fields.handleAddressChange}
											id='address'
											placeholder='Dirección'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='scholarship'>Beca</label>
										<select
											className='form-control'
											value={fields.scholarship}
											onChange={fields.handleScholarshipChange}
											id='scholarship'
										>
											<option value='0'>No Tengo</option>
											<option value='1'>1</option>
											<option value='2'>2</option>
											<option value='3'>3</option>
											<option value='4'>4</option>
											<option value='5'>5</option>
										</select>
									</div>
									<div className='mb-3'>
										<label htmlFor='password'>Contraseña</label>
										<input
											type='password'
											className='form-control'
											value={fields.password}
											onChange={fields.handlePasswordChange}
											id='password'
											placeholder='Contraseña'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='repeatPassword'>Repetir Contraseña</label>
										<input
											type='password'
											className='form-control'
											value={fields.repeatPassword}
											onChange={fields.handleRepeatPasswordChange}
											id='repeatPassword'
											placeholder='Repetir Contraseña'
										/>
									</div>
									<div className='text-center'>
										<button
											className='btn px-5 mb-5 w-100'
											style={{
												backgroundColor: '#005DA4',
												color: '#F9F6EE',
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
