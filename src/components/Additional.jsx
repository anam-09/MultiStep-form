function Additional({ formData, handleChange, nextStep, prevStep }) {
  return (
    <div className="form-container">
      <h2>Additional Details</h2>

      <input type="text" name="address" placeholder="Address"  value={formData.address} onChange={handleChange}/>

      <select name="role" value={formData.role} onChange={handleChange}>
        <option value="">Select Role</option>
        <option value="Student">Student</option>
        <option value="Intern">Intern</option>
        <option value="Employe">Employe</option>
      </select>

      <div className="button-container">
      <button className="back" onClick={prevStep}>Back</button>
      <button className="next" onClick={nextStep}>Next</button>
 </div>
</div>

  );
}
export default Additional;
