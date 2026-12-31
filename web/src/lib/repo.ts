/**
 * 算力下乡主仓库（小白龙 Mars 发起）的地址与入口。
 * 求助墙的求助数据来自主仓库的 `[求助]` Issue；发起求助、认领、评论、进度更新、贡献登记都在主仓库完成。
 */
export const MAIN_REPO = "wanhenger/suanli-xiaxiang";
export const MAIN_REPO_URL = `https://github.com/${MAIN_REPO}`;
export const CLAIM_BOARD_URL = `${MAIN_REPO_URL}/blob/main/${encodeURIComponent("认领看板.md")}`;
export const MAIN_REPO_WEB_URL = `${MAIN_REPO_URL}/tree/main/web`;
/** 发起求助：主仓库的项目求助表单 */
export const HELP_FORM_URL = `${MAIN_REPO_URL}/issues/new?template=project-help.yml`;
/** 登记贡献：主仓库的贡献登记表 */
export const CONTRIBUTION_FORM_URL = `${MAIN_REPO_URL}/issues/new?template=contribution.yml`;
/** 全体贡献汇总 */
export const CONTRIBUTIONS_URL = `${MAIN_REPO_URL}/blob/main/${encodeURIComponent("贡献成果汇总.md")}`;
/** 志愿者荣誉墙 */
export const HONOR_WALL_URL = `${MAIN_REPO_URL}/blob/main/${encodeURIComponent("志愿者荣誉墙.md")}`;
/** 官方网站线上地址 */
export const SITE_URL = "https://mutualgrid.online";
