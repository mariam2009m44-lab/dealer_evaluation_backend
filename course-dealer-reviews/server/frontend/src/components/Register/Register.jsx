import React, {useState} from "react";
export default function Register({onRegister}) {
  const [fields,setFields]=useState({username:"",first_name:"",last_name:"",email:"",password:""});
  const change=e=>setFields({...fields,[e.target.name]:e.target.value});
  return <form onSubmit={e=>{e.preventDefault();onRegister?.(fields);}}>
    <h2>Create account</h2>
    <label>Username<input name="username" value={fields.username} onChange={change} required /></label>
    <label>First name<input name="first_name" value={fields.first_name} onChange={change} required /></label>
    <label>Last name<input name="last_name" value={fields.last_name} onChange={change} required /></label>
    <label>Email<input type="email" name="email" value={fields.email} onChange={change} required /></label>
    <label>Password<input type="password" name="password" value={fields.password} onChange={change} minLength="8" required /></label>
    <button type="submit">Register</button>
  </form>;
}
