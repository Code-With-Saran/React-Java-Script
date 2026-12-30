import { useState } from "react"

//import sunset from './assets/sunset.jpg'
const course1="Artificial Intelligence & Data Science"

function Course(proms){
    //let purchase=false
    //state and hook in react
    const [purchase, setpurchased]=useState(false);
    function click(discount,e){
        console.log(proms.name,"joined with dicount %",discount)
        console.log(e)
        setpurchased(true)
        //console.log(purchase)
    }
    if(proms.show){// in this line defaultly take as true and this show is render to app.jsx
        return(<>
    
            <div className="card">
                <img src={proms.image}/>
                <h3>{proms.name}</h3>
                <p>{proms.price}</p>
                <h5>{proms.course}</h5>
                <button onClick={(event)=>click(20,event)}>Join Now</button>
                <p>{ purchase ? "Already purchsed":"get it now"} </p>
                <button onClick={()=>proms.delete(proms.id)}>Delete</button>
            </div></>
            
        );
    }
    else{
        return(
            <div className="card">Course is not available</div>
        )
    }

    
    
}
export default Course 