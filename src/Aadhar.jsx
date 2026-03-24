import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import "./Aadhar.css";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useRef } from "react";

const Aadhar = () => {
    const cardRef = useRef();
  const { state } = useLocation();
  const [teluguName, setTeluguName] = useState("");

  // 🔥 Dynamic Telugu Conversion
  useEffect(() => {
   
    if (state?.name) {
      axios
        .get(
          `https://inputtools.google.com/request?text=${state.name}&itc=te-t-i0-und&num=1`
        )
        .then((res) => {
          if (res.data[0] === "SUCCESS") {
            setTeluguName(res.data[1][0][1][0]);
          } else {
            setTeluguName(state.name);
          }
        })
        .catch(() => {
          setTeluguName(state.name);
        });
    }
  }, [state]);

  if (!state) return <h2>No Data Found</h2>;
   const formatAadhar = (num) => {
  if (!num) return "";
  return num.toString().replace(/\D/g, "") // remove non-numbers
    .replace(/(.{4})/g, "$1 ")            // add space every 4 digits
    .trim();
};
const downloadCard = async () => {
  const element = cardRef.current;

  // 👉 remove scale temporarily
  const originalTransform = element.style.transform;
  element.style.transform = "scale(1)";

  const canvas = await html2canvas(element, {
    scale: 3,
    useCORS: true,
    backgroundColor: "#ffffff",
  });

  // 👉 restore scale
  element.style.transform = originalTransform;

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "px",
    format: [canvas.width, canvas.height],
  });

  pdf.addImage(imgData, "PNG", 0, 0, canvas.width, canvas.height);
  pdf.save("Aadhaar_Card.pdf");
};

  return (
   <div className="wrapper">
     <div className="page" ref={cardRef}>

      {/* HEADER */}
      <div className="header">
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b4/Emblem_of_India_with_transparent_background.png" alt="lion" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Aadhaar.svg/3840px-Aadhaar.svg.png" alt="aadhaar" />
      </div>

      {/* STRIPS */}
      <div className="orange">భారత విశిష్ట గుర్తింపు ప్రాధికార సంస్థ</div>

      <div className="center">
        భారత ప్రభుత్వం <br />
        <span style={{ color: "red" }}>
          Unique Identification Authority of India
        </span>
      </div>

      <div className="green">Government of India</div>

      {/* ENROLLMENT */}
      <div className="center" style={{ fontSize: "13px" }}>
        నమోదు సంఖ్య / Enrollment No: 2052/31571/42979
      </div>

      {/* ADDRESS */}
      <div className="address">
        <b>To,</b><br />
        {teluguName}<br/>
        {state.name}<br />
        {state.relationName}<br />
        {state.doorNo}<br />
        {state.village}<br />
        {state.town}, {state.district}<br />
        {state.state} - {state.pincode}<br />
        {state.phone}
      </div>

      {/* REF */}
      <div className="ref-box">
        <div className="ref-left">
          <span>Ref: 2729 / 26W / 235616 / 235679 / P</span>
          <img src="https://static.vecteezy.com/system/resources/thumbnails/008/506/946/small/abstract-digital-code-scanner-barcode-template-for-social-media-payment-market-and-design-png.png" alt="barcode" />
          <p>SB801961810FH</p>
        </div>
      </div>

      {/* QR */}
      <div className="qr-section">
        <img src="https://thumb.ac-illust.com/0f/0f2b58416b6049826e349536913c766d_w.jpeg" alt="qr" />
      </div>

      {/* AADHAAR */}
      <div className="aadhar">
        మీ <span style={{ color: "red" }}>ఆధార్</span> సంఖ్య / Your <span style={{ color: "red" }}> Aadhaar</span> No :
        <div className="num">{formatAadhar(state.aadhar)}</div>
      </div>

      <div className="tagline">
        నా<span style={{color:"red"}}> ఆధార్</span>, నా గుర్తింపు
      </div>

      {/* CUT */}
      <div className="cut"></div>

      {/* GOV STRIP */}
      <div className="gov-strip">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b4/Emblem_of_India_with_transparent_background.png"
          className="lion"
          alt="lion"
        />
        <img src="../flag.jpeg" className="flag" alt="" />
      </div>

      {/* PROFILE */}
      <div className="profile">
        <img src={state.photo} alt="user" />
        <div>
          <p className="name">
            {state.name}
            <br />
            <span className="telugu-name">{teluguName}</span>
          </p>
          <p>DOB: {state.dob}</p>
          <p>{state.gender}</p>
        </div>
      </div>

      {/* BOTTOM QR */}
      <div className="bottom-qr">
        <div className="num"><span className="numlast">{formatAadhar(state.aadhar)}</span></div>
        

        <img src="https://thumb.ac-illust.com/0f/0f2b58416b6049826e349536913c766d_w.jpeg" alt="qr" />
      </div>

      {/* RED LINE */}
      <div className="red-line"></div>

     
 <div className="tagline">
      నా<span style={{color:"red"}}> ఆధార్</span>, నా గుర్తింపు
      </div>
       <button className="download-btn" onClick={downloadCard}>
  Download Aadhaar
</button>
    </div>
   </div>
   
  );
};

export default Aadhar;