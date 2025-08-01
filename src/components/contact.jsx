import "../styles/contact.css";
import { useState } from "react";
import { EyeOpenIcon, EyeClosedIcon } from "@radix-ui/react-icons";
function InputField({ label, type, value, onChange, error }) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  return (
    <div className="input-group">
      <label>{label}</label>
      <div className="input-wrapper">
        <input
          type={isPassword && !showPassword ? "password" : "text"}
          className="form-control"
          value={value}
          onChange={onChange}
        />
        {isPassword && (
          <span
            className="eye-inside"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <EyeClosedIcon /> : <EyeOpenIcon />}
          </span>
        )}
      </div>
      {error && <small className="error">{error} </small>}
    </div>
  );
}
export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassWord] = useState("");
  const [message, setMessage] = useState("");
  const [passwordError, setPassWordError] = useState("");

  // Define what makes a valid password
  const validatePassword = (pwd) => {
    // pwd is the password string the user entered

    // Define the regex pattern:
    // - (?=.*[0-9]) ensures at least one number
    // - (?=.*[!@#$%^&*]) ensures at least one special character
    // - .{8,} ensures the password is at least 8 characters long
    const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

    // Test the password against the pattern and return true or false
    return regex.test(pwd);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(!validatePassword(password)){
      setPassWordError("passwaord must be atleast 8 characters and include a number and a special character")
      return
    }
    setPassWordError("")
    alert("Hey! Message Sent");
    setName("");
    setEmail("");
    setPassWord("");
    setMessage("");
  };
  return (
    <section id='contact' className="contact-section">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <InputField
          label="Name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <InputField
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <InputField
          label="Password"
          type="password"
          value={password}
          onChange={(e) =>{
            setPassWord(e.target.value);
            if(passwordError){
              setPassWordError("")
            }
          }}
          error={passwordError}
        />
        <div className="input-group">
          <label>Message</label>
          <textarea
            className="form-control"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>
    </section>
  );
}
