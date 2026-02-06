export default function Footer(pro){
    return(
        <footer>
        {/* <p>@copyright {pro.year[1]} by {pro.name}</p> */}
        <p>@copyright {pro.year[1]} by {pro.company.location}</p>
        </footer>
    )
}