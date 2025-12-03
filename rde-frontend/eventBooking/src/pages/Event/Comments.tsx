import { useState, useEffect, useRef } from 'react';
import { Button, Card, Form, Modal } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSmile, faTrash } from '@fortawesome/free-solid-svg-icons';
import Picker from '@emoji-mart/react';
import data from '@emoji-mart/data';
import PopAlert from '../../components/PopAlert';
import { decodeToken } from '../../utils/jwtUtils';
import { CommentRequest, CommentResponse } from './types/CommentRequest';
import { Event } from './types/Event';
import {
	getCommentsByEvent,
	publishComment,
	deleteComment,
} from '../../services/events.service';
import {
	formatDateTimeWithDate,
} from '../../utils/formatDate';


const Comments = ({ event }: { event: Event }) => {
	const [comments, setComments] = useState<CommentResponse[]>([]);
	const [newComment, setNewComment] = useState<string>('');
	const [message, setMessage] = useState('');
	const [option, setOption] = useState(0);
	const [userIdentifier, setUserIdentifier] = useState<string>('');
	const [showModal, setShowModal] = useState(false);
	const [selectedCommentId, setSelectedCommentId] = useState('');
	const [showEmojiPicker, setShowEmojiPicker] = useState<boolean>(false);
	const pickerRef = useRef(null);

	useEffect(() => {
		const user_token = localStorage.getItem('token') || '';
		try {
			const decodedT = decodeToken(user_token);
			setUserIdentifier(decodedT?.id || '');
		} catch (error) {
			setMessage(`Error al obtener el token: ${error}`);
			setOption(0);
		}
		getComments(event.id);
	}, [event.id]);

	const getComments = async (eventId: string) => {
		try {
			const response = await getCommentsByEvent(eventId);
		
			setComments(response);
			
		} catch (error) {
			setMessage(String(error));
			setOption(0);
		}
	};

	const handleAddComment = async () => {
		if (newComment.trim() === '') return;

		try {
			const user_token = localStorage.getItem('token') || '';
			const decodedT = decodeToken(user_token);
			const currentDateTime = new Date();
			const formattedDateTime = formatDateTimeWithDate(currentDateTime);

			const comment: CommentRequest = {
				comment: newComment,
				datetime: formattedDateTime,
				userId: decodedT?.id || '',
				eventId: event.id,
			};

			const response = await publishComment(comment);
			setMessage(response);
			setOption(1);
			await getComments(event.id);
			setNewComment('');
		} catch (error) {
			setMessage(String(error));
			setOption(0);
		}
	};

	const handleEmojiSelect = (emoji: any) => {
		setNewComment(newComment + emoji.native);
		setShowEmojiPicker(false);
	};

	const handleDelete = (commentId: string) => {
		setSelectedCommentId(commentId);
		setShowModal(true);
	};

	const handleDeleteComment = async () => {
		try {
			const response = await deleteComment(selectedCommentId);
			setComments(comments.filter(comment => comment.id !== selectedCommentId));
			setShowModal(false);
			setMessage(response);
			setOption(1);
		} catch (error) {
			setMessage(String(error));
			setOption(0);
		}
	};

	const DeleteModal = ({
		show,
		handleClose,
		handleConfirm,
	}: {
		show: boolean;
		handleClose: () => void;
		handleConfirm: () => void;
	}) => (
		<Modal show={show} onHide={handleClose}>
			<Modal.Header closeButton>
				<Modal.Title>Confirmación de borrado</Modal.Title>
			</Modal.Header>
			<Modal.Body>¿Está seguro de desea eliminar su comentario?</Modal.Body>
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
			<Card className='shadow-lg mt-4'>
				<Card.Body>
					<h5 className='mb-4'>Comentarios</h5>
					<Form.Group controlId='comment'>
						<Form.Control
							as='textarea'
							rows={3}
							placeholder='Escribe tu comentario aquí...'
							value={newComment}
							onChange={e => setNewComment(e.target.value)}
						/>
						<div className='mt-2 d-flex align-items-center'>
							<Button variant='light' onClick={() => setShowEmojiPicker(true)}>
								<FontAwesomeIcon icon={faSmile} />
							</Button>
							{showEmojiPicker && (
								<div
									ref={pickerRef}
									style={{ position: 'absolute', zIndex: 1000 }}
								>
									<Picker
										data={data}
										onEmojiSelect={handleEmojiSelect}
										locale={'es'}
									/>
								</div>
							)}
						</div>
					</Form.Group>
					<Button className='mt-2' variant='primary' onClick={handleAddComment}>
						Añadir Comentario
					</Button>
					<hr />
					<div>
						{comments.length > 0 ? (
							comments.map(comment => (
								<div className='d-flex justify-content-between'>
									<div key={comment.id} className='mb-3'>
										<strong>
											{comment.userId == userIdentifier ? 'Yo' : 'Anónimo'}
										</strong>{' '}
										{comment.dateTime.slice(0,16)}
										<Card.Text>{comment.comment}</Card.Text>
									</div>
									{comment.userId === userIdentifier ? (
										<Button
											variant='danger'
											size='sm'
											onClick={() => handleDelete(comment.id)}
											style={{
												width: '36px',
												height: '36px',
												display: 'flex',
												justifyContent: 'center',
												alignItems: 'center',
												padding: '0',
											}}
										>
											<FontAwesomeIcon icon={faTrash} />
										</Button>
									) : (
										''
									)}
								</div>
							))
						) : (
							<Card.Text>No hay comentarios</Card.Text>
						)}
					</div>
				</Card.Body>
			</Card>
			<DeleteModal
				show={showModal}
				handleClose={() => setShowModal(false)}
				handleConfirm={handleDeleteComment}
			/>
			<PopAlert message={message} setMessage={setMessage} option={option} />
		</>
	);
};

export default Comments;
