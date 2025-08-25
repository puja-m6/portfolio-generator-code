import React, { useState } from "react";
import "./intro.css";
import Form from "./form";
import Portfolio from "./portfolio";

function Intro() {
  const [show, setShowFormAndPortfolio] = useState(false);

  // State for all form fields
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    tagline: "",
    jobRole: "",
  });

  const [contactInfo, setContactInfo] = useState({
    email: "",
    linkedin: "",
    github: "",
  });

  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState([""]);
  const [certificates, setCertificates] = useState([""]);
  const [projects, setProjects] = useState([{ title: "", description: "", link: "" }]);
  const [education, setEducation] = useState({
    classX: { school: "", year: "", percentage: "" },
    classXII: { school: "", year: "", percentage: "" },
  });
  const [workExperience, setWorkExperience] = useState("");

  function buttonHandler() {
    setTimeout(() => setShowFormAndPortfolio(true), 500);
  }

  // Function to download HTML and CSS
  function downloadPortfolio() {
    const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${personalInfo.name}'s Portfolio</title>
<link rel="stylesheet" href="portfolio.css">
</head>
<body>
${document.getElementById("portfolio").innerHTML}
</body>
</html>
    `;
    const blob = new Blob([htmlContent], { type: "text/html" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "portfolio.html";
    link.click();
  }

  return (
    <div className="main">
      {!show && (
        <>
          <div className="intro">
            <p className="introText">
              Hi and welcome! Think of this as your little workshop for creating a cool portfolio.
              Easy setup, fun to use, and you’ll have something great to share in no time!
            </p>
            <button className="btn" onClick={buttonHandler}>
              CREATE MY PORTFOLIO
            </button>
          </div>
          <video className="video" autoPlay loop muted playsInline>
  <source src={`${process.env.PUBLIC_URL}/videos/animation.mp4`} type="video/mp4" />
</video>


        </>
      )}

      {show && (
        <div className="work">
          <Form
            personalInfo={personalInfo} setPersonalInfo={setPersonalInfo}
            contactInfo={contactInfo} setContactInfo={setContactInfo}
            description={description} setDescription={setDescription}
            skills={skills} setSkills={setSkills}
            certificates={certificates} setCertificates={setCertificates}
            projects={projects} setProjects={setProjects}
            education={education} setEducation={setEducation}
            workExperience={workExperience} setWorkExperience={setWorkExperience}
          />
          <Portfolio
            personalInfo={personalInfo}
            contactInfo={contactInfo}
            description={description}
            skills={skills}
            certificates={certificates}
            projects={projects}
            education={education}
            workExperience={workExperience}
          />
          <div className="downloadContainer">
          <button className="btn" onClick={downloadPortfolio}>Download Portfolio</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Intro;
