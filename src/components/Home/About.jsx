import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import LaptopImg from "../../assets/home-main.svg";
import Tilt from "react-parallax-tilt";
import {
  AiFillGithub
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";



const About = () => {
    return (
        <Container fluid className="home-about-section" id="about">
          <Container>
            <Row>
              <Col md={8} className="home-about-description">
                <h1 style={{ fontSize: "2.6em" }}>
                  LET ME <span className="yellow"> INTRODUCE </span> MYSELF
                </h1>
                <p className="home-about-body">
                 Hi, my name is <span className="yellow">Pranay Singh </span>
                 and I'm from <span className="yellow"> Mumbai, India.</span>
                <br />
                <br />
                I'm a <b className="yellow">Software Engineer</b> at
                <b className="yellow"> ION Group</b>, where I build production
                <b className="yellow"> LLM systems</b> and
                <b className="yellow"> AWS backends</b>. I hold a B.Tech in Computer
                Engineering (Honors in Cybersecurity) from K. J. Somaiya College of
                Engineering.
                <br />
                <br />
                I built an <b className="yellow">agentic RAG assistant</b> for
                Mergermarket with <b className="yellow">MCP tool use</b>, LangGraph and
                Langfuse, with an eval suite of 300+ test cases gating releases. I also
                designed <b className="yellow">LLM-based ticket triage</b> that routes
                5,000+ tickets a month across 10+ products, on an event-driven
                Jira&nbsp;&rarr;&nbsp;SQS&nbsp;&rarr;&nbsp;Lambda pipeline.
                <br />
                <br />
                I work mainly in
                <b className="yellow"> Python, Java </b> and <b className="yellow">C++</b>,
                with <i><b className="yellow">FastAPI, Spring Boot, Node.js, Kafka, Redis</b></i>
                &nbsp;and <i><b className="yellow">AWS</b></i> on the backend.
                <br />
                <br />
                Outside work, I build open-source tools around
                <b className="yellow"> agents and LLM infrastructure</b>, like CorpGraph
                and LLM Gateway.
                <br />
                
                </p>
              </Col>
              <Col md={4} className="myAvtar">
                <Tilt>
                  <img src={LaptopImg} className="img-fluid" alt="avatar" />
                </Tilt>
              </Col>
            </Row>
            <Row>
              <Col md={12} className="home-about-social">
                <h1>FIND ME ON</h1>
                <p>
                Please don't hesitate to reach out to me and <span className="yellow">connect.</span>
                </p>
                <ul className="home-about-social-links">
                  <li className="social-icons">
                    <a
                      href="https://github.com/hailhydra1"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour  home-social-icons"
                      aria-label="github"
                    >
                      <AiFillGithub />
                    </a>
                  </li>
                  {/* <li className="social-icons">
                    <a
                      href="https://twitter.com/19sajib"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour  home-social-icons"
                      aria-label="twitter"
                    >
                      <AiOutlineTwitter />
                    </a>
                  </li> */}
                  <li className="social-icons">
                    <a
                      href="https://www.linkedin.com/in/pranay-singh-8289b21bb/"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour  home-social-icons"
                      aria-label="linkedin"
                    >
                      <FaLinkedinIn />
                    </a>
                  </li>
                  <li className="social-icons">
                    <a
                      href="https://leetcode.com/pranaysingh303/"
                      target="_blank"
                      rel="noreferrer"
                      className="icon-colour home-social-icons"
                      aria-label="instagram"
                    >
                      <SiLeetcode />
                    </a>
                  </li>
                </ul>
              </Col>
            </Row>
          </Container>
        </Container>
      );
    
}

export default About