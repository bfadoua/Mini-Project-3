import React from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';


function Contact() {
  return (
    <Container className="d-flex justify-content-center align-items-center">
    <Form>
      <div className="form-container">
        <Form.Group className="mb-3">
          <Form.Label>First Name:<span className="text-danger" aria-hidden="true">*</span></Form.Label>
          <Form.Control type="text"/>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Last Name:<span className="text-danger" aria-hidden="true">*</span></Form.Label>
          <Form.Control type="text"/>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email address<span className="text-danger" aria-hidden="true">*</span></Form.Label>
          <Form.Control type="email"/>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Comments: </Form.Label>
          <Form.Control as="textarea" rows={2} />
        </Form.Group>

        {["radio"].map((type) => (
          <div key={`inline-${type}`} className="mb-3">
            <Form.Check
              inline
              label="Customized order"
              name="group1"
              type={type}
              id={`inline-${type}Customized order`}
            />
            <Form.Check
              inline
              label="Regular order"
              name="group1"
              type={type}
              id={`inline-${type}-Regular order`}
            />
          </div>
        ))}
        <Form.Group className="mb-3">
          <Form.Label>Attachments:</Form.Label>
          <Form.Control type="file" />
        </Form.Group>

        <div className="d-flex gap-2 mb-2 justify-content-center">
          <Button as="input" type="submit" value="Submit" variant="warning"/>
          <Button as="input" type="reset" value="Reset"  variant="warning"/>
        </div>
        
      </div>
    </Form>
  </Container>
  );
}

export default Contact;
