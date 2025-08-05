
import fantasy from './data/fantasy.json';
import history from './data/history.json';
import horror from './data/horror.json';
import romance from './data/romance.json';
import scifi from './data/scifi.json';


export const BASE_URL = "https://striveschool-api.herokuapp.com/api";
export const PATH = "/comments";

export const booksByGenre = [
    {value: 'fantasy', text: 'Fantasy', books: fantasy},
    {value: 'history', text: 'History', books: history},
    {value: 'horror', text: 'Horror', books: horror},
    {value: 'romance', text: 'Romance', books: romance},
    {value: 'scifi', text: 'Scifi', books: scifi},
]