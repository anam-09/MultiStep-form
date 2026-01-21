import { useState } from "react";

function PersonalInfo({ formData, handleChange, nextStep }) {
    const [errors, setErrors] = useState({});
    const validateAndNext = () => {
    let newErrors = {};

    // Name: only characters
    if (!/^[A-Za-z\s]+$/.test(formData.name)) {
      newErrors.name = "Name should contain only letters";
    }
       // Email: must include @
    if (!formData.email.includes("@")) {
      newErrors.email = "Enter a valid email address";
    }

    // Phone: only numbers
    if (!/^[0-9]+$/.test(formData.phone)) {
      newErrors.phone = "Phone number should contain only numbers";
    }
    setErrors(newErrors);

    // Move to next step only if no errors
    if (Object.keys(newErrors).length === 0) {
      nextStep();
    }
  };
    return (
        <div className = "form-container">
            <h2>Personal Information</h2>

            <input type="text" name="name" placeholder="Fill Name" value={formData.name} onChange={handleChange} />
            {errors.name && <p className="error">{errors.name}</p>}

             <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
               {errors.email && <p className="error">{errors.email}</p>}

            <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
            {errors.phone && <p className="error">{errors.phone}</p>}
                 
          <div className="action">
            <button class="next" onClick={validateAndNext}>Next</button>
</div>
</div>

    );
}
export default PersonalInfo;

