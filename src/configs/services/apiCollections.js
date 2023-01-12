import ApiService from '.';

const BASE_URL = () => {
  if (process.env.REACT_APP_ENV === 'development') return process.env.REACT_APP_BASE_URL_DEVELOPMENT;
  else if (process.env.REACT_APP_ENV === 'staging') return process.env.REACT_APP_BASE_URL_STAGING;
  else if (process.env.REACT_APP_ENV === 'production') return process.env.REACT_APP_BASE_URL_PRODUCTION;
};

const FILE_BASE_URL = () => {
  if (process.env.REACT_APP_ENV === 'development') return process.env.REACT_APP_FILES_DEVELOPMENT_BASE_URL;
  else if (process.env.REACT_APP_ENV === 'staging') return process.env.REACT_APP_FILES_STAGING_BASE_URL;
  else if (process.env.REACT_APP_ENV === 'production') return process.env.REACT_APP_FILES_PRODUCTION_BASE_URL;
};

const client = new ApiService({ baseURL: BASE_URL(), apiCall: 'normalCall' });
const client1 = new ApiService({ baseURL: BASE_URL(), apiCall: 'videoStreamCall' });
const ApiCollections = {
  // *********** Auth Module ********
  login: params => client.post('auth/login', params),
  signInVerify: params => client.post('auth/verify-email', params),
  singOut: params => client.get('auth/logout', params),
  createDepartment: params => client.imgPost(`super-admin/department/save`, params),
  listDepartment: params =>
    client.get(`super-admin/department/list?page=${params.skip}&limit=${params.limit}&companyId=${params.companyId}&dname=${params.keyword}`),
  getOneDepartment: params => client.get(`super-admin/department/${params.id}`, params),
  editDepartment: params => client.imgPut(`super-admin/department/modify/${params.id}`, params.data),
  deleteDepartment: params => client.delete(`super-admin/department/remove/${params.id}`),
  listAllDepartment: params => client.get(`super-admin/department-list/${params.id}`, params),
  listAllCompany: params => client.get(`super-admin/department/company-list`, params),
  createCompany: params => client.imgPost(`super-admin/company/save`, params),
  uploadCompImg: params => client.imgPost(`super-admin/company/upload-logo`, params),
  listCompany: params => client.get(`super-admin/company/list?page=${params.skip}&limit=${params.limit}&cname=${encodeURIComponent(params.keyword)}`),
  getOneCompany: params => client.get(`super-admin/company/${params.id}`, params),
  editCompany: params => client.imgPut(`super-admin/company/modify/${params.id}`, params.data),
  deleteCompany: params => client.delete(`super-admin/company/remove/${params.id}`),
  createContact: params => client.imgPost(`super-admin/contact-support/save`, params),
  listContact: params => client.get(`super-admin/contact-support/list`, params),
  getOneContact: params => client.get(`super-admin/contact-support/${params.id}`, params),
  editContact: params => client.imgPut(`super-admin/contact-support/modify/${params.id}`, params.data),
  deleteContact: params => client.delete(`super-admin/contact-support/remove/${params.id}`),
  createAdmin: params => client.imgPost(`super-admin/admin/save`, params),
  listAdmin: params => client.get(`super-admin/admin/list?page=${params.skip}&limit=${params.limit}&company=${params.keyword}`, params),
  getOneAdmin: params => client.get(`super-admin/admin/${params.id}`, params),
  editAdmin: params => client.imgPut(`super-admin/admin/modify/${params.id}`, params.data),
  deleteAdmin: params => client.delete(`super-admin/admin/remove/${params.id}`),
  uploadVideo: params => client1.imgPost(`super-admin/videos/stream-upload?ext=mp4`, params),
  createVideo: params => client.imgPost(`super-admin/video/save`, params),
  listVideo: params =>
    client.get(`super-admin/video/list?page=${params.skip}&limit=${params.limit}&title=${params.keyword}&companyId=${params.companyId}`, params),
  getOneVideo: params => client.get(`super-admin/video/${params.id}`, params),
  editVideo: params => client.imgPut(`super-admin/video/modify/${params.id}`, params.data),
  deleteVideo: params => client.delete(`super-admin/video/remove/${params.id}`),
  getAllReport: params => client.get(`super-admin/contact/feedback/list?page=${params.skip}&limit=${params.limit}`, params),
  createAccess: params => client.imgPost(`super-admin/access-code/save`, params),
  listAccess: params => client.get(`super-admin/access-code/list?page=${params.skip}&limit=${params.limit}&cname=${params.keyword}`, params),
  getOneAccess: params => client.get(`super-admin/access-code/${params.id}`, params),
  editAccess: params => client.imgPut(`super-admin/access-code/append/${params.id}`, params.data),
  uploadFileArticle: params => client.imgPost(`super-admin/article/upload`, params),
  createArticle: params => client.imgPost(`super-admin/article/save`, params),
  listArticle: params => client.get(`super-admin/article/list?page=${params.skip}&limit=${params.limit}&title=${params.keyword}`, params),
  getOneArticle: params => client.get(`super-admin/article/${params.id}`, params),
  editArticle: params => client.imgPut(`super-admin/article/modify/${params.id}`, params.data),
  deleteArticle: params => client.delete(`super-admin/article/remove/${params.id}`),
  createWebinar: params => client.imgPost(`super-admin/webinar/save`, params),
  listWebinar: params => client.get(`super-admin/webinar/list?page=${params.skip}&limit=${params.limit}&title=${params.keyword}`, params),
  getOneWebinar: params => client.get(`super-admin/webinar/${params.id}`, params),
  editWebinar: params => client.imgPut(`super-admin/webinar/modify/${params.id}`, params.data),
  deleteWebinar: params => client.delete(`super-admin/webinar/remove/${params.id}`),
  uploadImgWeb: params => client.imgPost(`super-admin/webinar/screen-shot`, params),
  listAllUsersDept: params => client.get(`admin/user/department`, params),
  createUser: params => client.imgPost(`admin/user/save`, params),
  listUser: params => client.get(`admin/user/list?page=${params.skip}&limit=${params.limit}&departmentId=${params.departmentId}`, params),
  getOneUser: params => client.get(`admin/user/${params.id}`, params),
  editUser: params => client.imgPut(`admin/user/modify/${params.id}`, params.data),
  deleteUser: params => client.delete(`admin/user/remove/${params.id}`),
  logoutUser: params => client.imgPut(`admin/user/log-out/${params.id}`, params),
  createChallenge: params => client.imgPost(`super-admin/challenge/create`, params),
  getChallengeslist: params => client.get(`super-admin/challenge/list`, params),
  getOneChallenge: params => client.get(`super-admin/challenge/${params.id}`, params),
  editChallenge: params => client.imgPut(`super-admin/challenge/modify/${params.id}`, params.data),
  likeWeblist: params => client.get(`super-admin/likes/webinar?page=${params.skip}&limit=${params.limit}&title=${params.keyword}`, params),
  getActiveCodelist: params =>
    client.get(
      `super-admin/active-code/list?page=${params.skip}&limit=${params.limit}&company=${params.companyId}&department=${params.departmentId}`,
      params
    ),
  getVideoViewlist: params => client.get(`super-admin/videos/total-views?page=${params.skip}&limit=${params.limit}`, params),
  exportCodes: params => client.get(`super-admin/export/access-codes/${params.id}`, params),
  importCodes: params => client.imgPost(`admin/import/user-details`, params),
  getOverviewlist: params => client.get(`super-admin/dashboard-overview`, params),
  forgetPassword: params => client.imgPost(`auth/admin/forgot-password`, params),
};

export { FILE_BASE_URL };
export default ApiCollections;
