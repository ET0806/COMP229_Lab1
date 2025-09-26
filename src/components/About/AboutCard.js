import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello, I am <span className="purple">Huu Thinh Nguyen </span>
            from <span className="purple"> Vietnam.</span>
            <br />
            I am currently student at Centennial College as a game programmer.
            <br />
            Apart from coding, some other activities that I love to do!
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Watching Videos
            </li>
            <li className="about-activity">
              <ImPointRight /> Travelling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "All that glitters is not gold!"{" "}
          </p>
          <footer className="blockquote-footer">Shakespeare</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
