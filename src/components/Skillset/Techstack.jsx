import React from "react";
import { Col, Row } from "react-bootstrap";
import { DiPython, DiJava, DiNodejs, DiMysql } from "react-icons/di";
import {
  SiCplusplus,
  SiFastapi,
  SiSpringboot,
  SiExpress,
  SiApachekafka,
  SiRedis,
  SiMongodb,
  SiAmazondynamodb,
} from "react-icons/si";

const skills = [
  { Icon: DiPython, label: "Python" },
  { Icon: DiJava, label: "Java" },
  { Icon: SiCplusplus, label: "C++" },
  { Icon: SiFastapi, label: "FastAPI" },
  { Icon: SiSpringboot, label: "Spring Boot" },
  { Icon: DiNodejs, label: "Nodejs" },
  { Icon: SiExpress, label: "Express" },
  { Icon: SiApachekafka, label: "Kafka" },
  { Icon: SiRedis, label: "Redis" },
  { Icon: DiMysql, label: "MySQL" },
  { Icon: SiMongodb, label: "MongoDB" },
  { Icon: SiAmazondynamodb, label: "DynamoDB" },
];

const Techstack = () => {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {skills.map(({ Icon, label }) => (
        <Col xs={4} md={2} className="tech-icons" key={label}>
          <Icon />
          <h6>{label}</h6>
        </Col>
      ))}
    </Row>
  );
};

export default Techstack;
