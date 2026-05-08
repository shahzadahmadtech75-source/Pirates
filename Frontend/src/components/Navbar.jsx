
import { Link } from 'react-router-dom'
function Navbar() {
  return (

    <nav className="navbar">
    <div className="nav-logo">MyAPP</div>
    <ul className="nav-links">
        <li><Link to="/create-post">Create Post</Link></li>
        <li><Link to="/feed">Show Feed</Link></li>
        
    </ul>
</nav>
  )
}

export default Navbar