import React from "react";
import "./form.css";

function Form({
  personalInfo, setPersonalInfo,
  contactInfo, setContactInfo,
  description, setDescription,
  skills, setSkills,
  certificates, setCertificates,
  projects, setProjects,
  education, setEducation,
  workExperience, setWorkExperience
}) {

  const handlePersonalChange = (field, value) => setPersonalInfo({ ...personalInfo, [field]: value });
  const handleContactChange = (field, value) => setContactInfo({ ...contactInfo, [field]: value });

  const handleSkillChange = (i, val) => {
    const newSkills = [...skills]; newSkills[i] = val; setSkills(newSkills);
  };

  const handleCertificateChange = (i, val) => {
    const newCerts = [...certificates]; newCerts[i] = val; setCertificates(newCerts);
  };

  const handleProjectChange = (i, field, val) => {
    const newProjects = [...projects]; newProjects[i][field] = val; setProjects(newProjects);
  };

  const handleEducationChange = (cls, field, val) => {
    setEducation({ ...education, [cls]: { ...education[cls], [field]: val } });
  };

  const addSkill = e => { e.preventDefault(); setSkills([...skills, ""]); };
  const addCert = e => { e.preventDefault(); setCertificates([...certificates, ""]); };
  const addProject = e => { e.preventDefault(); setProjects([...projects, { title: "", description: "", link: "" }]); };

  return (
    <form className="form">
      <div className="box">
        <h3>Personal Info</h3>
        <input placeholder="Name" value={personalInfo.name} onChange={e => handlePersonalChange('name', e.target.value)} />
        <input placeholder="Tagline" value={personalInfo.tagline} onChange={e => handlePersonalChange('tagline', e.target.value)} />
        <input placeholder="Job Role" value={personalInfo.jobRole} onChange={e => handlePersonalChange('jobRole', e.target.value)} />
      </div>

      <div className="box">
        <h3>Contact Info</h3>
        <input placeholder="Email" value={contactInfo.email} onChange={e => handleContactChange('email', e.target.value)} />
        <input placeholder="LinkedIn" value={contactInfo.linkedin} onChange={e => handleContactChange('linkedin', e.target.value)} />
        <input placeholder="GitHub" value={contactInfo.github} onChange={e => handleContactChange('github', e.target.value)} />
      </div>

      <div className="box">
        <h3>About Me</h3>
        <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      </div>

      <div className="box">
        <h3>Skills</h3>
        {skills.map((skill, i) => <input key={i} value={skill} onChange={e => handleSkillChange(i, e.target.value)} />)}
        <button onClick={addSkill}>+ Add Skill</button>
      </div>

      <div className="box">
        <h3>Work Experience</h3>
        <textarea placeholder="Work Experience" value={workExperience} onChange={e => setWorkExperience(e.target.value)} />
      </div>

      <div className="box">
        <h3>Education</h3>
        <h4>Class X</h4>
        <input placeholder="School" value={education.classX.school} onChange={e => handleEducationChange('classX','school',e.target.value)} />
        <input placeholder="Year" value={education.classX.year} onChange={e => handleEducationChange('classX','year',e.target.value)} />
        <input placeholder="Percentage" value={education.classX.percentage} onChange={e => handleEducationChange('classX','percentage',e.target.value)} />

        <h4>Class XII</h4>
        <input placeholder="School" value={education.classXII.school} onChange={e => handleEducationChange('classXII','school',e.target.value)} />
        <input placeholder="Year" value={education.classXII.year} onChange={e => handleEducationChange('classXII','year',e.target.value)} />
        <input placeholder="Percentage" value={education.classXII.percentage} onChange={e => handleEducationChange('classXII','percentage',e.target.value)} />
      </div>

      <div className="box">
        <h3>Certifications</h3>
        {certificates.map((c,i) => <input key={i} value={c} onChange={e => handleCertificateChange(i, e.target.value)} />)}
        <button onClick={addCert}>+ Add Certificate</button>
      </div>

      <div className="box">
        <h3>Projects</h3>
        {projects.map((p,i) => (
          <div key={i}>
            <input placeholder="Title" value={p.title} onChange={e => handleProjectChange(i,'title',e.target.value)} />
            <textarea placeholder="Description" value={p.description} onChange={e => handleProjectChange(i,'description',e.target.value)} />
            <input placeholder="Link" value={p.link} onChange={e => handleProjectChange(i,'link',e.target.value)} />
          </div>
        ))}
        <button onClick={addProject}>+ Add Project</button>
      </div>
    </form>
  );
}

export default Form;
