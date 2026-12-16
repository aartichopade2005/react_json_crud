import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Courses() {
  let [course, setCourse]= useState([])

    async function getCourseData()
    {
        let res = await axios.get('http://localhost:3000/courses')
        console.log(res.data);
        setCourse(res.data)
        
    }

 useEffect(()=>{
  getCourseData();
 },[])
    
  return (
    <div>
        <h3>Course Details</h3>
        <table border={2} className='table table-hover'>
            <thead>
                <tr>
                    
                    <th>CNAME</th>
                    <th>FEES</th>
                    <th>DURATION</th>
                    
                </tr>
            </thead>
            <tbody>
                {
                      course.map((cs,i) =>
                    <tr key={i}>
                        
                        <td>{cs.name}</td>
                        <td>{cs.fees}</td>
                        <td>{cs.duration}</td>
                       
                    </tr>
                    )
                }
            </tbody>
        </table>
       

    </div>
  )
}

export default Courses;