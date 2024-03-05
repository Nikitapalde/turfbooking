import React, { useEffect, useState } from 'react'
import Header from '../../common/Header';
import { Outlet } from 'react-router-dom';
import Footer from '../../common/Footer';
import { WhatsAppWidget } from 'react-whatsapp-widget';
import 'react-whatsapp-widget/dist/index.css';
import { localJSON } from '../../../services/ApiServices';
import { ImageComponent } from '../../../services/ShortFunctions';

export default function Site() {
  const [lData, setlData] = useState([]);
  useEffect(() => {
    window.scrollTo(0, 0); localJSON().then(res => setlData(res)).catch(console.error)
  }, []);
  const cnt = lData.contact;

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <WhatsAppWidget CompanyIcon={ImageComponent} phoneNumber={cnt && cnt.WHATSAPP_NUMBER} className='z-3' />
    </>
  );
}
