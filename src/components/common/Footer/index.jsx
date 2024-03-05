import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { localJSON } from '../../../services/ApiServices';
import { StringToHTML } from '../../../services/ShortFunctions';

export default function Footer() {
  const [lData, setlData] = useState([]);
  useEffect(() => {
    window.scrollTo(0, 0);
    localJSON().then(res => setlData(res)).catch(console.error);
  }, []);
  const sm = lData.social_media_links;
  const cnt = lData.contact;
  const cpr = lData.copyrights;

  return (
    <>
      <footer className='pt-4'>
        <div className="container">
          <div className="footer-top">
            <div className="row justify-content-center">
              <div className="col-lg-10 col-xl-8">
                <div className="footer-logo mb-2">
                  {/* <h2>BnB - BAT N BALL TURF</h2> */}
                  <a href="index.html"><img src="/assets/img/bnb-logo.jpg" alt='BnBTurf' className='rounded-3 w-50' /></a>
                  <p>Experience cricketing bliss with our exceptional turf services, featuring pristine pitches, modern amenities, and expert support an unmatched game!</p>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-middle py-2">
            <div className="row gy-5">
              <div className="col-md-6 col-lg-2">
                <div className="footer-widget two">
                  {sm && <div className="social-media">
                    <h4>Find Here:</h4>
                    <ul className="social-icons">
                      <li><a href={sm.WHATSAPP_LINK}><i className="fab fa-whatsapp"></i></a></li>
                      <li><a href={sm.INSTAGRAM_LINK}><i className="fab fa-instagram"></i></a></li>
                      <li><a href={sm.TWITTER_LINK}><i className="fab fa-twitter"></i></a></li>
                      <li><a href={sm.FACEBOOK_LINK}><i className="fab fa-facebook-f"></i></a></li>
                    </ul>
                  </div>}
                </div>
              </div>
              <div className="col-md-6 col-lg-2">
                <div className="footer-widget two">
                  <h4>Services</h4>
                  <ul className="footer-menu">
                    <li><Link to={'/services'}>Snooker Table</Link></li>
                    <li><Link to={'/services'}>Table Tennis</Link></li>
                    <li><Link to={'/services'}>CCTV Surveillance</Link></li>
                    <li><Link to={'/services'}>Drinking Water</Link></li>
                    <li><Link to={'/services'}>Changing Room</Link></li>
                    <li><Link to={'/services'}>Waiting Area</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <div className="footer-widget two">
                  <h4>Hours of Open</h4>
                  <ul className="office-time">
                    <li>Sunday – Saturday :</li>
                    <li>6:00 AM – 10:00 PM</li>
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-lg-5">
                <div className="footer-widget two">
                  <h4>Contacts</h4>
                  <div className="number">
                    <div className="num-icon">
                      <i><img src="/assets/img/icons/phone.svg" alt='BnBTurf' /></i>
                    </div>
                    {cnt &&
                      <div className="phone">
                        <Link to={`tel:${cnt.MOBILE_ONE}`}>{cnt.MOBILE_ONE}</Link>
                        <Link to={`tel:${cnt.MOBILE_TWO}`}>{cnt.MOBILE_TWO}</Link>
                      </div>
                    }
                  </div>
                  <div className="office-mail">
                    <div className="mail-icon">
                      <i className="far fa-envelope"></i>
                    </div>
                    <div className="email">
                      <Link to={`mailto:${cnt && cnt.EMAIL_ADDRESS}`}><span className="__cf_email__">{cnt && cnt.EMAIL_ADDRESS}</span></Link>
                    </div>
                  </div>
                  <div className="address">
                    <div className="address-icon">
                      <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <p>{cnt && cnt.TURF_ADDRESS}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="row align-items-center">
              <div className="col-12 col-md-4 col-lg-4 col-xl-5">
                <div className="copy-txt two">
                  <span>{cpr && StringToHTML(cpr.copyright_text)}</span>
                </div>
              </div>
              <div className="col-12 col-md-8 col-lg-8 col-xl-7">
                <ul className="footer-bottom-menu two">
                  <li><Link to={'/privacy-policy'}>Privacy Policy</Link></li>
                  <li><Link to={'/terms-of-use'}>Terms of Use</Link></li>
                  <li><Link to={'/terms-of-service'}>Terms of Service</Link></li>
                  <li><Link to={'/support-policy'}>Support Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer >
    </>
  );
}
