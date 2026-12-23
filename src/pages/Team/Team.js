import React from "react";
import { motion } from "framer-motion";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import TeamCards from "./TeamCards";
import "./Team.css";
import { teamBoard } from "./TeamData/Board";
import { teamExec } from "./TeamData/Executives";
import { teamHeads } from "./TeamData/Heads";
import { teamLeads } from "./TeamData/Leads";
import { mentors } from "./TeamData/Mentor_Mentee_Board";
import { teamMentors } from "./TeamData/Mentors";
import { teamWorking } from "./TeamData/Working";

const sections = [
  { heading: "Salaah Heads", data: teamHeads },
  { heading: "Board of Governance", data: teamBoard },
  { heading: "Mentor Mentee Board", data: mentors },
  { heading: "Executives", data: teamExec },
  { heading: "Leads", data: teamLeads },
  { heading: "Mentors & Members", data: teamMentors, compact: true },
  { heading: "Working Committee", data: teamWorking, compact: true },
];

const Team = () => (
  <div>
    <Navbar />
    <motion.div
      initial={{ y: 310 }}
      animate={{ y: 0 }}
      transition={{ ease: [0.6, 0.01, -0.05, 0.9], duration: 1 }}
    >
      <div className="container">
        <div className="container-top">
          <h1
            className="Ultrabold comp"
            style={{ marginTop: "8rem", marginBottom: "7rem" }}
          >
            Behind the Scenes
          </h1>
        </div>

        {sections.map(({ heading, data, compact }) => (
          <div id="team-section" key={heading}>
            <h1 className="team_headline Regular">{heading}</h1>
            <div style={{ marginBottom: "7rem" }}>
              <div
                className={
                  compact
                    ? "teamCard_grid teamCard_grid--compact"
                    : "teamCard_grid"
                }
              >
                {data.map((member, index) => (
                  <TeamCards key={member.name || index} {...member} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </motion.div>
  </div>
);

export default Team;
