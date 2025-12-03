import { Card, CardBody, Container, Form, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import useFormFields from './hooks/useFormFields';
import useHandleSubmit from './hooks/useHandleSubmit';
import PopAlert from '../../components/PopAlert';

const LogIn = () => {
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
					<div className='col-md-6 offset-md-3'>
						<h1 className='text-center mt-3' style={{ fontSize: '45px', color: '#005DA4'}}>Urganízalo</h1>
						<Card className='shadow-lg my-5'>
							<CardBody
								className='p-lg-4'
								style={{ backgroundColor: '#DCF2FF' }}
							>
								<Form onSubmit={handleSubmit}>
									<div className='d-flex w-100 justify-content-center mt-2 mb-2'>
										<h2 style={{ fontSize: '35px', color: '#005DA4' }}>Inicio de Sesión</h2>
									</div>
									<div className='d-flex w-100 justify-content-center'>
										<img
											src='./public/ucr.png'
											className='img-fluid my-4'
											style={{
												height: '200px',
												width: '200px',
												objectFit: 'cover',
											}}
											width='200px'
											alt='profile'
										/>
									</div>
									<div className='mb-3'>
										<input
											type='text'
											className='form-control'
											value={fields.email}
											onChange={fields.handleEmailChange}
											id='Email'
											aria-describedby='emailHelp'
											placeholder='Correo institucional'
										/>
									</div>
									<div className='mb-3'>
										<input
											type='password'
											className='form-control'
											value={fields.password}
											onChange={fields.handlePasswordChange}
											id='password'
											placeholder='Contraseña'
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
											Iniciar Sesión
										</button>
									</div>
								</Form>
								<div className='text-center fs-5'>
									<p>
										¿No tienes una cuenta?{' '}
										<Link to='/register'>Regístrate aquí</Link>
									</p>
								</div>
							</CardBody>
						</Card>
					</div>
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

export default LogIn;
