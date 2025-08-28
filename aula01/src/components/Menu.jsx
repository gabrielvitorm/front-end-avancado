import React from 'react'
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Menu = () => {
  return (
    <Navbar bg='dark' variant='dark' expand='lg' sticky='top' className='shadow'>
        <Container>
            <Navbar.Brand as={Link} to="/" className='fw-bold'>
                Calculadora
            </Navbar.Brand>
            <Navbar.Toggle aria-controls='menu-principal'/>
            <Navbar.Collapse id='menu-principal'>
                <Nav className='me-auto'>
                    <Nav.Link as={Link} to="/adicao">Adição</Nav.Link>
                    <Nav.Link as={Link} to="/subtracao">Subtração</Nav.Link>
                    <Nav.Link as={Link} to="/divisao">Divisão</Nav.Link>
                    <Nav.Link as={Link} to="/multiplicacao">Multiplicação</Nav.Link>
                </Nav>
            </Navbar.Collapse>
        </Container>
    </Navbar>
  )
}

export default Menu