import { ListGroup } from "react-bootstrap";
import SingleComment from "./SingleComment";

function CommentList({comments, onEdit, onDelete}) {
    return (
        <ListGroup variant="flush" className="m-2">
            {comments && comments.length > 0 ? (
            comments.map((comment, index) => 
            <SingleComment key={index} comment={comment}
            onEdit={onEdit} onDelete={onDelete}/>)
            ) : (
            <ListGroup.Item>Nessun commento ancora.</ListGroup.Item>
            )}
        </ListGroup>
    )
}

export default CommentList;