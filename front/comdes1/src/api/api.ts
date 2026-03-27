import axios, {type AxiosResponse} from 'axios';
import { type Article, ArticleType, type ProvinceScore, type Student, type GradeScore, type PageDTO } from '@/types/type';
import type { Result } from '@/types/type';





// API 基础 URL
const baseURL = 'http://localhost:8083';


export function getStudentInfo(studentId: number): Promise<AxiosResponse<Result<Student>>> {
  console.log(baseURL);
  return axios.get<Result<Student>>(`${baseURL}/data/st_detail/${studentId}`);
}

/**
 * 获取文章列表
 * @param type 文章类型 - 抑郁或焦虑
 * @returns 文章数组的Promise
 */
export async function getArticles(type: ArticleType): Promise<Article[]> {
  try {
    const response = await axios({
      url: `${baseURL}/article/aa`,
      method: 'get',
      params: { type }
    });
    
    // 将后端数据结构映射到前端Article接口
    return response.data.data.map((item: any) => ({
      title: item.title,
      description: item.description,
      published: item.published,
      url: item.url,
      articleType: item.article_type
    }));
  } catch (error) {
    console.error('获取文章失败:', error);
    return []; // 返回空数组作为默认值
  }
}

export async function getTeacherInfo(username:string,password : string): Promise<any> {
  try {
    const response = await axios({
      url: `${baseURL}/teacher/login`,
      method: 'get',
      params: {username, password}
    });

    if (response.data && response.data.data) {
      return response.data.data;
    }

    return null; // 如果没有数据，返回null
  } catch (error) {
    console.error('获取教师信息失败:', error);
    return null; // 返回null作为默认值
  }
}

/**
 * 获取省份分数数据
 * @returns 省份分数数据数组的Promise
 */
export async function getProvinceScores(): Promise<ProvinceScore[]> {
  try {
    const response = await axios({
      url: `${baseURL}/data/province`,
      method: 'get'
    });

    console.log(response.data.data);
    
    // 确保数据格式匹配ProvinceScore接口
    return response.data.data.map((item: any) => ({
      id: item.id,
      provinceName: item.provinceName,
      averageScore: item.averageScore
    }));
  } catch (error) {
    console.error('获取省份分数数据失败:', error);
    return []; // 返回空数组作为默认值
  }
}

/**
 * 获取年级成绩数据
 * @returns 年级成绩数据数组的Promise
 */
export async function getGradeScores(): Promise<GradeScore[]> {
  try {
    const response = await axios({
      url: `${baseURL}/data/grade`,
      method: 'get'
    });
    return response.data.data;
  } catch (error) {
    console.error('获取年级成绩数据失败:', error);
    return []; // 返回空数组作为默认值
  }
}

/**
 * 获取学生数据，支持分页和模糊搜索
 * @param pageDto 分页参数
 * @param str 搜索字符串
 * @returns 包含学生数据和分页信息的对象
 */
export async function getStudents(pageDto: PageDTO, str: string): Promise<any> {
  try {
    const response = await axios({
      url: `${baseURL}/data/student`,
      method: 'post',
      data: pageDto,
      params: { str }
    });
    
    if (response.data) {
      return {
        data: response.data.result || [],
        total: response.data.total || 0,
        totalPages: response.data.totalPages || 0
      };
    }
    
    return { data: [], total: 0, totalPages: 0 };
  } catch (error) {
    console.error('获取学生数据失败:', error);
    return { data: [], total: 0, totalPages: 0 };
  }
}

/**
 * 获取心理状态分布数据 - 用于饼图展示
 * @returns 包含各心理状态人数的对象
 */
export async function getPsychStatusCounts(): Promise<any> {
  try {
    const response = await axios({
      url: `${baseURL}/data/rate`,
      method: 'get'
    });
    
    if (response.data && response.data.data) {
      return response.data.data;
    }
    
    // 如果没有数据，返回默认值
    return { 
      offline: 0, 
      normal: 0, 
      warning: 0, 
      moderate: 0, 
      error: 0 
    };
  } catch (error) {
    console.error('获取心理状态分布数据失败:', error);
    return { 
      offline: 0, 
      normal: 0, 
      warning: 0, 
      moderate: 0, 
      error: 0 
    };
  }
}

