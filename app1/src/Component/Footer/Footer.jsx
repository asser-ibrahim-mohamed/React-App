import React from "react";
import style from "./Footer.module.css"; // تأكد من الاسم الصحيح للملف
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faFacebook, faTwitter, faLinkedin } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <>
     
      <footer className={style.footerSection}>
        <div className="container">
          <div className="row">
            
            <div className="col-md-4 mb-4 text-center">
              <h3>LOCATION</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            {/* العمود الثاني: Icons */}
            <div className="col-md-4 mb-4 text-center">
              <h3>AROUND THE WEB</h3>
              <div className="d-flex justify-content-center">
                <div className={style.icon}>
                  <FontAwesomeIcon icon={faFacebook} />
                </div>
                <div className={style.icon}>
                  <FontAwesomeIcon icon={faTwitter} />
                </div>
                <div className={style.icon}>
                  <FontAwesomeIcon icon={faLinkedin} />
                </div>
                <div className={style.icon}>
                  <FontAwesomeIcon icon={faGlobe} />
                </div>
              </div>
            </div>

            {/* العمود الثالث: About */}
            <div className="col-md-4 mb-4 text-center">
              <h3>ABOUT FREELANCER</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by Route
              </p>
            </div>
            
          </div>
        </div>
      </footer>

      {/* القسم السفلي: حقوق الملكية */}
      <div className={`${style.copyright} text-center`}>
        <p className="mb-0">Copyright © Your Website 2021</p>
      </div>
    </>
  );
}