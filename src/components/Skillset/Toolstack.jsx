import React from "react";
import { Col, Row } from "react-bootstrap";
import { DiGit } from "react-icons/di";
import { SiAmazonaws, SiDocker, SiTerraform, SiDatabricks } from "react-icons/si";

const tools = [
  { Icon: SiAmazonaws, label: "AWS" },
  { Icon: SiDocker, label: "Docker" },
  { Icon: SiTerraform, label: "Terraform" },
  { Icon: SiDatabricks, label: "Databricks" },
  { Icon: DiGit, label: "Git" },
];

const Toolstack = () => {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      {tools.map(({ Icon, label }) => (
        <Col xs={4} md={2} className="tech-icons" key={label}>
          <Icon />
          <h6>{label}</h6>
        </Col>
      ))}
    </Row>
  );
};

export default Toolstack;
