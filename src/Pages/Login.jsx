import React from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

function Login() {
  let {register,handleSubmit,reset} = useForm();

  let naviagte = useNavigate()

  function onlogin(data)
  {
    alert("Login Successful...!!")
    if(data.username === "admin" && data.password == 1234)
    {
      naviagte("/AdminDashBoard");
    }
  }
  return (
    <div className='formdiv'>

    <br/>
      <h4 className='heading'><i><u>Login Form</u></i> </h4>
      <br/>
      <form onSubmit={handleSubmit(onlogin)}>
       UserName :  <input type='text' {...register("username")}/><br/><br/>
       Password : <input type='password' {...register("password")}/><br/>
      <button className='bt'>LOGIN</button>
      </form>
    </div>
  )
}

export default Login;