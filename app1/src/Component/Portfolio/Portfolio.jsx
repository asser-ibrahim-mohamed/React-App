import React, { useState } from "react"; // 1. استدعاء useState
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import portfolioStyle from "./Portfolio.module.css";
import img1 from "../../assets/images/image2.png";
import img2 from "../../assets/images/image3.png";
import img3 from "../../assets/images/image4.png";

export default function Portfolio() {
  // 2. State لتخزين مسار الصورة المختارة (لو null يبقى مفيش صورة مفتوحة)
  const [selectedImg, setSelectedImg] = useState(null);

  // دالة لغلق الصورة عند الضغط في الفراغ
  const closeModel = (e) => {
    // نتأكد إننا ضغطنا على الخلفية نفسها مش على الصورة
    if (e.target.id === "modelOverlay") {
      setSelectedImg(null);
    }
  };

  return (
    <>
      <div className="container pt-2 mb-5">
        <div className="text-center mb-5">
          <h2 className={portfolioStyle.heading}>PORTFOLIO COMPONENT</h2>
          <div className={portfolioStyle.divider}>
            <div className={portfolioStyle.line}></div>
            <FontAwesomeIcon icon={faStar} className={portfolioStyle.star} />
            <div className={portfolioStyle.line}></div>
          </div>
        </div>

        <div className="row g-5">
          {/* الكارت 1 */}
          <div className="col-md-4">
            {/* 3. عند الضغط نرسل الصورة img1 للـ State */}
            <div onClick={() => setSelectedImg(img1)} className={portfolioStyle.cardBox}>
              <img src={img1} alt="" className={portfolioStyle.image} />
              <div className={portfolioStyle.layer}>
                <div className="text-white fa-3x">+</div>
              </div>
            </div>
          </div>

          {/* الكارت 2 */}
          <div className="col-md-4">
            <div onClick={() => setSelectedImg(img2)} className={portfolioStyle.cardBox}>
              <img src={img2} alt="" className={portfolioStyle.image} />
              <div className={portfolioStyle.layer}>
                <div className="text-white fa-3x">+</div>
              </div>
            </div>
          </div>

          {/* الكارت 3 */}
          <div className="col-md-4">
            <div onClick={() => setSelectedImg(img3)} className={portfolioStyle.cardBox}>
              <img src={img3} alt="" className={portfolioStyle.image} />
              <div className={portfolioStyle.layer}>
                <div className="text-white fa-3x">+</div>
              </div>
            </div>
          </div>

          {/* الكارت 4 */}
          <div className="col-md-4">
            <div onClick={() => setSelectedImg(img1)} className={portfolioStyle.cardBox}>
              <img src={img1} alt="" className={portfolioStyle.image} />
              <div className={portfolioStyle.layer}>
                <div className="text-white fa-3x">+</div>
              </div>
            </div>
          </div>

          {/* الكارت 5 */}
          <div className="col-md-4">
            <div onClick={() => setSelectedImg(img2)} className={portfolioStyle.cardBox}>
              <img src={img2} alt="" className={portfolioStyle.image} />
              <div className={portfolioStyle.layer}>
                <div className="text-white fa-3x">+</div>
              </div>
            </div>
          </div>

          {/* الكارت 6 */}
          <div className="col-md-4">
            <div onClick={() => setSelectedImg(img3)} className={portfolioStyle.cardBox}>
              <img src={img3} alt="" className={portfolioStyle.image} />
              <div className={portfolioStyle.layer}>
                <div className="text-white fa-3x">+</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. كود المودال (يظهر فقط لو فيه صورة مختارة) */}
      {selectedImg && (
        <div id="modelOverlay" onClick={closeModel} className={portfolioStyle.model}>
          <img src={selectedImg} alt="Enlarged Portfolio" />
        </div>
      )}
    </>
  );
}