import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import loan from "../../Assets/Projects/loan.jpg";
import sales from "../../Assets/Projects/sales.jpg";
import emotions from "../../Assets/Projects/emotions.jpeg";
import fuzemee from "../../Assets/Projects/fuzemee.jpg";
import tmc from "../../Assets/Projects/tmc.jpg";
import lernx from "../../Assets/Projects/lernx.jpg";
import aivirex from "../../Assets/Projects/aivirex.jpg";
import tedx from "../../Assets/Projects/tedx.jpg";
import hackerz from "../../Assets/Projects/hackerz.jpg";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          Professional <strong className="purple">Experience</strong>
        </h1>
        <p style={{ color: "white" }}>
          Highlights from my Corporate Recruitment Program 2023-24 journey and full-time mandate.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={loan}
              isBlog={true}
              title="Business Associate, Truvisory (Jun '24 - May '25)"
              description="Partnered within a three-member advisory pod to guide HNI clients through Rs 50L-1Cr loan mandates, owned five marquee relationships, and generated up to Rs 40L in monthly business by positioning the right financial products."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
        </Row>

        <h1 className="project-heading">
          Immersive <strong className="purple">Internships</strong>
        </h1>
        <p style={{ color: "white" }}>
          Multi-month engagements that sharpened my communication, PR, marketing, and community partnership skills.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={aivirex}
              isBlog={true}
              title="Communications Manager, The Green Pillars"
              description="Managed content calendars, media outreach, and partner relations for the NGO, while co-creating strategies with community leaders to strengthen engagement metrics between Nov '23 and Jul '25."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={tmc}
              isBlog={true}
              title="Public Relations Head, The MUN Company"
              description="Led PR for three large-format MUNs (200-500 delegates), resolved crises around delays and logistics, secured Rs 1.5L worth of sponsorships, and mentored a six-member marketing and content crew."
              ghLink="https://themuncompany.com/about/#team"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={fuzemee}
              isBlog={true}
              title="Marketing Intern, FuzeMee"
              description="Designed visual-first social campaigns, ensured consistent messaging across platforms, and onboarded 20+ new customers through targeted outreach during Apr '23 - May '23."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
        </Row>

        <h1 className="project-heading">
          Academic <strong className="purple">Projects & Learning</strong>
        </h1>
        <p style={{ color: "white" }}>
          Technology-led explorations that combine analytics, automation, and continuous learning.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotions}
              isBlog={true}
              title="WebWeka"
              description="A data analytics platform that lets users upload datasets, run exploratory analysis, and build regression or classification models with intuitive evaluation dashboards for small businesses."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={sales}
              isBlog={true}
              title="Sales Forecasting Tool"
              description="Predictive models that mine historical sales to uncover trends, seasonality, and demand shifts so stakeholders can plan inventory, marketing pushes, and revenue conversations with confidence."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={lernx}
              isBlog={true}
              title="Certifications & Data Sprints"
              description="Data Visualization (TATA), Markets Sales & Trading (JP Morgan Chase), and Cyber Security Essentials (CISCO) - all completed in 2024 through hands-on assignments and simulations."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
        </Row>

        <h1 className="project-heading">
          Leadership & <strong className="purple">Community</strong>
        </h1>
        <p style={{ color: "white" }}>
          Roles that helped me champion storytelling, mentoring, and large-format event experiences.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={tedx}
              isBlog={true}
              title="Positions of Responsibility"
              description="Judge at Shasun Jain JAM 2024, Secretary of Hackerz 2023, and VP & PR Head for TEDxChennaiInstituteOfTechnology Countdown 2022 - steering communications for 100-500+ member audiences."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={hackerz}
              isBlog={true}
              title="Extra-curricular Highlights"
              description="Mentored Young Mind Coders, hosted the CDSAAI IEEE Conference, Career Campus seminar, and Takshashila cultural festival for 2000+ attendees while nurturing inclusive spaces."
              ghLink="https://www.linkedin.com/in/hrithika-r-189519292/"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
