import Link from 'next/link';

const NavBar = () => {
return(
<>
    <nav>
        <ul>
            <Link href="/">Home</Link>
            <Link href="/participate">Participate</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/profile">Profile</Link>
        </ul>
    </nav>
</>    
)
}

 export default NavBar;