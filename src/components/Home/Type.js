import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Business Associate @ Truvisory",
          "PGDM Big Data Analytics Candidate",
          "Marketing & PR Strategist",
          "Data Storyteller",
          "Community Builder",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 80,
      }}
    />
  );
}

export default Type;
