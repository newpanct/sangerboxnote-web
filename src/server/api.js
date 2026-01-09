import request from "./network";

// 登录
export const loginApi = (data) => request.postForm("/login", data);

// 退出登录
export const logoutApi = (data) => request.postForm("/logout", data);

// 获取用户列表
export const getUserVisit = (params) => request.get("/getUserVisit", params);

// 全部收藏
export const getUserAllCollect = (params) => request.get("/getUserAllCollect", params);

// 历史记录
export const getUserAllHistory = (params) => request.post("/getUserAllHistory", params);

// 版本
export const getAllVersion = (params) => request.get("/getAllVersion", params);

// 插件反馈
export const sendFeedbackByEmail = (obj) => request.postForm("/sendFeedbackByEmail", obj);
