import { useState } from 'react';
import { Container } from 'react-bootstrap';
import Alert from 'react-bootstrap/Alert';
import { useLocationContext } from '../contexts/contextLocation';

function WelcomeComponent() {
  const [show, setShow] = useState(true);
  const {hideHomeElements} = useLocationContext();

  return (
    <>
      {
        !hideHomeElements &&
        <Container>
          <Alert show={show} className="mt-4 text-center" variant="light"
          onClose={() => setShow(false)} dismissible>
            <Alert.Heading>Benvenuto in EpiBooks!</Alert.Heading>
            <p className='mb-0'>
              Seleziona il tuo <em>genere</em> preferito e <em>filtra</em> i risultati di ricerca per trovare subito il tuo libro epico 🤩
            </p>
          </Alert>
        </Container>
      }
    </>
  )
}

export default WelcomeComponent;