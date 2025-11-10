import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello everyone! I am <span className="purple">Hrithika R</span> from{" "}
            <span className="purple">Chennai, India.</span>
            <br />I am part of the PGDM Big Data Analytics cohort at Goa Institute of Management and the
            Corporate Recruitment Program 2023-24, after graduating with a B.E. in Computer Science (89.7%)
            from Chennai Institute of Technology.
            <br />
            <br />
            My work blends financial advisory, marketing strategy, content, and HR support. Whether I am
            enabling Rs 50L-1Cr mandates for Truvisory or designing campaigns for NGOs and MUN communities, I
            anchor every brief on empathy and data.
            <br />
            <br />
            Beyond the analytics and content desks, I enjoy:
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> <span className="purple">Mentoring</span> budding coders through Young Mind Coders sessions.
            </li>
            <li className="about-activity">
              <ImPointRight /> <span className="purple">Hosting</span> AI, data science, and career conversations for 100+ audiences.
            </li>
            <li className="about-activity">
              <ImPointRight /> <span className="purple">Curating experiences</span> at cultural festivals and during my travels.
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Work to express, not to impress; let your actions speak volumes and your passion shine!"
          </p>
          <footer className="blockquote-footer">Hrithika R</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;

