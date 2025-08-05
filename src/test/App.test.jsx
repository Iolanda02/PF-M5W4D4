import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import App from "../App";
import fantasy from '../data/fantasy.json';
import CommentArea from "../components/CommentArea";
import userEvent from "@testing-library/user-event";

describe('Test EpiBooks', () =>{
    test('Componente Welcome caricato', () => {
        render(<App />);

        expect(screen.getByText(/Benvenuto in EpiBooks!/i)).toBeInTheDocument();
    });

    test('Componente AllTheBooksComponent carica correttamente le prime 10 card', () => {
        render(<App />);

        fantasy.filter((_, i)=> i < 10).forEach(book => {
            expect(screen.getByText(book.title)).toBeInTheDocument();
        });

    })

    test('Componente CommentArea caricato', async () => {
        render(<CommentArea book={fantasy[0]}/>);

        await waitFor(() => {
            expect(screen.getByText(/Commenti/i)).toBeInTheDocument();
        })
    })

    test('Fitraggio dei libri', async () => {
        const user = userEvent.setup();
        render(<App />);

        const searchInput = screen.getByPlaceholderText(/Cerca il libro/i);
        
        await user.type(searchInput, 'sword of d');

        const filteredCards = screen.getAllByTestId('book-card');
        expect(filteredCards).toHaveLength(1);
        
        expect(screen.getByText(/10.39/i)).toBeInTheDocument();

        expect(screen.queryByText(/The Last Wish: Introducing the Witcher/i)).not.toBeInTheDocument();
    })

})
