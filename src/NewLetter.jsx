import { useState } from "react";
import "./Form.css"

function Newletter(){
    let [formData,setFormData] = useState({
        name:"",
        email:"",

    });
    const [error,setError] = useState("")
    
   let handlechange =(event)=>{
    setFormData({
        ...formData,
        [event.target.name]:event.target.value
    })
   }

   let handlesubmit =(event)=>{
    event.preventDefault();
    console.log(formData);
    if(!formData.name || !formData.email){
        setError("All field required")
        return
    }
    setFormData({
        name:"",
        email:"",
    })
   }
    
    
   return(
    <div>
        <h2>NewLetter</h2>
        <form onSubmit={handlesubmit} className="form">
            <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handlechange}/>
            <br/>
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handlechange}/>
            <br/>
            
            <button>Submit</button>
                <p>{error}</p> 

            
        </form>
    </div>
   )
}

export default Newletter