import Axios from "../utils/axiosConfig";

export const createEnquiry = async (enquiryData) => {
  const res = await Axios.post(`/enquiries`, enquiryData);
  return res.data;
};
