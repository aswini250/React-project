 export const Login=()=>{
    return(
        <div>
            
            <h1>I.Login  Form</h1>
      <form>
        <label>Name:</label>
        <input type="text" name="name" /><br /><br />

        <label>Age:</label>
        <input type="number" name="age" /><br /><br />

        <label>Gender:</label>
        <select name="gender">
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select><br /><br />

        <label>Email:</label>
        <input type="email" name="email" /><br /><br />

        <label>Phone Number:</label>
        <input type="tel" name="phone" /><br /><br />

        <button type="submit">Submit</button>
      </form>
    

        </div>
    )
 }