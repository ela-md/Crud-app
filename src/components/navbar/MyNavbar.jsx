
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { NavLink } from 'react-router-dom';
import './MyNavbar.css'



function MyNavbar() {
    
    const expand = 'md';
    return(
       <Navbar style={{backgroundColor : 'rgb(198, 198, 198)'}} key={expand}  expand={expand} className=" mb-3" >
          <Container  >
            <Navbar.Brand  style={{color : 'rgb(33, 40, 52)'}} className='newfont fs-3' href="#">Code_State</Navbar.Brand>
            <Navbar.Toggle aria-controls={`offcanvasNavbar-expand-${expand}`} />
            <Navbar.Offcanvas
              id={`offcanvasNavbar-expand-${expand}`}
              aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
              placement="end"
            >
              <Offcanvas.Header closeButton>
                <Offcanvas.Title id={`offcanvasNavbarLabel-expand-${expand}`}>
                  Code_State
                </Offcanvas.Title>
              </Offcanvas.Header>
              <Offcanvas.Body>
                <Nav className="justify-content-end flex-grow-1 pe-3">
                  <NavLink className='nav-link' to='/'>Home</NavLink>
                  <NavLink className='nav-link' to='/add-article'>Add Article</NavLink>
                  <NavLink className='nav-link' to='/articles'>Articles</NavLink>
                  <NavLink className='nav-link' to='/about'>About Us</NavLink>
                 
                </Nav>
              </Offcanvas.Body>
            </Navbar.Offcanvas>
          </Container>
        </Navbar>
    )
    
}

export default MyNavbar