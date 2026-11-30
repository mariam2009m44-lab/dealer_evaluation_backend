import React, { useState } from "react";
export default function Login({ onSubmit }) {
  const [credentials,setCredentials]=useState({username:"",password:""});
  const update=e=>setCredentials({...credentials,[e.target.name]:e.target.value});
  return <form className="auth-form" onSubmit={e=>{e.preventDefault();onSubmit?.(credentials);}}>
    <h2>Welcome back</h2>
    <label>Username<input name="username" autoComplete="username" value={credentials.username} onChange={update} required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" value={credentials.password} onChange={update} required /></label>
    <button type="submit">Sign in</button>
  </form>;
}
