import React,{useState} from "react";
export default function Login({onLogin}) {
 const [fields,setFields]=useState({username:"",password:""});
 const change=e=>setFields({...fields,[e.target.name]:e.target.value});
 return <form onSubmit={e=>{e.preventDefault();onLogin?.(fields);}}>
  <h2>Sign in</h2><label>Username<input name="username" value={fields.username} onChange={change} required /></label>
  <label>Password<input name="password" type="password" value={fields.password} onChange={change} required /></label><button type="submit">Login</button>
 </form>;
}
