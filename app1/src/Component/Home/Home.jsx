import React from "react";
import style from "./Home.module.css";
import imgLogo from "../../assets/images/image1 (2).svg"; 
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

export default function Home() {
  return (
    <>
      {/* 1. استخدام كلاس style.home للتوسيط والخلفية */}
      <div className={style.home}>
        
        {/* 2. الصورة */}
        <img src={imgLogo} alt="avatar" className={style.avatar} />

        {/* 3. النصوص */}
        <div className="text-center">
          <h2 className={style.heading}>START FRAMEWORK</h2>
          
          <div className={style.divider}>
            <div className={style.line}></div>
            <FontAwesomeIcon icon={faStar} className={style.star} />
            <div className={style.line}></div>
          </div>
          
          <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>

      </div>
    </>
  );
}