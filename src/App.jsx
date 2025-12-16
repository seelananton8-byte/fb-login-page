import { Route,Routes, useNavigate } from "react-router-dom";
import { useState } from "react";
import Home from "./Hello";

function App() {
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const navigate = useNavigate()

  const validPassword = (password) => {
    const passwordRegex = /^(?=.[A-Z])(?=.\d).{8,}$/;
    if (passwordRegex.test(password)) {
      return true
    } else {
      alert("Password should contains min 8 length one Caps One number");
    }
  };

  const validEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email))
    return email;
  };

  const handleSubmit = (e) => {
    e.preventDefault()
     if (validPassword && validEmail) {
      alert("Login Successful");
      const username = email.split("@")[0]
      localStorage.setItem("username", username)
      navigate("/home")
   }
}
return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="facebook-page">
            <div className="container">
              <div className="textbox">
                <h1 className="fb-logo">facebook</h1>
                <p>
                  Facebook helps you connect and share with the people in your
                  life.
                </p>
              </div>

              <div className="login">
                <form onSubmit={handleSubmit}>
                  <input
                    type="email"
                    value={email}
                    placeholder="Email address or Phone number"
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <input
                    type="password"
                    value={password}
                    placeholder="Password"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button type="submit" className="login">
                    Log In
                  </button>
                  <a href="#">Forgotten Password ?</a>
                   <hr/> 
                   <button className="create-account">Create New Account</button> 
                  <p><span>Create a Page</span> for a celebrity, brand or business.</p>
                </form>
              </div>
            </div>
          </div>
        }
      />
     <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App
