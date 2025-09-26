import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function EducationServiceCard() {
  return (
    <Card className="eduser-card-view">
      <Card.Body>
        <blockquote className="eduser mb-0">
          <p style={{ textAlign: "justify" }}>
            This is my <span className="purple">Education</span> and <span className="purple">Service Page</span>
            <br /><br />
            I have High School Diploma and IELTS certificate. Currently I'm studying for college Diploma at Centennial college.
            <br /><br />
            Here are the list of my Service.
            <br/> 
            <ImPointRight/> Game Programming. <br/> 
            <ImPointRight/> Mobile app Development. <br/> 
            <ImPointRight/> Web Programming
          </p>
          
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default EducationServiceCard;
