import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { teacherInfo } from '@/types/type';
import { getTeacherInfo } from '@/api/api.ts';
export const useTeacherStore = defineStore('teacher', () => {
  // 教师信息state
  const teacherInfo = ref<teacherInfo>({
    account: '',
    name: '',
    pwd: '',
    title: '',
    email: '',
    phone: ''
  });
  
  // token状态
  const token = ref('');
  
  // 登录状态
  const isLoggedIn = computed(() => !!token.value);
  
  // 添加selectedTestData状态，用于保存选中的测试数据
  const selectedTestData = ref(null);
  
  // 硬编码的教师数据 (静态登录数据)
  const staticTeachers = [
    {
      account: 'admin',
      pwd: 'admin123',
      name: '张老师',
      title: '系统管理员',
      email: 'admin@school.edu',
      phone: '13800138000'
    },
    {
      account: 'teacher',
      pwd: '123456',
      name: '李老师',
      title: '心理老师',
      email: 'teacher@school.edu',
      phone: '13900139000'
    }
  ];
  
  // 初始化从localStorage读取token
  const initializeStore = () => {
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      token.value = savedToken;
    }
    
    const savedTeacherInfo = localStorage.getItem('teacherInfo');
    if (savedTeacherInfo) {
      try {
        teacherInfo.value = JSON.parse(savedTeacherInfo);
      } catch (e) {
        console.error('Failed to parse teacher info from localStorage');
      }
    }
  };
  
  // 设置教师信息和token
  const setTeacher = (teacher: teacherInfo, newToken: string) => {
    teacherInfo.value = teacher;
    token.value = newToken;
    
    // 保存到localStorage
    localStorage.setItem('token', newToken);
    localStorage.setItem('teacherInfo', JSON.stringify(teacher));
  };
  
  // 执行登录操作 - 静态登录
  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      console.log('尝试登录:', username);
      
      // 查找用户

      const foundTeacher =await getTeacherInfo(username, password);
      
      if (foundTeacher) {
        console.log('登录成功:', foundTeacher);
        
        // 生成一个简单的token (实际项目中应该更复杂)
        const fakeToken = `token_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;
        
        // 设置教师信息和token
        setTeacher(foundTeacher, fakeToken);
        return true;
      } else {
        console.error('登录失败: 用户名或密码错误');
        return false;
      }
    } catch (error) {
      console.error('登录过程出错:', error);
      return false;
    }
  };
  
  // 执行退出登录操作
  const logout = () => {
    // 清除教师信息和token
    teacherInfo.value = {
      account: '',
      name: '',
      pwd: '',
      title: '',
      email: '',
      phone: ''
    };
    token.value = '';
    
    // 清除localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('teacherInfo');
  };
  
  // 设置选中的测试数据
  const setSelectedTestData = (data: any) => {
    selectedTestData.value = data;
  };
  
  // 清除数据
  const clearData = () => {
    selectedTestData.value = null;
  };

  return {
    teacherInfo,
    token,
    isLoggedIn,
    selectedTestData,
    initializeStore,
    setTeacher,
    login,
    logout,
    setSelectedTestData,
    clearData
  };
}); 