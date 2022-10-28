import axios from 'axios';
import { language } from 'configs/translations';
import { encrypt, decrypt } from 'configs/utils';

// Default API will be your root
const TIMEOUT = 20000;
const HEADERS = {
  'Api-Version': '1.0.0',
  'x-api-key': 'cwcLz4ywd85KXeRT3menxVJrWCTJjn37HrU2Z5tbN6yYzhtBSA4EEapmXqMDLvgnQah7uyd2feUfRFqQUkSkRQLsPBVp6cQQ4PggN9Ft7fEcaS28656TnGNkwCQTe7y',
  'Accept-Language': language,
  // responseType: 'application/json',
  'Content-Type': 'application/json',
  // Accept: 'application/json',
};
const Authorization = () => window.localStorage.getItem('token');
const refreshAuthorization = () => window.localStorage.getItem('refreshToken');

class ApiService {
  constructor({ baseURL, timeout = TIMEOUT, headers = HEADERS, auth, apiCall }) {
    const client = axios.create({
      baseURL,
      timeout,
      headers,
      auth,
    });

    if (apiCall === 'normalCall') {
      client.interceptors.request.use(
        config => {
          if (Authorization()) {
            config.headers.Authorization = 'Bearer ' + Authorization();
          }

          return config;
        },
        async error => {
          return Promise.reject(error);
        }
      );
    }
    if (apiCall === 'refreshCall') {
      client.interceptors.request.use(
        function (config) {
          if (refreshAuthorization()) {
            config.headers.Authorization = 'Bearer ' + refreshAuthorization();
          }
          return config;
        },
        function (error) {
          return Promise.reject(error);
        }
      );
    }

    client.interceptors.response.use(
      res => {
        return res;
      },
      async err => {
        const originalConfig = err.config;
        originalConfig._retry = false;
        return Promise.reject(err);
      }
    );

    this.client = client;
  }

  handleSuccess(response) {
    return response;
  }

  handleError(error) {
    return Promise.reject(error);
  }

  get(path) {
    return this.client.get(path).then(response => JSON.parse(decrypt(response.data)));
  }

  post(path, payload) {
    return this.client.post(path, encrypt(JSON.stringify(payload))).then(response => JSON.parse(decrypt(response.data)));
  }

  imgPost(path, payload) {
    return this.client.post(path, payload).then(response => JSON.parse(decrypt(response.data)));
  }

  put(path, payload) {
    return this.client.put(path, encrypt(JSON.stringify(payload))).then(response => JSON.parse(decrypt(response.data)));
  }

  patch(path, payload) {
    return this.client.patch(path, encrypt(JSON.stringify(payload))).then(response => JSON.parse(decrypt(response.data)));
  }

  delete(path, payload) {
    return this.client
      .delete(path, payload ? { data: encrypt(JSON.stringify(payload)) } : { data: encrypt(JSON.stringify({})) })
      .then(response => JSON.parse(decrypt(response.data)));
  }
}

export default ApiService;
