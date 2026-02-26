import {useState} from 'react';
import "./Forms.css";

export default function Form() {
    const [formData, setFormData] = useState ({
        name: "",
        email: "",
        feedback: "",
    });

    const handleChange = (event) => {
        console.log(event.target);
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

  return (
    <div>
    <form>
        <label> Name:</label>
        <input 
        type="text" 
        name="name" 
        placeholder="Enter Name" 
        value={formData.name}
        onChange={handleChange}/>

        <label> Email:</label>
        <input type="email" 
        name="email" 
        placeholder="Enter Your Email" 
        value={formData.email}
        onChange={handleChange}/>

        <label> Feedback:</label>
        <input 
        type="textarea"
        maxLength="200"
        name="feedback" 
        placeholder="Please enter your feedback" 
        className = "feedback"
        value={formData.feedback}
        onChange={handleChange}
        />

    </form>
    <h2>Preview:</h2>
    <p>Name: {formData.name}</p>
    <p>Email: {formData.email}</p>
    <p>Feedback: {formData.feedback}</p>
</div>
  )
}
