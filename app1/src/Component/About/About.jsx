import React from "react";
import style from "./About.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function About() {
  return (
    <>
      <div className={style.aboutSection}>
      
          <div className="w-75">
            <div className="text-center pt-4" style={{ color: "white" }}>
              {/* تعديل 1:
                غيرنا fs-1 (كبير جداً) إلى fs-2 (أصغر) 
                ولو عايزه أصغر كمان خليه fs-3 
            */}
              <h2 className="text-uppercase mb-3 fs-2 fw-bolder">
                About Component
              </h2>

              <div className="d-flex align-items-center justify-content-center mb-3">
                <div className={style.line}></div>
                <FontAwesomeIcon icon={faStar} />
                <div className={style.line}></div>
              </div>
            </div>

            <div className="row px-5">
              <div className="col-md-6 ps-md-5">
                {/* تعديل 2: أضفنا كلاس style.smallText للتحكم في حجم الفقرة */}
                <p className={style.smallText}>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </p>
              </div>
              <div className="col-md-6 pe-5">
                <p className={style.smallText}>
                  Freelancer is a free bootstrap theme created by Route. The
                  download includes the complete source files including HTML,
                  CSS, and JavaScript as well as optional SASS stylesheets for
                  easy customization.
                </p>
              </div>
            </div>
          </div>
        </div>
 
    </>
  );
}
