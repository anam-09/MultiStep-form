function Review({formData, prevStep}) {
    
    return (
        <div className="form-container">
            <h2>Review Your Details</h2>

            {Object.entries(formData).map(([field, value])=> (
                <p key={field}>
                    <strong>{field}:</strong> {value}

                </p>
            ))}
        <div className="button-cont">
           
            <button className="next" onClick={() => alert("Form Submitted Succesfully")}>Confirm & Submit</button>
        </div>
        </div>
    );
}
export default Review;