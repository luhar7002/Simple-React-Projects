import React from "react";

const userData = [
  {
    name: "Rahul",
    city: "Tuticorin",
    description: "Frontend Developer",
    skills: ["HTML", "CSS", "JavaScript", "React", "Communication"],
    online: false,
    profile: "image/img3.jpeg",
  },
  {
    name: "Nayanthara",
    city: "Palani",
    description: "Software Developer",
    skills: ["C", "Java", "JavaScript", "React", "Communication"],
    online: true,
    profile: "image/img4.jpeg",
  },
  {
    name: "Niranjan",
    city: "Kumbakonam",
    description: "Web Developer",
    skills: ["HTML", "CSS", "JavaScript", "React", "Communication"],
    online: true,
    profile: "image/img1.webp",
  },
];

function User(props) {
  return (
    <div className="card-container">
      <span className={props.online ? "pro online" : "pro offline"}>
        {props.online ? "ONLINE" : "OFFLINE"}
      </span>
      <img
        src={props.profile}
        alt="User Image"
        className="img"
        style={{ width: "100px" }}
      />
      <h3>{props.name}</h3>
      <h3>{props.city}</h3>
      <p>{props.description}</p>
      <div className="buttons">
        <button className="primary">Message</button>
        <button className="primary outline">Follow</button>
      </div>
      <div className="skills">
        <h6>Skills</h6>
        <ul>
          {props.skills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const UserCard = () => {
  return (
  <>
  {
    userData.map((user , index) => (
      <User
      name={user.name}
      city={user.city}
      description={user.description}
      skills={user.skills}
      online={user.online}
      profile={user.profile}
    />
    ))
  }
  </>)
};

export default UserCard;

{
  /* <User
      name="Rahul"
      city="Tuticorin"
      description="Frontend Developer"
      skills={["HTML", "CSS", "JavaScript", "React", "Communication"]}
      online={true}
      profile="image/img3.jpeg"
    /> */
}
