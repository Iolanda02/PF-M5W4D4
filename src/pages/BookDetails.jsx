import { Button, Col, Container, Row } from "react-bootstrap";
import { Link, useParams } from "react-router";
import CommentArea from "../components/CommentArea";
import { useMemo } from "react";
import { ArrowLeftShort } from "react-bootstrap-icons";

function BookDetails({books}) {

    const params = useParams();
    const book = useMemo(() => {
        return books?.find(b => b.asin == params.asin)
    }, []);

    return (
        <Container>
            <div className="d-flex my-3">
                <Button variant="link" className="d-flex p-1 text-body"
                    as={Link} to={"/"}>
                    <ArrowLeftShort color="#6c757d" size={26}/> 
                    <span>Torna alla Home</span>
                </Button>
            </div>
            <Row>
                <Col sm={5} className="pe-4 pb-3">
                <h2>{book.title}</h2>
                <p>{book.price} &euro;</p>
                <div className="card-img-container">
                    <img src={book.img} alt="Copertina libro"/>
                </div>
                </Col>
                <Col sm={7} className="ps-4">
                    <CommentArea book={book}/>
                </Col>
            </Row>
        </Container>
    )
}

export default BookDetails;