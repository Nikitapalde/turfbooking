import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import { getServices, localJSON } from '../../../services/ApiServices';
import ServicesModal from '../../modals/ServicesModal';

export default function Home() {
  const [lData, setlData] = useState([]);
  useEffect(() => {
    window.scrollTo(0, 0);
    localJSON().then(res => setlData(res)).catch(console.error);
    getAllServices()
  }, []);
  const sm = lData.social_media_links;

  const [services, setServices] = useState([]);
  const [oneServices, setOneServices] = useState([]);

  // Modal Members & Functions Start
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = (data) => { setShow(true); setOneServices(data); }
  // Modal Members & Functions End

  const getAllServices = async () => {
    const response = await getServices().catch(console.error);
    setServices(response.data);
  }

  return (
    <>
      <div>
        <div className="hero-area two" style={{ 'zIndex': 'auto' }}>
          <div className="social-links mt-3">
            <div className="follow-us">
              <span>FOLLOW US</span>
              <ul className="follow-social">
                <li><a href={sm && sm.WHATSAPP_LINK}><i className="fab fa-whatsapp"></i></a></li>
                <li><a href={sm && sm.INSTAGRAM_LINK}><i className="fab fa-instagram"></i></a></li>
                <li><a href={sm && sm.TWITTER_LINK}><i className="fab fa-twitter"></i></a></li>
                <li><a href={sm && sm.FACEBOOK_LINK}><i className="fab fa-facebook-f"></i></a></li>
              </ul>
            </div>
          </div>
          <div className="hero-wrapper">
            <div className="container">
              <div className="hero-content">
                <h5 className='mb-0 text-light'>Love Getting More Fun?</h5>
                <h2 className="hero-content-title">Welcome To <br /> <span className="letters">BnB TURF.</span></h2>
                <ul className="tags">
                  <li><Link to='/'>Tournament</Link></li>
                  <li><Link to='/'>Course</Link></li>
                  <li><Link to='/'>Training</Link></li>
                  <li><Link to='/'>Playground</Link></li>
                </ul>
                <p>Unleash your cricketing passion on our pristine turf. Experience the perfect pitch htmlFor unparalleled sporting thrills and unforgettable moments!</p>
              </div>
            </div>
          </div>
        </div>

        {/* <div className="why-we-are">
          <div className="container z-n1">
            <div className="member-facilities two" style={{ 'zIndex': 'auto' }}>
              <div className="row justify-content-around">

                <div className="col-auto">
                  <div className="member-facility">
                    <div className="icon">
                      <img src="/assets/img/icons/facilityOrange-icon-1.svg" alt='BnBTurf' /></div>
                    <a href="facility.html">Snooker Table</a>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="member-facility">
                    <div className="icon">
                      <img src="/assets/img/icons/facilityOrange-icon-2.svg" alt='BnBTurf' /></div>
                    <a href="facility.html">Table Tennis</a>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="member-facility">
                    <div className="icon">
                      <img src="/assets/img/icons/facilityOrange-icon-3.svg" alt='BnBTurf' /></div>
                    <a href="facility.html">Locker Room</a>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="member-facility">
                    <div className="icon">
                      <img src="/assets/img/icons/facilityOrange-icon-4.svg" alt='BnBTurf' /></div>
                    <a href="facility.html">CCTV Surveillance</a>
                  </div>
                </div>
                <div className="col-auto">
                  <div className="member-facility">
                    <div className="icon">
                      <img src="/assets/img/icons/facilityOrange-icon-5.svg" alt='BnBTurf' /></div>
                    <a href="facility.html">Waiting Area</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-7 col-xl-6 or1">
                <div className="why-left">
                  <div className="title two">
                    <span>why we are</span>
                    <h2>We are here to bring the cricket near to you.</h2>
                  </div>
                  <div className="why-boxes">
                    <div className="why-box">
                      <div className="icon">
                        <img src="/assets/img/icons/why-icon-1.svg" alt='BnBTurf' /></div>
                      <b>Analyze</b>
                    </div>
                    <div className="why-box">
                      <div className="icon">
                        <img src="/assets/img/icons/why-icon-2.svg" alt='BnBTurf' /></div>
                      <b>Learn</b>
                    </div>
                    <div className="why-box">
                      <div className="icon">
                        <img src="/assets/img/icons/why-icon-3.svg" alt='BnBTurf' /></div>
                      <b>Compete</b>
                    </div>
                  </div>
                  <p>Welcome to our amazing cricket turf, where cricket dreams come true! Surrounded by beautiful scenery, our well-kept turf offers a fantastic sports experience. Whether you're a pro or just love cricket, our top-notch pitches ensure fair play. We have modern facilities and great equipment htmlFor individual practice, team training, and exciting matches. Our friendly staff is here to help you have a fun time on the turf. Come join us htmlFor an awesome cricketing experience and enjoy playing on a perfect pitch that's all about passion htmlFor the game.</p>
                  <ul className="field-points">
                    <li><i className="bi bi-check2-circle"></i> Pristine Pitch Conditions.</li>
                    <li><i className="bi bi-check2-circle"></i> State-of-the-Art Facilities.</li>
                    <li><i className="bi bi-check2-circle"></i> Scenic Surroundings.</li>
                    <li><i className="bi bi-check2-circle"></i> Professional-Grade Equipment.</li>
                    <li><i className="bi bi-check2-circle"></i> Expert Staff Support.</li>
                    <li><i className="bi bi-check2-circle"></i> Unparalleled Sporting Experience.</li>
                  </ul>
                  <div className="button--wrap button--wrap-two">
                    <a className="eg-btn btn--primary golf-btn mx-auto" href="about.html">Read More</a>
                  </div>
                </div>
              </div>
              <div className="col-lg-5 col-xl-6 or2">
                <div className="why-right">
                  <div className="learn-img">
                    <img src="/assets/img/why-right.jpg" alt='BnBTurf' /></div>
                  <div className="why-right-boxes">
                    <div className="why-right-box">
                      <div className="icon">
                        <img src="/assets/img/icons/why-icon-1.svg" alt='BnBTurf' /></div>
                      <b>Analyze</b>
                    </div>
                    <div className="why-right-box">
                      <b>Learn</b>
                      <div className="icon">
                        <img src="/assets/img/icons/why-icon-2.svg" alt='BnBTurf' /></div>
                    </div>
                    <div className="why-right-box">
                      <div className="icon">
                        <img src="/assets/img/icons/why-icon-3.svg" alt='BnBTurf' /></div>
                      <b>Compete</b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div> */}

        <div className="about-area two sec-mar">
          <div className="container">
            <div className="row gx-4">
              <div className="col-xl-6">
                <div className="about-left two">
                  <img src="/assets/img/cricket-turf-booking.jpg" alt='BnBTurf' /></div>
              </div>
              <div className="col-xl-6">
                <div className="about-right two">
                  <div className="title two">
                    <span>About Us</span>
                    <h2>The Perfect Pitch: Get to Know Our Turf</h2>
                  </div>
                  <p> Welcome to our premier cricket turf, where the love htmlFor the game meets unparalleled excellence. With a passion htmlFor cricket ingrained in our very soul, we have crafted a sporting haven htmlFor enthusiasts of all ages and skill levels. Our state-of-the-art facilities, meticulously maintained pitches, and scenic surroundings create the perfect ambiance htmlFor thrilling matches and memorable moments. Whether you're a seasoned cricketer looking to hone your skills or a group of friends seeking friendly competition, our dedicated staff is here to ensure an exceptional experience. Join us in celebrating the spirit of cricket and relish the joy of playing on our extraordinary turf.</p>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="play-and-membership">
          <div className="container-fluid g-0">
            <div className="facilities-wrapper">
              <div className="facility-left two" style={{ 'zIndex': 'auto' }}>
                <div className="facility-img two">
                  <img src="/assets/img/play-and-membership.jpg" alt='BnBTurf' />
                </div>
                <div className="feature two">
                  <div className="row g-4">
                    <div className="title white two">
                      <span>Services</span>
                      <h2>Cricketing Paradise: Our Premier Ground Providing Above Services!</h2>
                    </div>
                    {services.map((item, i) => (
                      <div className="col-md-4" key={i} onClick={() => handleShow(item)}>
                        <div className="single-feature"><b>{item.name}</b></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="course-layout sec-mar-top mb-5">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-xl-6 or2">
                <div className="course-wrapper">
                  <div className="title two">
                    <span>Cricket Turf Layout</span>
                    <h2>Play Our Turf Feel Free</h2>
                  </div>
                  <p>Our cricket ground boasts a meticulously designed layout to ensure an exceptional sporting experience. Spanning across lush greenery, the field is vast, allowing htmlFor various formats of the game. The centrally positioned pitch is crafted with precision, meeting professional standards htmlFor bounce and turn. <br />
                    Surrounding the pitch is a well-maintained outfield, offering smooth running and excellent fielding opportunities. Strategically placed sight screens ensure optimal visibility htmlFor batsmen, and the boundary ropes mark the perimeter htmlFor thrilling sixes and fours. <br />
                    For the spectators, comfortable seating areas are arranged along with shaded spots to enjoy the matches. Additionally, our ground features modern amenities, including changing rooms, practice nets, and a pavilion to cater to players' needs. <br />
                    Whether you're an aspiring cricketer, a seasoned player, or a passionate fan, our thoughtfully laid-out cricket ground promises to enhance your love htmlFor the game and create unforgettable moments.</p>
                </div>
              </div>
              <div className="col-xl-6 or1">
                <div className="golf-field">
                  <img src="/assets/img/field.png" alt='BnBTurf' />
                  <span>Cricket Turf</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >

      {show && <ServicesModal data={oneServices} handleClose={handleClose} show={show} />}
    </>
  );
}
