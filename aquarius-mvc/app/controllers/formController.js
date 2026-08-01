import Form from '../models/form.js';


export const submitForm = async (req, res) => {
  try {
    const formData = new Form({
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      email: req.body.email,
      comments: req.body.comments,
      group1: req.body.group1
    });

    await formData.save();
    res.status(200).send('Form data successfully saved to MongoDB!');
  } catch (error) {
    console.error('Save error:', error);
    res.status(500).send('Error saving data: ' + error.message);
  }
};

export default submitForm;