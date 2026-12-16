import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form';

function AddCourse() {

    let {register,handleSubmit,reset} = useForm()

    async function onSubmit(data)
    {
      
        await axios.post('http://localhost:3000/courses' , data)
          alert("Submit Successful...!!!")
        reset();

    }
  return (
    <div className='formdiv'>
       <h4 className='heading'><i><u>Add Courses</u></i> </h4> <br/>
        <form onSubmit={handleSubmit(onSubmit)}>
            Name : <input type='text' {...register("name")}/><br/><br/>
            Fees : <input type='number'{...register("fees")}/><br/><br/>
            Duration : <input type='text' {...register("duration")}/><br/>
            <button className='bt'>SUBMIT</button>
        </form>
    </div>
  )
}

export default AddCourse;