import React, { useState } from "react";
export default function Register({ onSubmit }) {
  const [form,setForm]=useState({username:"",first_name:"",last_name:"",email:"",password:""});
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  return <form className="auth-form" onSubmit={e=>{e.preventDefault();onSubmit?.(form);}}>
    <h2>Create your account</h2>
    <label>Username<input name="username" value={form.username} onChange={update} required /></label>
    <label>First name<input name="first_name" value={form.first_name} onChange={update} required /></label>
    <label>Last name<input name="last_name" value={form.last_name} onChange={update} required /></label>
    <label>Email<input type="email" name="email" value={form.email} onChange={update} required /></label>
    <label>Password<input type="password" name="password" value={form.password} onChange={update} minLength="8" required /></label>
    <button type="submit">Register</button>
  </form>;
}
