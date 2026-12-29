//import sunset from './assets/sunset.jpg'
const course1="Artificial Intelligence & Data Science"

function Course(proms){
    if(proms.show){// in this line defaultly take as true and this show is render to app.jsx
        return(<>
    
            <div className="card">
                <img src={proms.image}/>
                <h3>{proms.name}</h3>
                <p>{proms.price}</p>
                <h5>{proms.course}</h5>
                <button>Join Now</button>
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