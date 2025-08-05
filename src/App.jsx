import NavComponent from './components/NavComponent'
import FooterComponent from './components/FooterComponent'
import WelcomeComponent from './components/WelcomeComponent'
import { useState } from 'react'
import { booksByGenre } from './constants'
import { ThemeProvider } from './contexts/contextTheme'
import { BrowserRouter, Route, Routes } from 'react-router'
import NotFound from './components/NotFound'
import { LocationProvider } from './contexts/contextLocation'
import AllTheBooksComponent from './pages/AllTheBooksComponent'
import BookDetails from './pages/BookDetails'
import { UserProvider } from './contexts/contextUser'

function App() {

  const [textFilter, setTextFilter] = useState('');
  const [bookGenre, setBookGenre] = useState(booksByGenre[0]);

  return (
    <>
    <BrowserRouter>
      <ThemeProvider>
      <LocationProvider>
      <UserProvider>
        <NavComponent 
          textFilter={textFilter}
          setTextFilter={setTextFilter}
          bookGenre={bookGenre}
          setBookGenre={setBookGenre}
        />
        <main className='pt-3 pb-5'>
          <WelcomeComponent />
          <Routes>
            <Route path='/' element={<AllTheBooksComponent
            textFilter={textFilter}
            bookGenre={bookGenre}
          />} />
          <Route path='/details/:asin' element={<BookDetails books={bookGenre.books}/>}/>
          <Route path='*' element={<NotFound />}/>
          </Routes>
        </main>
        <FooterComponent />
      </UserProvider>
      </LocationProvider>
      </ThemeProvider>
    </BrowserRouter>
    </>
  )
}

export default App;
