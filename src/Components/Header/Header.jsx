import { useState, useEffect } from "react";
import { HiChevronDown, HiChevronRight } from "react-icons/hi2";
import "./header.scss";

import logo from "../../assets/logo.jpg";
import Logout from "../Auth/Logout";

function Header() {
  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={scroll ? "scroll" : ""}>
      <div className="header-content">
        <div className="left">
          <button>Menu</button>
          <button>Search</button>
        </div>

        <div className="logo">
          <img src={logo} alt="logo" />
        </div>

        <div className="right">
          <Logout />
          <button>Cart</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
