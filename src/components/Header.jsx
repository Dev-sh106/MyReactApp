 import './Header.css'
 export default function Header(props){
    return(
        <>
         <h1>{props.title}</h1>
        <div>
            <a href="#">Home</a>
             <a href="#">About Us</a>
            <a href="#">Contact Us</a>
            
        </div>

        </>
    )
 }