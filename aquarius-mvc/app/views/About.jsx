import Card from 'react-bootstrap/Card';

function About() {
  
  return (
    <>
    <div id="myportrait">
      <Card style={{ width: "20rem" }}>
        <Card.Img variant="top" src="/images/Majda.jpg" />
      </Card>
      </div>
      <div className="text-container">
        <p>
        <b>Artist Biography:</b> <br/>
        Born and raised in Morocco, my artistic journey began in middle school,
        where I first developed a deep passion for drawing. Although the demands
        of a full-time career and family responsibilities later forced my art to
        take a backseat, the 2020 lockdown became a turning point. Reigniting my
        creative drive, I began experimenting with painting on non-traditional
        surfaces. I view painting as a practice deeply rooted in patience and
        perseverance. Every new surface presents a unique challenge, requiring
        focus to transform everyday objects into art. 
        </p>

        <p>
        <b>Connect With Me</b> <br />
        Scan the QR code below to explore my gallery and follow my creative
        journey on Instagram!
        </p>
      </div>

      <Card style={{ width: "10rem" }} className="container">
        <Card.Img variant="top" src="/images/InstagramQR.jpg" />
      </Card>
    </>
  );
}

export default About;
