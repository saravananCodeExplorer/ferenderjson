import React from 'react'
import { useState,useEffect } from 'react'

const View = () => {
    const[std ,setStd] =useState([])

    const [show,setShow] = useState(true)

    const styles = {
        border:"2px solid red",
        minHeight:"500px",
        display:"flex",
        flexWrap:"wrap",
        justifyContent:"space-around",
        alignItems:"center",
        flexDirection:"row"
    }
  const list = {
    border: "2px solid green",
    height: "100px",
    width: "300px",         // FIXED
    padding: "10px",
    margin: "10px",
    listStyle: "none",
    display:"flex",
    flexWrap:"wrap",
    justifyContent:"space-around",
       alignItems:"center",
  };
    useEffect(()=>{

        const fetchJson = async() =>{
            try{
           const response = await  fetch('https://berenderjson.onrender.com/student')
              const jsondata =await response.json()
              setStd(jsondata) 
            }
         catch (err) {
            console.log(err)
               }

        }
fetchJson()
    },[])


console.log("jsondata is",std)
    
  return (
    <div>
        <button onClick={()=>setShow(!show)}>
            {show ? "hide" :"show"}
        </button>
   <ul style={styles}>
        {show && std.map((item,index)=>{
            return(
                <li key={index}  style={list}>
                    <strong>ID:</strong>{item.id} <br />
                    <strong>Name:</strong>{item.name}<br></br>
                    <strong>Age:</strong>{item.age}

                      
                </li>
            )
        })}
        </ul>

    </div>
  )
}

export default View