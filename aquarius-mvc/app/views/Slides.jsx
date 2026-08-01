import React from 'react';
import { Carousel } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';


function Slides() {

  return (
     <div className="d-flex justify-content-center" >
    <Carousel style={{ width: '50vw', height: '40vh' }} interval={2000}>
      <Carousel.Item > 
        <img className="d-block w-100" 
          src={'/images/Grapes.jpg'}
          alt="First slide"
        />
      </Carousel.Item>
      <Carousel.Item interval={2000}>
        <img className="d-block w-100" 
          src={'/images/BerriesJar.jpg'}
          alt="Second slide"
        />
      </Carousel.Item>
      <Carousel.Item>
        <img className="d-block w-100" 
          src={'/images/Canvas.jpg'}
          alt="Third slide"
        /> 
      </Carousel.Item>
    </Carousel>
    </div>
  );
}

export default Slides;



