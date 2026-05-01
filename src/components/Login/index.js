import { useState,useEffect } from 'react'
import {useNavigate,Redirect} from "react-router-dom"
import Cookies from "js-cookie"
import './index.css'

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [error, setError] = useState("");
  
  const navigate=useNavigate()

  const onChangeUsername = (event) => {
    setUsername(event.target.value);
  };

  const onChangePassword = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitSuccess=(jwtToken)=>{
    Cookies.set("jwt_token",jwtToken,{expires:30})
    navigate("/")
  }

  const onSubmitFailure=(errMsg)=>{
    setShowSubmitError(true);
    setError(errMsg)
  }

  const onSubmitForm = async (event) => {
    event.preventDefault();
     
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      onSubmitSuccess(data.jwt_token)
    } else {
      onSubmitFailure(data.error_msg)
    }
  };

  useEffect(()=>{
    const jwtToken=Cookies.get("jwt_token")
    if(jwtToken !==undefined){
        navigate("/")
    }
  })
   
  return (
    <div className="login-form-container">
      <form className="form-container" onSubmit={onSubmitForm}>
        <div className="input-container">
          <label className="input-label" htmlFor="username">
            USERNAME
          </label>
          <input
            type="text"
            id="username"
            className="username-input-field"
            value={username}
            onChange={onChangeUsername}
            placeholder="Username"
          />
        </div>

        <div className="input-container">
          <label className="input-label" htmlFor="password">
            PASSWORD
          </label>
          <input
            type="password"
            id="password"
            className="password-input-field"
            value={password}
            onChange={onChangePassword}
            placeholder="Password"
          />
        </div>

        <button type="submit" className="login-button">
          Login
        </button>

        {showSubmitError && (
          <p className="error-message">*{error}</p>
        )}
      </form>
    </div>
  );
};

export default LoginForm;