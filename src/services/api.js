import axios from 'axios';

const AUTH_API = 'https://oro24world.com/api';
const SERVICES_API = 'https://o24living.com/api/public/Services';

export const loginUser = async (emailValue, passwordValue) => {
  const response = await axios.post(
    `${AUTH_API}/customertoken/withoutOTP`,
    {
      email: emailValue,
      password: passwordValue,
      IPAddress: "",
      Version: "",
      Platform: ""
    },
    {
      headers: {
        'X-App-Id': 'KYCTY',
        'Content-Type': 'application/json'
      }
    }
  );
  return response.data;
};

export const getCategories = async () => {
  const response = await axios.get(`${SERVICES_API}/GetServiceMaster`);
  return response.data;
};

export const getServicesByCategory = async (serviceMasterId, pageNumber = 1, pageSize = 10) => {
  const response = await axios.post(`${SERVICES_API}/GetMasterServices`, {
    ServiceMasterID: serviceMasterId,
    PageNumber: pageNumber,
    PageSize: pageSize
  });
  return response.data;
};

export const getServiceDetails = async (serviceId) => {
  const response = await axios.post(`${SERVICES_API}/GetServiceDetails`, {
    ServiceID: serviceId
  });
  return response.data;
};

