import { api } from "./index";
const API_HOST="n75ctujdg6.re.qweatherapi.com";

/**
 * 获取指定城市的天气预报
 * @param location 城市名称或行政区划代码
 * @returns 天气预报数据
 */
interface DailyForecast {
  fxDate: string;        // 日期，如 "2021-12-16"
  sunrise?: string;
  sunset?: string;
  moonrise?: string;
  moonset?: string;
  tempMax: string;
  tempMin: string;
  iconDay: string;
  textDay: string;
  iconNight: string;
  textNight: string;
  wind360Day: string;
  windDirDay: string;
  windScaleDay: string;
  windSpeedDay: string;
  wind360Night: string;
  windDirNight: string;
  windScaleNight: string;
  windSpeedNight: string;
  humidity: string;
  precip: string;
  pressure: string;
  // 根据文档还可能包含以下字段
  dew?: string;
  uvIndex?: string;
  vis?: string;
}

/** * 获取指定城市的天气预报
 * @param data 天气预报请求数据 DailyForecast类型
 * @returns 天气预报数据
 */
interface DailyForecastResponse {
  code: string;
  updateTime: string;
  fxLink: string;
  daily: DailyForecast[];
}
interface DailyForecastRequest {
    days: '3d' | '7d' | '10d' | '15d'| '30d'; // 可选，默认为 '3d'
    location: string; // 必填
    lang?: string; // 可选，默认为 'zh_cn'
    unit?: string; // 可选，数据单位设置，可选值包括unit=m（公制单位，默认）和unit=i（英制单位）。更多选项和说明参考度量衡单位。
}
export const getDailyForecast = async (
  data: DailyForecastRequest
): Promise<DailyForecastResponse> => {
    const response = await api.authGet<DailyForecastResponse>(
        `https://${API_HOST}/v7/weather/${data.days}`,
        {
            location: data.location,
            lang: data.lang,
            unit: data.unit,
        }
    );
    return response;
};