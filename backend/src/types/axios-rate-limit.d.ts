declare module 'axios-rate-limit' {
  import { AxiosInstance } from 'axios';

  function rateLimit(axiosInstance: AxiosInstance, options: { maxRequests: number; perMilliseconds: number }): AxiosInstance;

  export = rateLimit;
}
