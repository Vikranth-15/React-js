
import logo from "../Images/logo.webp"

const Navbar = () => {
  return (
    <div className="navbar">

    <img src={logo} alt=""/>

    <ul>
        <li>Menu</li>
         <li>Location</li>
          <li>About</li>
           <li>Contact</li>
    </ul>

    <button className="btn">Login</button>
    </div>
  )
}

export default Navbar