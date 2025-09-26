import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import guardian from "../../Assets/Projects/TheGuardian.png";
import lighthouse from "../../Assets/Projects/LightHouseDefense.png";
import reactvite from "../../Assets/Projects/ReactAndVite.png";
function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={guardian}
              title="The Guardian Game"
              description="The game about a guardian fighting light creature to bring peace for the planet. My role is level designer. Outcome is 
              I get to know how complex level disgning is"
              ghLink="https://github.com/SantiCarreno9/TheGuardian"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={lighthouse}
              title="Light House Defense"
              description="The 2.5D game type about tower defense against sea creatures. This is a on-progress project and my
              role is game manager. Outcome is I get to know how to work as a group and improve as one with my groupmates."
              ghLink="https://github.com/Fable-and-Clues/Lighthouse-Defense"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={reactvite}
              
              title="React working in Vite"
              description="This is my COMP308 final project learning on how to get react working on Vite.
              My role is the backend developer. Outcome is I get to know how to manage React on Vite."
              ghLink="https://github.com/reypenajr/COMP308FinalProject"      
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
