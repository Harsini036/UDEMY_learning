import { useState } from "react";
import "./index.css";

const faqs = [
  {
    title: "Where are these chairs assembled?",
    text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium, quaerat temporibus quas dolore provident nisi ut aliquid ratione beatae sequi aspernatur veniam repellendus.",
  },
  {
    title: "How long do I have to return my chair?",
    text: "Pariatur recusandae dignissimos fuga voluptas unde optio nesciunt commodi beatae, explicabo natus.",
  },
  {
    title: "Do you ship to countries outside the EU?",
    text: "Excepturi velit laborum, perspiciatis nemo perferendis reiciendis aliquam possimus dolor sed! Dolore laborum ducimus veritatis facere molestias!",
  },
];

export default function App() {
  return (
    <div>
      <Accordion />
    </div>
  );
}

function Accordion() {
  return (
    <div className="content-box">
      <ul className={`accordion`}>
        {faqs.map((qn) => (
          <List qn={qn} key={qn.text} />
        ))}
      </ul>
    </div>
  );
}

function List({ qn }) {
  const [show, setShow] = useState(false);
  return (
    <li className={`item ${show ? "open" : ""}`} key={qn.title}>
      <div className="">
        <p className="title">{qn.title}</p>
        <p>{show && qn.text}</p>
      </div>

      <span
        className="icon"
        onClick={() => {
          setShow((s) => !s);
        }}
      >
        {!show ? "+" : "-"}
      </span>
    </li>
  );
}
