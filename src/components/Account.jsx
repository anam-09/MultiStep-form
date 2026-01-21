function Account({formData, handleChange, nextStep, prevStep}) {
    return(
        <div className="form-container">
            <h2>Account Details</h2>
            <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleChange} />
            <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} />
<div className="radio-group">
            <label className="radio-item">
                <input type="radio" name="preference" value="Developer" onChange={handleChange} />
                Developer
            </label>

            <label className="radio-item">
                <input type="radio" name="preference" value="Designer" onChange={handleChange} />
                Designer
            </label>
          <div className="button-container">
            <button className="back" onClick={prevStep}>Back</button>
            <button className="next" onClick={nextStep}>Next</button>
        </div>
        </div>
        </div>
    );

}
export default Account;
