import axios, { type AxiosInstance } from "axios";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: "",
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      const token =
        "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJodHRwOi8vdGVzdC1hcGkuZGV2bW9zdC5ydS9sb2dpbiIsImlhdCI6MTc0MzQ5MjI0NSwiZXhwIjoxNzc1MDI4MjQ1LCJuYmYiOjE3NDM0OTIyNDUsImp0aSI6InpTelVoRUpSRVlrSW83MHIiLCJzdWIiOiIyMDk0NjgiLCJwcnYiOiI0MWVmYjdiYWQ3ZjZmNjMyZTI0MDViZDNhNzkzYjhhNmJkZWM2Nzc3In0.Dwtw3W2wsOZf3GNMxOdoHF-m6-kng3nfwCjYFsfocDg"; //await AsyncStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.log("Error fetching token", error);
    }
    return config;
  },
  async (error) => {
    return await Promise.reject(error);
  },
);

export default axiosInstance;
