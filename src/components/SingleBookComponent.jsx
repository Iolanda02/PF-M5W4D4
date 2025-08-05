import { useState } from "react";
import { Button, Card } from "react-bootstrap";
import { ArrowRightShort } from "react-bootstrap-icons";
import { Link } from "react-router";

function SingleBookComponent({book}) {
    
    const [selected, setSelected] = useState(false);

    return (
        <Card data-testid="book-card" className="h-100 w-100 highlight-card" bg="body-tertiary">
            <div className="card-img-container">
                <Card.Img style={{cursor: 'pointer' }} onClick={() => setSelected(!selected)}
                className={selected && "border border-3 border-danger"}
                    variant="top" src={book.img} />
            </div>
        <Card.Body className="d-flex flex-column justify-content-between">
            <div>
            <Card.Title>{`${book.title}`}</Card.Title>
            <Card.Text className="mb-3">{book.price} &euro;</Card.Text>
            </div>
            <div className="d-flex justify-content-end">
                <Button variant="outline-secondary" className="d-flex p-1 pe-2"
                    as={Link} to={"/details/"+book.asin}>
                    <ArrowRightShort  size={26}/> 
                    <span>Vai al dettaglio</span>
                </Button>
            </div>
        </Card.Body>
        </Card>
    )
}

export default SingleBookComponent;