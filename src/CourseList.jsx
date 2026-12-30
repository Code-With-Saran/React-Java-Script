import Course from './Course';
import artificial from './assets/A.jpeg'
import machine from './assets/B.jpeg'
import quantam from './assets/C.jpeg'
import { useState,useEffect } from 'react';

function CourseList(){
    
    // dynamic content load 
    const [course,setcourse]=useState([
        
        {   id:1,
            name :"Friendly Tech",
            price:100,
            course:"Artificial intelligence & Data science",
            image:artificial,
            show:true
        },
        {   id:2,
            name:"Mass Technology",
            price:900,
            course:"Machine Learning & Deep learning",
            image:machine,
            show:true
        },
        {   id:3,
            name:"Solutezch ",
            price:200,
            course:"Quntam Computing ",
            image :quantam,
            show:true
        }
        
    ])

    //Effect Hook in react\
    useEffect(()=>{
        console.log("use effect hook")
    })
    function handledelete(id){
        const newcourse=course.filter((course)=>course.id!=id);
        setcourse(newcourse)
    }

    course.sort((x,y)=>y.price-x.price) // in this line demonstrate the sort
    //const vfm=course.filter((course)=>course.price>=200)// filter function in react 
    // to map that dynamic content
    //inside that i create arrow function 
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