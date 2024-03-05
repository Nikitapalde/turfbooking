//export const BASE_URL = "http://127.0.0.1:8000/api/";
export const BASE_URL = "https://turfapi.atjoindemowebsite.in.net/public/api/";

export const PHONEPE_PLESK_URL = "https://sndlmsapi.atopd.in/api/";
//export const IMAGE_BASE_URL = "http://127.0.0.1:8000/storage/";
export const IMAGE_BASE_URL =
  "https://turfapi.atjoindemowebsite.in.net/public/storage/";

// Organisation Contact Details Start
export const TURF_ADDRESS =
  "Cecilia Chapman, 711 - 2880 Nulla St., Mankato Mississippi 96522, (257) 563 - 7401";
export const TURF_MAP_IFRAME =
  "<iframe src='https: //www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.413298725236!2d73.80196637496375!3d18.555396682544973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfc1d596f0bb%3A0xe3530548a597ca1!2sATJOIN%20PVT.%20LTD.!5e0!3m2!1sen!2sin!4v1705666376857!5m2!1sen!2sin' width='100%' height='200' style={{ border:0 }} allowfullscreen='' loading='lazy' referrerpolicy='no-referrer-when-downgrade'></iframe>";
export const MOBILE_ONE = "+91 000 000 0000";
export const MOBILE_TWO = "+91 000 000 0000";
export const EMAIL_ADDRESS = "myturf@gmail.com";
// Organisation Contact Details End

// Social Media Links Start
export const FACEBOOK_LINK = "https://www.facebook.com/";
export const INSTAGRAM_LINK = "https://www.instagram.com/";
export const TWITTER_LINK = "https://www.twitter.com/";
export const WHATSAPP_LINK = "https://www.whatsapp.com/";
// Social Media Links End

// User Credentials Start
export const USER_ID = JSON.parse(localStorage.getItem("loggedInUser"));
export const ADMIN_DATA = JSON.parse(localStorage.getItem("adminLogin"));
// User Credentials End

// Payment Constants Start
export const ONLINE_ORDER_DETAILS = JSON.parse(
  localStorage.getItem("OnlineOrderDetails")
);
export const PAYMENT_DETAILS = JSON.parse(
  localStorage.getItem("PaymentDetails")
);
export const BOOKING_DETAILS = localStorage.getItem("BookingDetails");
export const CONTACT_NUMBER = JSON.parse(
  localStorage.getItem("contact_number")
);

export const SALT_KEY = "0d8b9f31-5d27-48a7-9405-d83f80d2944a";
export const MERCHANT_ID = "ATJOINONLINE";
// export const SALT_KEY = "TurfSaltKey";
// export const MERCHANT_ID = "TURFONLINE";
// Payment Constants Start
