import { useEffect, useState } from "react";
import { Alert, Spinner } from "react-bootstrap";
import CommentList from "./CommentList";
import AddComment from "./AddComment";
import { BASE_URL, PATH } from "../constants";

function CommentArea({book}) {

    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    let content;

    useEffect(() => {
        fetchAllComments()
    }, [])

    const fetchAllComments = () => {
        setIsLoading(true);
        setHasError(false);
        fetch(BASE_URL + '/books/'+ book.asin + PATH + '/',
            {
                headers: {
                    "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODVkOGFhN2IwMGRiZTAwMTU5OTY2M2UiLCJpYXQiOjE3NTQyMTkwNjQsImV4cCI6MTc1NTQyODY2NH0.SZQzpRdttDMG10682G2HRBoNjJxmJh4M06_RvYEXj34"
                }
            }
        )
        .then(response => {
            return response.json();
        })
        .then(data => 
            setComments(data)
        )
        .catch((err) => {
            setHasError(true);
        })
        .finally(() => setIsLoading(false))
    }

    
    const onSave = (comment, valutazione) => {
        const body = createBody(comment, valutazione);
        editComment(null, 'POST', body)
    }
    
    const onEdit = (comment, valutazione, elementId) => {
        const body = createBody(comment, valutazione);
        editComment(elementId, 'PUT', body)
    }
    
    const createBody = (comment, valutazione) => {
        return {
            comment: comment.trim(),
            rate: valutazione,
            elementId: book.asin 
        }
    }
    
    const editComment = async (id, method, body) => {
        setIsLoading(true);
        setHasError(false);
        try {
            await fetch(BASE_URL + PATH + `${id? '/' + id: ""}`,
                {
                    method,
                    body: JSON.stringify(body),
                    headers: {
                        "Content-type": "application/json",
                        "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODVkOGFhN2IwMGRiZTAwMTU5OTY2M2UiLCJpYXQiOjE3NTQyMTkwNjQsImV4cCI6MTc1NTQyODY2NH0.SZQzpRdttDMG10682G2HRBoNjJxmJh4M06_RvYEXj34"
                    }
                }
            )
            fetchAllComments();
        } catch (error) {
            setHasError(true);
        } finally { setIsLoading(false) }
    }
    
    const onDelete = async (comment) => {
        const elementId = comment._id;
        if(elementId) {
            setIsLoading(true);
            setHasError(false);
            try {
                await fetch(BASE_URL + PATH + '/' + elementId,
                    {
                        method: "DELETE",
                        headers: {
                            "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2ODVkOGFhN2IwMGRiZTAwMTU5OTY2M2UiLCJpYXQiOjE3NTQyMTkwNjQsImV4cCI6MTc1NTQyODY2NH0.SZQzpRdttDMG10682G2HRBoNjJxmJh4M06_RvYEXj34"
                        }
                    }
                )
                fetchAllComments();
            } catch(err) {
                setHasError(true);
            } finally { setIsLoading(false) }
        }
    }

    if(isLoading) {
        content = (
            <div className="d-flex justify-content-center m-3">
                <Spinner animation="border" variant="secondary" role="status">
                <span className="visually-hidden">Caricamento...</span>
                </Spinner>
            </div>
        )
    } else if(hasError) {
        content = (
            <Alert variant="danger" className="m-3">Non è stato possibile caricare i commenti del libro.</Alert>
        )
    } else {
        content = (
            <>
                <div className="d-flex justify-content-end">
                    <AddComment book={book} action="new" onSave={onSave} />
                </div>
                <div className="border-top my-2" />
                <h3>Commenti</h3>
                <CommentList comments={comments} 
                onEdit={onEdit} onDelete={onDelete}/>
            </>
        )
    }

    return ( <div>{content}</div> )
}

export default CommentArea;