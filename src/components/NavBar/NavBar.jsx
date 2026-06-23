//import React from "react";
import navImg from "../../assets/logo.png";
import dollarImg from "../../assets/Coin@1x.png";

const NavBar = ({ availableBalance }) => {
  return (
    <div className="navbar max-w-300 mx-auto">
      <div className="flex-1">
        <img className="w-15 h-15" src={navImg} alt="" />
      </div>
      <div className="flex items-center">
        <span className="mr-1">{availableBalance}</span>
        <span className="mr-1">Coin</span>
        <img src={dollarImg} alt="" />
      </div>
    </div>
  );
};

export default NavBar;
