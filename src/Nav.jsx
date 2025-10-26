import './Nav.css'

export default function Navbar() {
    return (
        <>
            <div className="navbar">
                <h5 className='title'>imagine</h5>
                <ul className="options">
                    <li>Home</li>
                    <li>Features</li>
                    <li className="main-dropdown">About Us
                        <ul className="dropdown">
                            <li>More free templates</li>
                            <li>Our Team</li>
                            <li className="more-links">More links
                                <ul className="second-dropdown">
                                    <li>Menu One</li>
                                    <li>Menu Two</li>
                                    <li>Menu Three</li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li>Testimonals</li>
                    <li>Blog</li>
                    <li>Contact</li>
                </ul>
            </div>
        </>
    )
}
