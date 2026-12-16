import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';

function Update(props) {

  let {register,handleSubmit,reset,formState:{errors},setValue} = useForm()

  let [student, setStudent] = useState([])

  let navigate = useNavigate();

  let param  = useParams()
  // console.log(id);
  

  function getSingleData()
  {
    axios.get('http://localhost:3000/students/'+param.id)
    .then((res)=>{
        console.log(res.data);
        for(let props in res.data)
        {
          console.log(props +"=" +res.data[props]);
          setValue(props,res.data[props])

          
        }
        
        
    }

    ).catch((errors)=>console.error(errors) )
   
    
    
  }
 async function onUpdate(data)
  {
    if(confirm("Do you want to update....!!"))
    {
        await axios.put('http://localhost:3000/students/' + data.id, data)
        navigate("/students")

    }
  }

  useEffect(() =>{
    getSingleData();
  },[])
  return (
    <div className='formdiv'>
      <h4 className='heading'><i><u>Update Form</u></i> </h4> 
      <hr/>
      <form onSubmit={handleSubmit(onUpdate)}>
        Name : <input type='text' {...register("name")} /> <br/><br/>
        
        Email : <input type='email' {...register("email")}/><br/><br/>
        Age : <input type='number'{...register("age")}/><br/><br/>
        Contact : <input type='number'{...register("contact")}/><br/><br/>
        Password : <input type='password'{...register("password")}/><br/><br/>
        
        Image : <input type='text' {...register("image")}/><br/><br/>
       
        Pincode : <input type='number' {...register("address.pincode")}/><br/><br/>
        Area : <input type='text' {...register("address.area")}/><br/><br/>
        City :
        <select {...register("address.city")}>
          <option>-----Select City-----</option>
          <option>Pune</option>
          <option>Amravati</option>
          <option>Akola</option>
          <option>Mumbai</option>
          <option>Vashim</option>
          <option>Nashik</option>
        </select><br/><br/>
        Gender : <input type='radio' {...register("gender")} value={"Female"}/>Female 
                  <input type='radio' {...register("gender")} value={"Male"}/>Male <br/><br/>
        Courses : <input type='checkbox' {...register("course")} value={"Java"}/>Java
                  <input type='checkbox' {...register("course")} value={"Python"}/>Python 
                  <input type='checkbox'{...register("course")} value={"SpringBoot"}/>SpringBoot 
                  <input type='checkbox' {...register("course")} value={"React"}/>React <br/><br/>
        <button className='bt'>UPDATE</button>
      </form>
    </div>
  )
}

export default Update;