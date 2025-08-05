import { ListGroup } from "react-bootstrap";
import StarRatingReadOnly from "./StarRatingReadOnly";
import AddComment from "./AddComment";
import { useUserContext } from "../contexts/contextUser";

function SingleComment({comment, onEdit, onDelete}) {

    const {user} = useUserContext();

    return (
        <ListGroup.Item data-testid="book-comment" key={comment.id} className="d-flex flex-column">
        <div className="d-flex align-items-center gap-2">
            <strong className="me-1">{comment.author}</strong>
            {
                user.username === comment.author &&
                <>
                <AddComment editComment={comment} action="edit"
                onEdit={onEdit}/>
                <AddComment editComment={comment} action="delete"
                onDelete={onDelete}/>
                </>
            }
        </div>
            <StarRatingReadOnly rate={comment.rate} />
        <div className="">{comment.comment}</div>
        </ListGroup.Item>
    )
}

export default SingleComment;