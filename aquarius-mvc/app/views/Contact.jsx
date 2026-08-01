import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';

function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    comments: '',
    group1: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      const response = await fetch('http://localhost:3000/api/form', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
});

      const result = await response.text();
      setMessage(result);

      if (response.ok) {
        setFormData({ firstName: '', lastName: '', email: '', comments: '', group1: '' });
      }
    } catch (error) {
      setMessage('Unable to reach the server. Make sure the backend is running.');
      console.error(error);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center">
      <Form onSubmit={handleSubmit}>
        <div className="form-container">
          <Form.Group className="mb-3">
            <Form.Label>First Name:<span className="text-danger" aria-hidden="true">*</span></Form.Label>
            <Form.Control type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Last Name:<span className="text-danger" aria-hidden="true">*</span></Form.Label>
            <Form.Control type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email address<span className="text-danger" aria-hidden="true">*</span></Form.Label>
            <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Comments: </Form.Label>
            <Form.Control as="textarea" rows={2} name="comments" value={formData.comments} onChange={handleChange} />
          </Form.Group>

          {['radio'].map((type) => (
            <div key={`inline-${type}`} className="mb-3">
              <Form.Check
                inline
                label="Customized order"
                name="group1"
                type={type}
                id={`inline-${type}Customized order`}
                value="Customized order"
                checked={formData.group1 === 'Customized order'}
                onChange={handleChange}
              />
              <Form.Check
                inline
                label="Regular order"
                name="group1"
                type={type}
                id={`inline-${type}-Regular order`}
                value="Regular order"
                checked={formData.group1 === 'Regular order'}
                onChange={handleChange}
              />
            </div>
          ))}
          <Form.Group className="mb-3">
            <Form.Label>Attachments:</Form.Label>
            <Form.Control type="file" />
          </Form.Group>

          <div className="d-flex gap-2 mb-2 justify-content-center">
            <Button as="input" type="submit" value="Submit" variant="warning" />
            <Button as="input" type="reset" value="Reset" variant="warning" />
          </div>

          {message ? <p className="text-center mt-3">{message}</p> : null}
        </div>
      </Form>
    </Container>
  );
}

export default Contact;
