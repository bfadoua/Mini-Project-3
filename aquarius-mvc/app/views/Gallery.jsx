import Card from 'react-bootstrap/Card';

function Gallery() {
  return (
    <>
    <h2>Ceramic</h2>
      <div className="images-box">  
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Diffuser.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Bamboo-Pitcher.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Holder.jpg" />
        </Card>
      </div>
      <h2>Glass</h2>
      <div className="images-box">
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/FuchiaTumbler.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/GlassVase.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/CandleJar.jpg" />
        </Card>
      </div>
      <h2>Wood Surfaces</h2>
      <div className="images-box">
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Mushroom.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Waterfall.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/BlueFlower.jpg" />
        </Card>
      </div>
      <h2>Galvanized Pots</h2>
      <div className="images-box"> 
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/MetalVase.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Planters.jpg" />
        </Card>
        <Card style={{ width: "25rem" }}>
          <Card.Img variant="top" src="/images/Holder.jpg" />
        </Card>
      </div>
    </>
  );
}

export default Gallery;

