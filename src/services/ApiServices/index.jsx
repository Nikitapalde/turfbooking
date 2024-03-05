import ax from "axios";
import { BASE_URL, PHONEPE_PLESK_URL } from '../../constants/DataConstants'

const axios = ax.create({ baseURL: BASE_URL });

export const phonePePayment = async (data, xVerify) => {
  var payData = { request: data, xVerify: xVerify };
  return axios.post(`${PHONEPE_PLESK_URL}Employee/phonepe`, payData);
}

export const checkPaymentStatus = async (xVerify, merchantId, merchantTransactionId) => {
  var newData = {
    xVerify: xVerify,
    merchantId: merchantId,
    merchantTransactionId: merchantTransactionId,
  };
  return axios.post(`${PHONEPE_PLESK_URL}Employee/check-payment-status`, newData);
}

// Manage Admin Profile Start
export const adminLogin = async (data) => {
  let config = {
    method: 'post',
    url: `admin/login`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  };
  const response = await axios.request(config);
  return response.data;
}

export const getAdmins = async () => {
  const response = await axios.get(`admin/get-admins`);
  return response.data;
}

export const getAdmin = async (id) => {
  const response = await axios.get(`admin/get-admin/${id}`);
  return response.data;
}

export const updateAdmin = async (id, data) => {
  const response = await axios.put(`admin/update-admin/${id}`, data, { headers: { "Content-Type": "appliction/json" } });
  return response.data;
}

export const updateAdminPass = async (id, data) => {
  const response = await axios.patch(`admin/update-password/${id}`, data, { headers: { "Content-Type": "appliction/json" } });
  return response.data;
}
// Manage Admin Profile End

// Get Count Start
export const getCount = async () => {
  const response = await axios.get(`admin/get-counts`);
  return response.data;
}
// Get Count End

// Manage Users Start
export const getUsers = async () => {
  // const config = {
  //   headers: {
  //     // Authorization: 'Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzIiwianRpIjoiYmM2ZWUwNWQzYmNlNTVlNjI0OTM4NjMxZDAwNTBiYmI0M2MzNDVjMzk0OGY1NmFmOTU3YjUwZmM4MWRiNmY4MGUzMmUwYWI0NjBlODkyMzIiLCJpYXQiOjE2OTA2NDI5NzQuMTgzNzc1LCJuYmYiOjE2OTA2NDI5NzQuMTgzNzc4LCJleHAiOjE3MjIyNjUzNzQuMTcxNjE4LCJzdWIiOiIyIiwic2NvcGVzIjpbXX0.sPFBkfrvBAKtaswHSadEdAnmgkK3FhvJPxcyLcxCpyZ67SQ6Nzs0z3u9jhdYQZGfVplx-7ScCAcb4OlOoReFne6R56YKGYZ7ON9BF_7Wch45iNxRSxDet2D_AIco0zKfx7Vsl3TgZdzI5QchP44XS_jSAobrM0AaTlWhia9szZZb96GsCABo_o16uecdiCGf7fx2EzUa_svh011yODlKmQyg5ltweGAtsiT09znClrIDSAkmDHQS9aFDSY1rjEKT28Wqd2FIuN59HUbVMpNTWkJ0psEkpSA0uw7yLBqgaExBm8zecu-rXwvHVnfhyopQOBqa7ZHwUtHMuJotAM674xan6RKVqDqpl4W0cH6AOg_svLGaYLACGbuplQC-Hcd0mgoTNPeRyaEpx7iSbDZjgMqWP2t47x8qmOqdcxjDfnngBtprOpvQmW26g0wRjbq5tL9z4C7y0NrjAl5S1e3MdULTsbkke2jQ2GhrKxj1xpak8oZ9ELCgSngEyv4fvtM7QoZI6GqLGGuqFnS1ogRDDIp4ILFBKXduSrBAZCUt41ERg8wMf8T5nUnPbUVDb_Lv4bo9RmWy_anoMwUaJHrNzcqn2EBejg9yMBKx_qFuzS_OuRLs6gqvwqSuhRPKGvT9qdnkDQ_nIdvp5vWo6jKZOtKQw8XmrNvuqrAwEv79640',
  //     // 'Content-Type': 'application/x-www-form-urlencoded',
  //     // 'Content-Type': 'multipart/form-data',
  //     'Content-type': 'application/json; charset=UTF-8'
  //   }
  // }
  const response = await axios.get(`get-users`);
  return response.data;
}

export const getSingleUser = async (id) => {
  const response = await axios.get(`get-user/${id}`);
  return response.data;
}

export const updateUser = async (id, data) => {
  let config = {
    method: 'post',
    url: `update-user/${id}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: { _method: 'PUT', ...data }
  };
  const response = await axios.request(config);
  return response.data;
}

export const updateUserStatus = async (data, id) => {
  let config = {
    method: 'post',
    url: `update-user-status/${id}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: { _method: 'PATCH', ...data }
  };
  const response = await axios.request(config);
  return response.data;
}

