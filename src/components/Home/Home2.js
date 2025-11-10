import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar2.png";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub,
  AiOutlineMail,
  AiFillInstagram,
  AiOutlinePhone,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I thrive at the intersection of data, design, and human experiences. As a Business
              Associate at Truvisory, I collaborate with a three-member team to guide HNI clients
              through Rs 50L-1Cr mandates, nurture five marquee relationships, and drive up to Rs 40L
              in monthly business.
              <br />
              <br />
              I am currently pursuing the PGDM Big Data Analytics program at Goa Institute of
              Management (Corporate Recruitment Program 2023-24) after graduating with a B.E. in
              Computer Science (89.7%) from Chennai Institute of Technology.
              <br />
              <br />
              Twenty-one months of internships with The Green Pillars, The MUN Company, and FuzeMee
              sharpened my communication, public relations, and community partnership skills while
              keeping impact at the center of every brief.
              <br />
              <br />
              Fluent in English, Hindi, and Tamil, I enjoy designing data stories, teaching young
              coders, and hosting events that celebrate collaboration and innovation.
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" style={{ borderRadius: "60%" }} />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Hash-Debug"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:hrithika.r25b@gim.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiOutlineMail />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/hrithika-r-189519292/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="tel:+919344734415"
                  className="icon-colour home-social-icons"
                  rel="noreferrer"
                >
                  <AiOutlinePhone />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://instagram.com/_ms.roy_"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;

