import request from "./network";

// 登录
export const loginApi = (data) => request.postForm("/login", data);

// 退出登录
export const logoutApi = (data) => request.postForm("/logout", data);

// 获取用户列表
export const getUserVisit = (params) => request.get("/getUserVisit", params);

// 全部收藏
export const getUserAllCollect = () => request.get("/getUserAllCollect", );

// 历史记录
export const getUserAllHistory = () => request.post("/getUserAllHistory", );

// 删除收藏
export const collectJournal = (params) => request.postForm("/collectJournal", params);

// 删除历史记录
export const delIndividual = (params) => request.post("/delIndividual", params);

// 版本
export const getAllVersion = () => request.get("/getAllVersion", );

// 插件反馈
export const sendFeedbackByEmail = (params) => request.postForm("/sendFeedbackByEmail", params);
