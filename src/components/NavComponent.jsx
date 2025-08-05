import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import { Button, Col, Form, Row } from 'react-bootstrap';
import { booksByGenre } from '../constants';
import { useThemeContext } from '../contexts/contextTheme';
import { useEffect } from 'react';
import { MoonStarsFill, SunFill } from 'react-bootstrap-icons';
import { Link } from 'react-router';
import { useLocationContext } from '../contexts/contextLocation';

function NavComponent({setTextFilter, setBookGenre}) {

  const {theme, toggleTheme} = useThemeContext();
  const {hideHomeElements} = useLocationContext();

  useEffect(() => {
    document.body.dataset["bsTheme"] = theme
  }, [theme])
  
  const handleGenereChange = (e) => {
    const value = e.target.value;
    const genre = booksByGenre.find(g => g.value === value);
    setBookGenre(genre);
  };

  return (
    <header>
      <Navbar>
        <Container className='align-items-end'>
          <Navbar.Brand as={Link} to="/">EpiBooks 📚</Navbar.Brand>
          <Row className={ `w-100 justify-content-end ps-5' 
          ${hideHomeElements? 'd-none': 'd-flex'}`}>
                <Col lg={3} md={10}>
                    <Form.Group>
                        <Form.Label>Genere</Form.Label>
                        <Form.Select
                            onChange={handleGenereChange}>
                            {booksByGenre.map((t, i) => 
                            <option key={i} value={t.value}>
                                {t.text}
                            </option>)}
                        </Form.Select>
                    </Form.Group>
                </Col>
                <Col lg={7} md={10}>
                    <Form.Group>
                        <Form.Label>Filtra</Form.Label>
                        <Form.Control type="text" 
                            placeholder="Cerca il libro" 
                            onChange={(e) => setTextFilter(e.target.value)}
                        />
                    </Form.Group>
                </Col>
          </Row>
          <Button className='ms-3' variant={theme} onClick={toggleTheme}>
            {theme == 'dark'? 
              <MoonStarsFill size={25}/> : 
              <SunFill  size={25}/> }
          </Button>

        </Container>
      </Navbar>
    </header>
  );
}

export default NavComponent;