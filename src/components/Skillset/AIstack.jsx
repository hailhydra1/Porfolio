import React from "react";

const skills = [
  "RAG",
  "Agents",
  "MCP",
  "Tool calling",
  "LangGraph",
  "Langfuse",
  "Evals",
  "Guardrails",
  "Prompt engineering",
  "Promptflow",
];

const AIstack = () => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "12px",
        paddingBottom: "50px",
      }}
    >
      {skills.map((skill) => (
        <span
          key={skill}
          style={{
            color: "white",
            fontSize: "1.2em",
            padding: "8px 18px",
            border: "1.7px solid rgb(89, 0, 190)",
            borderRadius: "5px",
            boxShadow: "4px 5px 4px 3px rgba(117, 0, 250, 0.37)",
          }}
        >
          {skill}
        </span>
      ))}
    </div>
  );
};

export default AIstack;
