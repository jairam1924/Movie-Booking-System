import {Link} from 'react-router-dom';

function Navbar() {
    return (
        <nav className='navbar navbar-expand-lg navbar-dark bg-dark px-4'>
        <div className="container-fluid">
            <Link className="navbar-brand fw-bold text-warning">Moviehub</Link>
                <ul className='navbar-nav ms-auto'>
                    <li className='nav-item'><Link className='nav-link' to='/'>Home</Link></li>
                    <li className='nav-item'><Link className='nav-link' to='/movies'>Movies</Link></li>
                    <li className='nav-item'><Link className='nav-link' to='/theaters'>Theaters</Link></li>
                    <li className='nav-item'><Link className='nav-link' to='/bookings'>Bookings</Link></li>
                </ul>
            </div>

        </nav>
    );
}

export default Navbar;