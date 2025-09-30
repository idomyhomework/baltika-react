import '../styles/header.css'
import { FaWhatsapp, FaTelegram } from "react-icons/fa";
import Logo from '../assets/baltika-logo.jpg';
import CategorySlider from './CategorySlider';


function Header() {

  const buttonStyles = {
    display: "flex",          
    alignItems: "center",      
    justifyContent: "center", 
    width: "43px",            
    height: "33px",
    borderRadius: "11.25px",      
    backgroundColor: "#FFA900B2", 
    border: "none",
    cursor: "pointer"
  };

  return (
    <>
     <div className="header">
        <div className="header-container">
            <div className="header-hamburger"></div>
            <div className="header-logo">
              <img src={Logo} alt="" width={140}/>
              <p>online</p>
            </div>
            <div className="header-socials">
              <a className="header-telegram" style={buttonStyles}>
                <FaTelegram size={25} color="#fff" />
              </a>
              <a className="header-whatsapp" style={buttonStyles}>
                <FaWhatsapp size={25} color="#fff" />
              </a>
            </div>
        </div>
     </div>
     <CategorySlider></CategorySlider>
    </>
  )
}

export default Header
