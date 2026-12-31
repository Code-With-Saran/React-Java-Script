import Course from './Course';
/* import artificial from './assets/A.jpeg'
import machine from './assets/B.jpeg'
import quantam from './assets/C.jpeg' */
import { useState,useEffect } from 'react';

function CourseList(){
    
    /* if(!course){
        return <></>
    } */
    // dynamic content load 
    const [course,setcourse]=useState()

    const[error,seterror]=useState()

    //Effect Hook in react\
    useEffect(()=>{
        setTimeout(()=>{
        
        //i use effect hook to fetch the data from API
        fetch('http://localhost:3000/courses')
        .then(Response=>{
            if(!Response.ok){
                throw Error("Couldn't load"); 
            }
            console.log(Response);
            return Response.json()
        }).then(data=>setcourse(data))
        .catch((error)=>{console.log(error.message);
            seterror(error.message)})
         },1000 )
    },[])
    // here i handle errors
    
    

    function handledelete(id){
        const newcourse=course.filter((course)=>course.id!=id);
        setcourse(newcourse)
    }

    //course.sort((x,y)=>y.price-x.price) in this line demonstrate the sort
    //const vfm=course.filter((course)=>course.price>=200)// filter function in react 
    // to map that dynamic content
    //inside that i create arrow function 

    if(!course){
        return (
        <>
        {!error && <p>loading...</p>}
        {error && <p>{error}</p>}
        </>
        )}

    const courseslist=course.map((course)=><Course key={course.id}
    name={course.name} 
    price={course.price} 
    course={course.course} 
    image={course.image} 
    show={course.show}
    delete={handledelete}
    id={course.id}/>)
    return (
        <>
        {courseslist}</>
    );

}
export default CourseList

// to create the local api end point
/* npx json-server --watch data/dummydata.json --port 3000 --static ./data */