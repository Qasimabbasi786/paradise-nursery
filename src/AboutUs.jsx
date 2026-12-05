import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <section className="about-us-container" aria-labelledby="about-us-heading">
      <h2 id="about-us-heading" className="about-us-heading">
        About Paradise Nursery
      </h2>
      <p className="about-us-description">
        Welcome to Paradise Nursery, where green meets serenity!
      </p>
      <p className="about-us-content">
        At Paradise Nursery, we are passionate about bringing nature closer to
        your everyday spaces. Our mission is to cultivate and deliver healthy,
        vibrant houseplants—from air-purifying classics and calming aromatic
        herbs to effortless low-maintenance succulents—that elevate both your
        home&apos;s atmosphere and your daily well-being.
      </p>
      <p className="about-us-content">
        Every plant in our greenhouse is nurtured with sustainable potting
        practices and inspected by experienced horticulturists before reaching
        your doorstep. Whether you are a seasoned collector or picking out your
        very first leafy companion, we are here to help your indoor oasis
        thrive.
      </p>
    </section>
  );
}

export default AboutUs;
