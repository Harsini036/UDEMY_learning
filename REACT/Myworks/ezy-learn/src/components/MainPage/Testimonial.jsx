import FormatQuote from "@mui/icons-material/FormatQuote";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
function Testimonial({ profile, name, content }) {
  return (
    <div className="testimonial">
      <p>
        <span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            viewBox="0 0 8 8"
            id="double"
          >
            <path d="M3 1C1.35 1 0 2.35 0 4v3h3V4H1c0-1.11.89-2 2-2V1zm5 0C6.35 1 5 2.35 5 4v3h3V4H6c0-1.11.89-2 2-2V1z"></path>
          </svg>
        </span>
        {"  "}
        {content}
        <FormatQuoteIcon />
      </p>
      <div className="inner">
        <div className="profile">{profile}</div>
        <div className="name">
          <p>{name}</p>
        </div>
      </div>
    </div>
  );
}

export default Testimonial;
