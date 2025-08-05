import { Container, Row, Col } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import SingleBookComponent from "../components/SingleBookComponent";

function AllTheBooksComponent({textFilter, bookGenre}) {
    
    const books = bookGenre.books;
    const [filteredBooks, setFilteredBooks] = useState(bookGenre.books);
    

    useEffect(() => {
        filterBooks()
    }, [textFilter, bookGenre])

    const filterBooks = () => {
        const result = books.filter(book => book.title.toLowerCase().includes(textFilter.toLowerCase()));
        setFilteredBooks(result);
    }

    return (
        <Container className='my-3'>
        <p className='ms-1 text-secondary'>{filteredBooks.length} { filteredBooks.length == 1? ' risultato': ' risultati'}</p>
            {filteredBooks.length > 0 ? <Row className="g-5">
                {filteredBooks.map(book => 
                <Col key={book.asin} sm={6} md={4} lg={3} className='d-flex align-items-stretch'>
                    <SingleBookComponent book={book}/>
                </Col>)}
            </Row>:
            <p>Purtroppo non siamo riusciti a soddisfare la tua richiesta. </p>
            }
        </Container>
    )
}

export default AllTheBooksComponent;