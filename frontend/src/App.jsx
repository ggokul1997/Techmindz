
import './App.css'
import Header from './components/Header'
import Container from 'react-bootstrap/esm/Container'
import { Outlet } from "react-router-dom";



function App() {
  

  return (
    <>
      <Header/>
      <main className="py-3">
        <Container>
          <Outlet/>
        </Container>
      </main>
      

    </>
  )
}

export default App
