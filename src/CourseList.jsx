import Course from './Course';
import artificial from './assets/A.jpeg'
import machine from './assets/B.jpeg'
import quantam from './assets/C.jpeg'

function CourseList(){
    // dynamic content load 
    const course=[
        {
            name :"Friendly Tech",
            price:"$200",
            course:"Artificial intelligence & Data science",
            image:artificial,
            show:true
        },
        {
            name:"Mass Technology",
            price:"$200",
            course:"Machine Learning & Deep learning",
            image:machine,
            show:true
        },
        {
            name:"Solutezch ",
            price:"$200",
            course:"Quntam Computing ",
            image :quantam,
            show:true
        }
    ]
    // to map that dynamic content
    //inside that i create arrow function 
    const courseslist=course.map((course)=><Course name={course.name} 
    price={course.price} 
    course={course.course} 
    image={course.image} 
    show={course.show}/>)
    return (
        <>
        {courseslist}</>
    );

}
export default CourseList