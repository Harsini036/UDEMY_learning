// File: src/components/ClaimForm.js

import { useState } from "react";
import axios from "axios";

const ClaimForm = () => {
  const [file, setFile] = useState(null);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = async () => {
    const formDataForBackend = new FormData();
    formDataForBackend.append("file", file);

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/",
        formDataForBackend
      );
      console.log(response.data);
      setName(response.data.content.name);
      setAmount(response.data.content.amount);
      // Handle the response as needed
    } catch (error) {
      console.error("Error submitting claim:", error);
      // Handle errors as needed
    }
  };

  return (
    <div>
      <h2>Submit Medical Claim</h2>
      <form>
        <div>
          <label htmlFor="document">Medical Claim Document (PDF):</label>
          <input
            type="file"
            id="document"
            name="document"
            accept=".pdf"
            onChange={handleFileChange}
            required
          />
        </div>
        <button type="button" onClick={handleSubmit}>
          Submit Claim
        </button>
        {name && (
          <>
            <p>
              Name: <span>{name}</span>
            </p>
            <p>
              Claim Amount : <span>{amount}</span>
            </p>
          </>
        )}
      </form>
    </div>
  );
};

export default ClaimForm;
