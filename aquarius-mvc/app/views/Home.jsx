import React from "react";
import { NavLink } from "react-router-dom";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import "bootstrap/dist/css/bootstrap.min.css";
import logoImage from "/images/aquarius.png";

function Home() {
  return (
    <>
      <div className="header-container">
        <div className="logo-container">
          <img
            src={logoImage}
            alt="company logo"
            width="150px"
            height="150px"
          ></img>
        </div>
        <div className="title-container">
          <h1>Aquarius Art Gallery</h1>
        </div>
      </div>
      <Navbar expand="lg" className="w-100" variant="dark" bg="dark">
        <Container fluid>
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="nav-menu mx-auto justify-content-center">
              <NavLink to="/">Home</NavLink>
              <NavLink to="/gallery">Gallery</NavLink>
              <NavLink to="/about">About me</NavLink>
              <NavLink to="/contact">Contact me</NavLink>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default Home;
