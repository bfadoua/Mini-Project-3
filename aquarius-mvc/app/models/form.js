import mongoose from 'mongoose';

const formSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  comments: { type: String, trim: true },
  group1: { type: String, trim: true },
});

const Form = mongoose.models.Form || mongoose.model('Form', formSchema);

export default Form;