export const getSinglePayament = async (id) => {
  const response = await axios.get(`admin/get-payment/${id}`);
  return response.data;
}

export const sendOTP = async (data) => {
  let config = {
    method: 'post',
    url: `user/send-otp`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  };
  const response = await axios.request(config);
  return response?.data;
};

export const existUserSendOTP = async (data) => {
  const response = await axios.post(`user/login`, data);
  return response?.data;
};

export const createAccount = async (data) => {
  let config = {
    method: 'post',
    url: `user/create`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  };
  const response = await axios.request(config);
  return response?.data;
};
// Manage Users End

// Manage Booking & Payment Start
export const createBookings = async (data) => {
  let config = {
    method: 'post',
    url: `admin/create-booking`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  };
  const response = await axios.request(config);
  return response.data;
}

export const createPayment = async (data) => {
  let config = {
    method: 'post',
    url: `admin/create-payment`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  };
  const response = await axios.request(config);
  return response.data;
}

export const getBookings = async (data) => {
  let { CourtID, DateFrom, DateTo, UserID } = data;
  const url = `admin/get-booking?CourtID=${CourtID}&DateFrom=${DateFrom}&DateTo=${DateTo}&UserID=${UserID}`;
  const response = await axios.get(url);
  return response.data;
}
// Manage Booking & Payment End

// Get Price Start
export const getPrice = async (data) => {
  let { BKStart_time, BKEnd_Time, CourtId } = data;
  let config = {
    method: 'get',
    url: `admin/get-price?BKStart_time=${BKStart_time}&BKEnd_Time=${BKEnd_Time}&CourtId=${CourtId}`,
  };
  const response = await axios.request(config);
  return response.data;
}
// Get Price End

// Manage Court Start
export const createCourt = async (data) => {
  let config = {
    method: 'post',
    url: `admin/create-court`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: data
  };
  const response = await axios.request(config);
  return response.data;
}

export const getCourts = async () => {
  const response = await axios.get(`admin/get-courts`);
  return response?.data;
};

export const getSingleCourt = async (id) => {
  const response = await axios.get(`admin/get-court/${id}`);
  return response?.data;
};

export const updateCourt = async (data, id) => {
  let config = {
    method: 'post',
    url: `admin/update-court/${id}`,
    headers: { 'Content-Type': 'multipart/form-data' },
    data: data
  };
  const response = await axios.request(config);
  return response.data;
};

export const updateCourtStatus = async (data, id) => {
  let config = {
    method: 'post',
    url: `admin/update-court-status/${id}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: { _method: 'PATCH', ...data }
  };
  const response = await axios.request(config);
  return response.data;
}

export const deleteCourt = async (id) => {
  let config = {
    method: 'post',
    url: `admin/remove-court/${id}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: { _method: 'DELETE' }
  };
  const response = await axios.request(config);
  return response.data;
}
// Manage Court End

// Manage Service Start
export const createService = async (data) => {
  const response = await axios.post(`admin/create-service`, data);
  return response.data;
}

export const getServices = async () => {
  let config = { method: 'get', url: `admin/get-services` };
  const response = await axios.request(config);
  return response.data;
}

export const getSingleServices = async (id) => {
  const response = await axios.get(`admin/get-service/${id}`);
  return response.data;
}

export const updateService = async (data, id) => {
  const response = await axios.post(`admin/update-service/${id}`, data, { headers: { "Content-Type": "appliction/json" } });
  return response.data;
}

export const deleteService = async (id) => {
  let config = {
    method: 'post',
    url: `admin/remove-service/${id}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: { _method: 'DELETE' }
  };
  const response = await axios.request(config);
  return response.data;
}
// Manage Service End

// Manage Time Slots Start
export const getSlots = async () => {
  const response = await axios.get(`admin/get-slots`);
  return response.data;
}
// Manage Time Slots End

// Manage Sports End
export const createSport = async (data) => {
  const response = await axios.post(`admin/create-sport`, data);
  return response.data;
}

export const getSports = async () => {
  const response = await axios.get(`admin/get-sports`);
  return response?.data;
};

export const getSingleSport = async (id) => {
  const response = await axios.get(`admin/get-sport/${id}`);
  return response.data;
}

export const updateSport = async (data, id) => {
  const response = await axios.post(`admin/update-sport/${id}`, data);
  return response.data;
}

export const deleteSport = async (id) => {
  let config = {
    method: 'post',
    url: `admin/remove-sport/${id}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: { _method: 'DELETE' }
  };
  const response = await axios.request(config);
  return response.data;
}
// Manage Sports End

// Local JSON Start
export const localJSON = async () => {
  const response = await ax.get(process.env.PUBLIC_URL + 'data.json');
  return response.data.data;
}
// Local JSON End

// Pin Code Start
export const pinCode = async (pc) => {
  const response = await ax.get(`https://api.postalpincode.in/pincode/${pc}`);
  return response.data;
}
// Pin Code End