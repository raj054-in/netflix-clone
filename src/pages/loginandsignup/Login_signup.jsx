import React, { use, useState } from 'react'
import './login_signup.css'
import logo from '../../assets/logo.png'
import  {auth,db,signup,login,logout} from '../../firebase'



const login_signup = () => {
  const [loginstate,setLoginstate]=useState(false)
  const [name,setName]=useState()
  const[password,setPassword]=useState()
  const [email,setEmail]=useState()


  




  return (
    <>

    <div className="login">
      <img src={logo} alt="Netflix Logo" />
      <div>
        {loginstate === false ? <h2>Sign Up</h2> : <h2>Sign In</h2>}
        <form style={{width: '100%'}} onSubmit={e => e.preventDefault()}>
          <div className="flex flex-col gap-1.5">
            {loginstate === false ? (
              <input
                onChange={e => setName(e.target.value)}
                value={name || ''}
                type="text"
                placeholder="Your Name"
                autoComplete="name"
              />
            ) : null}
            <input
              onChange={e => setEmail(e.target.value)}
              value={email || ''}
              type="email"
              placeholder="Email"
              autoComplete="email"
            />
            <input
              onChange={e => setPassword(e.target.value)}
              value={password || ''}
              type="password"
              placeholder="Password"
              autoComplete={loginstate ? "current-password" : "new-password"}
            />
            {loginstate === false ? (
              <button
                type="submit"
                onClick={e => {
                  e.preventDefault();
                  signup(name, email, password);
                }}
              >
                Sign Up
              </button>
            ) : (
              <button
                type="submit"
                onClick={e => {
                  e.preventDefault();
                  login(email, password);
                }}
              >
                Sign In
              </button>
            )}
          </div>
        </form>
        <div style={{width: '100%', textAlign: 'center', marginTop: 8}}>
          {loginstate === false ? (
            <>
              <span className="opacity-60">Already have an account?</span>
              <span
                className="switch-link"
                onClick={() => setLoginstate(!loginstate)}
              >
                Sign In
              </span>
            </>
          ) : (
            <>
              <span className="opacity-60">New to Netflix?</span>
              <span
                className="switch-link"
                onClick={() => setLoginstate(!loginstate)}
              >
                Sign Up
              </span>
            </>
          )}
        </div>
      </div>
    </div>

    </>
  )
}

export default login_signup