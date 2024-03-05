import React, { useEffect, useState } from 'react';
import { BreadCrumb } from '../../common/BreadCrumb';
import { useForm } from 'react-hook-form';
import emailjs from 'emailjs-com';
import { contactUsMessageSendSuccessfully, toastTimeStamp } from '../../../constants/ResponseConstants';
import ToastPopup from "../../modals/ToastPopup";
import { localJSON } from '../../../services/ApiServices';

export default function ContactUs() {
  const [lData, setlData] = useState([]);
  useEffect(() => {
    window.scrollTo(0, 0); localJSON().then(res => setlData(res)).catch(console.error)
  }, []);
  const cnt = lData.contact;

  const { register, reset, formState: { errors } } = useForm();
  // Toast State Start
  const [showToast, setShowToast] = useState(false);
  const [tMessage, setTMessage] = useState();
  const [tVariant, setTVariant] = useState();
  // Toast State End
  const onSubmit = (e) => {
    e.preventDefault();
    emailjs.sendForm('service_crzebum', 'template_1w6pkzz', e.target, '1jD_polfkUBc9I_c1').then((result) => {
      if (result.status === 200 && result.text === 'OK') {
        reset();
        // Toast Start
        setShowToast(true);
        setTMessage('<b>' + contactUsMessageSendSuccessfully + '</b>.');
        setTVariant('success');
        setTimeout(() => setShowToast(false), toastTimeStamp);
        // Toast End
      }
    }, (error) => {
      console.log(error.text);
    });
  }
  return (
    <>
      {showToast && <ToastPopup isShow={showToast} variant={tVariant} message={tMessage} />}
      <div>
        {/* {localJson && localJson.map(item => <p>{item}</p>)} */}
        <BreadCrumb name='Contact Us' />
        <div className="contact-area sec-mar">
          <div className="container">
            <div className="row g-4">
              <div className="col-md-5 col-xl-5">
                <div className="office-information">
                  <h2>Talk To With Our Best Consultant.</h2>
                  <div className="single-information">
                    <div className="bg-shape">
                      <img src="/assets/img/info-shape.png" alt='BnBTurf' />
                    </div>
                    <div className="icon">
                      <i><img src="/assets/img/icons/location.png" alt='BnBTurf' /></i>
                    </div>
                    <div className="info-cnt">
                      <h6>Location</h6>
                      <p>{cnt && cnt.TURF_ADDRESS}</p>
                    </div>
                  </div>
                  <div className="single-information">
                    <div className="bg-shape">
                      <img src="/assets/img/info-shape.png" alt='BnBTurf' />
                    </div>
                    <div className="icon">
                      <i><img src="/assets/img/icons/mobile.png" alt='BnBTurf' /></i>
                    </div>
                    <div className="info-cnt">
                      <h6>Phone</h6>
                      <a href="tel:12025550140">{cnt && cnt.MOBILE_ONE}</a>
                      <a href="tel:12025550150">{cnt && cnt.MOBILE_TWO}</a>
                    </div>
                  </div>
                  <div className="single-information">
                    <div className="bg-shape">
                      <img src="/assets/img/info-shape.png" alt='BnBTurf' />
                    </div>
                    <div className="icon">
                      <i><img src="/assets/img/icons/envelope.png" alt='BnBTurf' /></i>
                    </div>
                    <div className="info-cnt">
                      <h6>Email</h6>
                      <a href={`mailto:${cnt && cnt.EMAIL_ADDRESS}`}><span
                        className="__cf_email__" data-cfemail="523b3c343d12353f333b3e7c313d3f">{cnt && cnt.EMAIL_ADDRESS}</span></a>
                      {/* <a href="https://demo-egenslab.b-cdn.net/cdn-cgi/l/email-protection#4c25222a230c3f393c3c233e38622f2321"><span
                      className="__cf_email__"
                      data-cfemail="076e69616847747277776875732964686a">[email&#160;protected]</span></a> */}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-7 col-xl-7">
                <div className="contact-form">
                  <h3>Write A Message</h3>
                  <form onSubmit={onSubmit}>
                    <input type="text" placeholder="Your Full Name" name='name' {...register("name", { required: true })} className='mb-2' />
                    {errors.name && <p className="text-danger fw-bold small">* Name is required.</p>}
                    <input type="email" placeholder="Your Email" name='email' {...register("email", { required: true })} className='mb-2' />
                    {errors.email && <p className="text-danger fw-bold small">* Email ID is required.</p>}
                    <input type="text" placeholder="Your Phone" name='phone' {...register("phone", { required: true })} className='mb-2' />
                    {errors.phone && <p className="text-danger fw-bold small">* Contact number is required.</p>}
                    <input type="text" placeholder="Subject" name='subject' {...register("subject", { required: true })} className='mb-2' />
                    {errors.subject && <p className="text-danger fw-bold small">* Subject is required.</p>}
                    <textarea cols="30" rows="10" placeholder="Write Message" name='message' {...register("message", { required: true })} className='mb-2'></textarea>
                    {errors.message && <p className="text-danger fw-bold small">* Message is required.</p>}
                    <div className="button--wrap">
                      <button type="submit" id='msg' className="eg-btn btn--primary golf-btn mx-auto pe-4" style={{ 'zIndex': 'auto' }}>
                        <i className="bi bi-send me-2 ms-0"></i>Submit Now
                        {/*<i className="bi bi-arrow-right"></i> */}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="google-map">
          <div className="container-fluid g-0">
            <div className="map">
              <div className="row g-0">
                <div className="col">
                  {/* <div dangerouslySetInnerHTML={{ __html: cnt && cnt.TURF_MAP_IFRAME }}></div> */}
                  <iframe src='https: //www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.413298725236!2d73.80196637496375!3d18.555396682544973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfc1d596f0bb%3A0xe3530548a597ca1!2sATJOIN%20PVT.%20LTD.!5e0!3m2!1sen!2sin!4v1705666376857!5m2!1sen!2sin' width='100%' height='200' style={{ border: 0 }} allowfullscreen='' loading='lazy' referrerpolicy='no-referrer-when-downgrade' title='map'></iframe>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >
    </>
  );
}