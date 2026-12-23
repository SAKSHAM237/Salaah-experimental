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
  const hasPhoto = hasText(img);
  const hasLinkedin = hasText(linkedin);

  if (!hasPhoto) {
    const cardBody = (
      <>
        <div className="teamCard__style2-info">
          {hasText(name) && <h4 className="teamCard__style2-name">{name}</h4>}
          {hasText(title) && <p className="teamCard__style2-dept">{title}</p>}
          {hasText(company) && (
            <span className="teamCard__company">@ {company}</span>
          )}
          {hasText(position) && <p className="teamCard__role">{position}</p>}
        </div>

        <span
          className={
            hasLinkedin
              ? "teamCard__style2-li"
              : "teamCard__style2-li teamCard__style2-li--muted"
          }
        >
          {hasLinkedin ? (
            <>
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
              <span>Connect</span>
            </>
          ) : (
            <span>LinkedIn soon</span>
          )}
        </span>
      </>
    );

    if (hasLinkedin) {
      return (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="teamCard__style2"
          aria-label={`Connect with ${name || "member"} on LinkedIn`}
        >
          {cardBody}
        </a>
      );
    }

    return (
      <div className="teamCard__style2 teamCard__style2--noLink" tabIndex={0}>
        {cardBody}
      </div>
    );
  }

  return (
    <article className="teamCard__article" tabIndex={0}>
      <img
        src={img}
        alt={hasText(name) ? name : "Team member"}
        loading="lazy"
        className="teamCard__img"
      />

      <div className="teamCard__default">
        {hasText(name) && <h4 className="teamCard__default-name">{name}</h4>}
        {hasText(title) && <p className="teamCard__default-title">{title}</p>}
      </div>

      <div className="teamCard__data">
        {hasText(name) && <h4 className="teamCard__name">{name}</h4>}
        {hasText(company) && (
          <span className="teamCard__company">@ {company}</span>
        )}
        {hasText(position) && <p className="teamCard__role">{position}</p>}
        {hasLinkedin && (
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
            <span>Connect</span>
          </a>
        )}
      </div>
    </article>
  );
};

export default TeamCards;
