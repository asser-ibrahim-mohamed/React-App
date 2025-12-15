import React from 'react';
import style from './contact.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';

export default function Contact() {
  return (
    <div className={style.contactSection}>
      <div className="container">
        
        {/* العنوان */}
        <div className="text-center mb-4"> 
          <h2 className={style.heading}>CONATCT SECTION</h2>
          <div className={style.divider}>
            <div className={style.line}></div>
            <FontAwesomeIcon icon={faStar} className={style.star} />
            <div className={style.line}></div>
          </div>
        </div>

        {/* النموذج */}
        <div className={style.formContainer}>
          <form>
            
            {/* userName */}
            <input type="text" className={`form-control ${style.input}`} placeholder="userName" required />
            
            {/* userAge */}
            <input type="number" className={`form-control ${style.input}`} placeholder="userAge" required />
            
            {/* userEmail */}
            <input type="email" className={`form-control ${style.input}`} placeholder="userEmail" required />
            
            {/* userPassword */}
            <input type="password" className={`form-control ${style.input}`} placeholder="userPassword" required />

            {/* الزر */}
            <button type="submit" className={style.button}>send Message</button>

          </form>
        </div>

      </div>
    </div>
  );
}