import React from "react";
import "./TeamCards.css";

// const TeamCards = (props) => {
//   return (
//     <div>      
//         <div className="teamCard">
//           <div className="teamImg" style={{backgroundImage: `url('${props.img}')`,}}></div>
//           <div className="teamName">
//             <h4>{props.name}</h4>
//             <p>{props.title}</p>
//           </div>
//         </div>      
//     </div>
//   );
// };






const hasText = (val) => typeof val === "string" && val.trim().length > 0;

const TeamCards = ({ name, title, position, company, linkedin, img }) => {
  return (
    <article className="teamCard__article" tabIndex={0}>
      {hasText(img) && (
        <img
          src={img}
          alt={hasText(name) ? name : "Team member"}
          loading="lazy"
          className="teamCard__img"
        />
      )}

      {/* Default resting dark glass box */}
      <div className="teamCard__default">
        {hasText(name) && <h4 className="teamCard__default-name">{name}</h4>}
        {hasText(title) && <p className="teamCard__default-title">{title}</p>}
      </div>

      {/* Hover / tap white floating card */}
      <div className="teamCard__data">
        {hasText(name) && <h4 className="teamCard__name">{name}</h4>}

        {hasText(company) && (
          <span className="teamCard__company">@ {company}</span>
        )}

        {hasText(position) && <p className="teamCard__role">{position}</p>}

        {hasText(linkedin) && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="teamCard__linkedin"
          >
            <svg
              className="teamCard__linkedin-icon"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                fill="currentColor"
                d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"
              />
            </svg>
            <span>LinkedIn</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default TeamCards;