export interface Article {
  title: string;
  description: string;
  published: string;
  url: string;
  articleType:string;
}

export interface Student {
  studentId: number;
  name: string;
  sex: number;
  address: string;
  phone: string;
  className: string;
  tags: string[];
  sdsScore: number;
}

export interface ProvinceScore {
  id: number;
  provinceName: string;
  averageScore: number;
}

export interface GradeScore{
    id: number;
    time:number;
    grade:string;
    score:number;
}

export interface teacherLogin{
    account:string;
    pwd:string;
}

export interface teacherInfo{
    account:string;
    name:string;
    pwd:string;
    title:string;
    email:string;
    phone:string;
}

export interface PageDTO {
    pageNum:number;
    pageSize:number;
    id:number;
}

export enum ArticleType {
  DEPRESSION = '抑郁',
  ANXIETY = '焦虑'
}

// 心理状态分布数据接口
export interface PsychStatusCount {
  offline: number;
  normal: number;
  warning: number;
  moderate: number;
  error: number;
}
export interface Result<T> {
    code: number;
    data: T;
    msg: string | null;
}