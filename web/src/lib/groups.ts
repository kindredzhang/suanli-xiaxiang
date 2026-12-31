/**
 * 算力下乡官方群聊配置。
 * 官网「加入群聊」页（#join）和首页底部卡片都从这里读；群号 / 二维码 / 有效期变了只改这里。
 * 抖音群二维码有有效期（截图里写着 2027-01-06 到期），过期后页面会提示直接搜索群号进群。
 */
export interface ChatGroup {
  /** 平台名，同时用作卡片标签 */
  platform: "抖音" | "QQ";
  /** 卡片上显示的群名 */
  name: string;
  /** 群号，可复制 */
  number: string;
  /** 二维码图片（public/images 下的路径） */
  qr: string;
  /** 二维码图片说明（无障碍用） */
  qrAlt: string;
  /** 怎么加入的文字说明 */
  howto: string;
  /** 二维码有效期（ISO 日期，含当天）；没有有效期就不填 */
  expiresAt?: string;
  /** 群号怎么搜（过期提示用） */
  searchHint: string;
}

export const OFFICIAL_GROUPS: ChatGroup[] = [
  {
    platform: "抖音",
    name: "算力下乡服务区",
    number: "699419410852",
    qr: "/images/douyin-group.png",
    qrAlt: "算力下乡服务区抖音群二维码",
    howto: "打开抖音 → 搜索页扫一扫；也可以直接搜索群号。",
    expiresAt: "2027-01-06",
    searchHint: "打开抖音搜索群号 699419410852，或私信小白龙 Mars 要新码。",
  },
  {
    platform: "QQ",
    name: "算力下乡服务区",
    number: "1129781756",
    qr: "/images/qq-group.png",
    qrAlt: "算力下乡服务区 QQ 群二维码",
    howto: "打开 QQ → 扫一扫；也可以搜索群号申请加入。",
    searchHint: "打开 QQ 搜索群号 1129781756。",
  },
];

/** 二维码是否已过期（按北京时间当天结束算） */
export function isGroupQrExpired(group: ChatGroup, now: Date = new Date()): boolean {
  if (!group.expiresAt) return false;
  const end = new Date(`${group.expiresAt}T23:59:59.999+08:00`).getTime();
  return now.getTime() > end;
}

/** 「2027-01-06」→「2027 年 1 月 6 日」 */
export function formatExpiry(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return iso;
  return `${Number(m[1])} 年 ${Number(m[2])} 月 ${Number(m[3])} 日`;
}
