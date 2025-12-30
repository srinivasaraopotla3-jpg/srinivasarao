import React from "react";
import "./Footer.css";
import kfcLogo from "../assets/kfc-logo.png"; // add logo image

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo */}
        <div className="footer-logo">
          <img src={kfcLogo} alt="KFC Logo" />
        </div>

        {/* Legal */}
        <div className="footer-column">
          <h4>Legal</h4>
          <p>Terms and Conditions</p>
          <p>Privacy Center</p>
          <p>Disclaimer</p>
          <p>Caution Notice</p>
        </div>

        {/* KFC India */}
        <div className="footer-column">
          <h4>KFC India</h4>
          <p>About KFC</p>
          <p>KFC Care</p>
          <p>Careers</p>
          <p>Our Golden Past</p>
