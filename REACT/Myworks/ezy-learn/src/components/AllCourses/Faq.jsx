import { useState } from "react";

const faqs = [
  {
    title: "Can I access my courses offline?",
    text: "Yes, ezylearn allows you to download courses for offline viewing. Simply navigate to the course you want to download and look for the download icon. Once downloaded, you can access the content without an internet connection.",
  },
  {
    title: "Can I use ezylearn on multiple devices?",
    text: "Yes, you can use ezylearn on multiple devices. Your progress and account information are synced across devices when you log in with your registered account.",
  },
  {
    title: "How can I reset my password?",
    text: "If you've forgotten your password, click on the 'Forgot Password' link on the login screen. Follow the prompts to reset your password via the email associated with your ezylearn account.",
  },
];

function Faq() {
  return (
    <div className="faq-container">
      <h2>FAQs</h2>
      <Accordion data={faqs} />
    </div>
  );
}

export default Faq;

function Accordion({ data }) {
  return (
    <div className="accordion2">
      {data.map((el, i) => (
        <AccordionItem title={el.title} text={el.text} num={i} key={el.title} />
      ))}
    </div>
  );
}

function AccordionItem({ num, title, text }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleToggle() {
    setIsOpen((isOpen) => !isOpen);
  }

  return (
    <div className={`item2 ${isOpen ? "open2" : ""}`} onClick={handleToggle}>
      <p className="number2">{num < 9 ? `0${num + 1}` : num + 1}</p>
      <p className="title2">{title}</p>
      <p className="icon2">{isOpen ? "-" : "+"}</p>

      {isOpen && <div className="content-box2">{text}</div>}
    </div>
  );
}
