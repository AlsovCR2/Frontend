import { Card, CardBody, Container, Form, Row, Col } from 'react-bootstrap';
import PopAlert from '../../components/PopAlert';
import useFormFields from './hooks/useFormFields';
import useHandleSubmit from './hooks/useHandleSubmit';
import PrivateNavBar from '../../components/PrivateNavBar';

const RegisterAdmin = () => {
	const fields = useFormFields();
	const { handleSubmit } = useHandleSubmit(
		fields,
		fields.setMessage,
		fields.setOption,
		fields.setLoading,
	);

	return (
		<>
			<PrivateNavBar />
			<Container>
				<Row>
					<Col md={{ span: 6, offset: 3 }}>
						<h2 className='d-flex w-100 justify-content-center' style={{ fontSize: '35px', color: '#005DA4' }}>
							Registro de Administradores
						</h2>
						<Card className='shadow-lg my-5'>
							<CardBody
								className='p-lg-4'
								style={{ backgroundColor: '#DCF2FF' }}
							>
								<Form onSubmit={handleSubmit}>
									<div className='mb-3'>
										<label htmlFor='name'>Nombre Completo</label>
										<input
											type='text'
											className='form-control'
											value={fields.name}
											onChange={fields.handleNameChange}
											id='name'
											placeholder='Nombre'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='emailAddress'>Correo Electrónico</label>
										<input
											type='email'
											className='form-control'
											value={fields.emailAddress}
											onChange={fields.handleEmailChange}
											id='emailAddress'
											placeholder='Correo Electrónico'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='phone'>Teléfono</label>
										<input
											type='text'
											className='form-control'
											value={fields.phone}
											onChange={fields.handlePhoneChange}
											id='phone'
											placeholder='Teléfono'
										/>
									</div>
									<div className='mb-3'>
										<label htmlFor='birthdate'>Fecha de Nacimiento</label>
										<input
											type='date'
											className='form-control'
											value={fields.birthdate}
											onChange={fields.handleBirthdateChange}
											id='birthdate'
											placeholder='Fecha de Nacimiento'
										/>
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
											disabled={fields.loading}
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

export default RegisterAdmin;
