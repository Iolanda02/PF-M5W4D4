import { useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { PencilFill, Plus, TrashFill } from "react-bootstrap-icons";
import StarRatingEditable from "./StarRatingEditable";


function AddComment({editComment, action, onSave, onDelete, onEdit}) {
    
    const [showModal, setShowModal] = useState(false);
    const [comment, setComment] = useState('');
    const [valutazione, setValutazione] = useState(0);
    
    const handleCloseModal = () => setShowModal(false);
    const handleShowModal = () => setShowModal(true);

    let startButton;
    let modalTitle;
    let modalBody;
    let actionButton;

    const handleShowModalForEdit = () => {
        setComment(editComment.comment);
        setValutazione(editComment.rate);
        handleShowModal();
    }
    
    const handleAction = () => {
        switch(action) {
            case 'new':
                onSave(comment, valutazione);
                setComment('');
                break;
            case 'edit':
                onEdit(comment, valutazione, editComment._id);
                setComment('');
                break;
            case 'delete':
                onDelete(editComment);
                break;
            default:
                break;
        }
        handleCloseModal();
    };
    
    const createTitle = 'Aggiungi il tuo commento';
    const editTitle = 'Modifica il tuo commento';
    const deleteTitle = 'Elimina il tuo commento';

    const editButton = 'Salva';
    const deleteButton = 'Conferma';

    const editBody = (
        <Form noValidate>
            <Form.Group className="mb-3" controlId="formRating">
                <Form.Label>La tua valutazione</Form.Label>
                {/* Ecco dove inseriamo il nostro componente custom! */}
                <StarRatingEditable 
                rating={valutazione} 
                onRatingChange={setValutazione} 
                />
            </Form.Group>
            <Form.Group>
            <Form.Label>Commento</Form.Label>
            <Form.Control
                as="textarea"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Inserisci il tuo commento qui..."
            />
            </Form.Group>
        </Form>
    );

    const deleteBody = (
        <>
        <p>Sei sicuro di voler eliminare il tuo commento?</p>
        <p>Se confermi e procedi con l'eliminazione non sarà più possibile recuperarlo.</p>
        </>
    );

    const startButtonCreate = (
        <Button variant="outline-secondary" className="d-flex p-1 pe-2"
        onClick={handleShowModal}>
            <Plus size={26}/> 
            <span>Aggiungi commento</span>
        </Button>
    )

    const startButtonEdit = (
        <button onClick={handleShowModalForEdit}  className="icon-button" aria-label="Modifica commento" 
        >
        <PencilFill size={20}/>
        </button>
    )

    const startButtonDelete = (
        <button onClick={handleShowModal} 
        className="icon-button" aria-label="Elimina commento">
        <TrashFill size={20}/>
        </button>
    )

    switch(action) {
        case 'new':
            startButton = startButtonCreate;
            modalTitle = createTitle;
            modalBody = editBody;
            actionButton = editButton;
            break;
        case 'edit':
            startButton = startButtonEdit;
            modalTitle = editTitle;
            modalBody = editBody;
            actionButton = editButton;
            break;
        case 'delete':
            startButton = startButtonDelete;
            modalTitle = deleteTitle;
            modalBody = deleteBody;
            actionButton = deleteButton;
        default:
            break;
    }


    return (
        <>
            {startButton}
            <Modal 
                show={showModal} 
                onHide={handleCloseModal}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                <Modal.Title>{modalTitle}</Modal.Title>
                </Modal.Header>
                
                <Modal.Body>
                    {modalBody}
                </Modal.Body>
                
                <Modal.Footer>
                <Button variant="secondary" onClick={handleCloseModal}>
                    Annulla
                </Button>
                <Button variant="primary" onClick={handleAction}
                disabled={(!comment || !valutazione) && action != 'delete'}>
                    {actionButton}
                </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

export default AddComment;