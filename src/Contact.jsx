import './Contact.css'
import { FaInstagram } from 'react-icons/fa';
import { FaFacebookF } from 'react-icons/fa';
import { FaTwitter } from 'react-icons/fa';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaPinterest } from 'react-icons/fa';

export default function Contact() {
    return (
        <>
            <div className="contact-us">
                <h1>Contact Us</h1>

                <form className="contact-form">
                    <h2>Contact Form</h2>

                    <div className="form-row">
                        <input type="text" placeholder="First Name" />
                        <input type="text" placeholder="Last Name" />
                    </div>

                    <input type="email" placeholder="Email" />
                    <input type="text" placeholder="Subject" />
                    <textarea placeholder="Leave your message here..."></textarea>

                    <button type="submit" className="btn">Send Message</button>
                </form>
            </div>
            <div className="end">
                <div className="icons">
                    <FaFacebookF />
                    <FaTwitter />
                    <FaInstagram />
                    <FaLinkedinIn />
                    <FaPinterest />
                </div>
                <p className="footer-text">
                    Copyright ©2025 All rights reserved | This template is made with ❤️ by <a href="#">Unzila Ahsan</a>
                </p>

            </div>
        </>
    )
}

