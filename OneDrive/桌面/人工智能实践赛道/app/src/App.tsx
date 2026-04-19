import { useEffect, Suspense, lazy } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoginForm from './components/LoginForm';
import PerformanceMonitor from './components/PerformanceMonitor';
import useAppStore from './store/useAppStore';
import authService from './services/authService';
import './i18n';

// 懒加载组件
const Dashboard = lazy(() => import('./sections/Dashboard'));
const TerrainView = lazy(() => import('./sections/TerrainView'));
const PanelLayout = lazy(() => import('./sections/PanelLayout'));
const EquipmentView = lazy(() => import('./sections/EquipmentView'));
const CableRouting = lazy(() => import('./sections/CableRouting'));
const CostAnalysis = lazy(() => import('./sections/CostAnalysis'));
const CostPrediction = lazy(() => import('./sections/CostPrediction'));
const EcoImpact = lazy(() => import('./sections/EcoImpact'));
const Monitoring = lazy(() => import('./sections/Monitoring'));
const PowerAnalysis = lazy(() => import('./sections/PowerAnalysis'));
const AlgorithmPerformance = lazy(() => import('./sections/AlgorithmPerformance'));
const SiteSelection = lazy(() => import('./sections/SiteSelection'));
const PowerSystemSimulation = lazy(() => import('./sections/PowerSystemSimulation'));
const InstanceManager = lazy(() => import('./sections/InstanceManager'));
const Settings = lazy(() => import('./sections/Settings'));
const OptimizationDemo = lazy(() => import('./sections/OptimizationDemo(2)'));
const SystemIntroduction = lazy(() => import('./sections/SystemIntroduction'));

const sectionTitles: Record<string, string> = {
  instances: '算例管理',
  dashboard: '系统概览',
  introduction: '系统介绍',
  siteSelection: '智能选址系统',
  terrain: '山地地形可视化',
  panels: '光伏面板布局规划',
  equipment: '电气设备选址',
  cables: '电缆路由规划',
  power: '电力损耗分析与优化',
  powerSimulation: '电力系统仿真',
  cost: '成本效益分析',
  costPrediction: '成本预测模型',
  eco: '生态影响评估',
  monitoring: '运维监控中心',
  algorithm: '算法性能分析',
  optimization: '优化演示',
  settings: '系统设置',
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const { 
    isAuthenticated, 
    activeSection, 
    sidebarOpen, 
    theme,
    setIsAuthenticated, 
    setUser, 
    setActiveSection, 
    setSidebarOpen
  } = useAppStore();
  
  // 检查用户是否已登录
  useEffect(() => {
    const checkAuth = () => {
      if (authService.isAuthenticated()) {
        const currentUser = authService.getCurrentUser();
        setIsAuthenticated(true);
        setUser(currentUser);
      }
    };
    
    checkAuth();
  }, [setIsAuthenticated, setUser]);
  
  // 处理URL路径变化
  useEffect(() => {
    const pathToSection: Record<string, string> = {
      '/': 'dashboard',
      '/dashboard': 'dashboard',
      '/introduction': 'introduction',
      '/site-selection': 'siteSelection',
      '/terrain': 'terrain',
      '/panels': 'panels',
      '/equipment': 'equipment',
      '/cables': 'cables',
      '/power': 'power',
      '/power-simulation': 'powerSimulation',
      '/cost': 'cost',
      '/cost-prediction': 'costPrediction',
      '/eco': 'eco',
      '/monitoring': 'monitoring',
      '/algorithm': 'algorithm',
      '/optimization': 'optimization',
      '/settings': 'settings',
      '/instances': 'instances'
    };
    
    const path = location.pathname;
    const targetSection = pathToSection[path];
    
    // 只有当目标section存在且与当前不同时才更新
    if (targetSection && targetSection !== activeSection) {
      setActiveSection(targetSection);
    }
  }, [location.pathname, activeSection, setActiveSection]);
  
  const handleLogin = (user: { id: string; email: string; role: 'admin' | 'user'; name: string }) => {
    setIsAuthenticated(true);
    setUser(user);
  };
  
  const handleLogout = () => {
    authService.logout();
    setIsAuthenticated(false);
    setUser(null);
  };
  
  const renderSection = () => {
    switch (activeSection) {
      case 'instances':
        return <InstanceManager />;
      case 'dashboard':
        return <Dashboard />;
      case 'introduction':
        return <SystemIntroduction />;
      case 'siteSelection':
        return <SiteSelection />;
      case 'terrain':
        return (
          <div className="h-[calc(100vh-64px)]">
            <TerrainView />
          </div>
        );
      case 'panels':
        return <PanelLayout />;
      case 'equipment':
        return <EquipmentView />;
      case 'cables':
        return <CableRouting />;
      case 'power':
        return <PowerAnalysis />;
      case 'powerSimulation':
        return <PowerSystemSimulation />;
      case 'cost':
        return <CostAnalysis />;
      case 'costPrediction':
        return <CostPrediction />;
      case 'eco':
        return <EcoImpact />;
      case 'monitoring':
        return <Monitoring />;
      case 'algorithm':
        return <AlgorithmPerformance />;
      case 'optimization':
        return <OptimizationDemo />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };
  
  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }
  
  return (
    <div className={`flex h-screen ${theme === 'dark' ? 'bg-[#0a0f1a] grid-pattern' : 'bg-[#f8fafc]'}`}>
      {/* Sidebar */}
      <div className={`fixed lg:relative inset-y-0 left-0 z-20 transition-all duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="mountain-pv-sidebar h-full">
          <Sidebar 
            activeSection={activeSection} 
            onSectionChange={setActiveSection} 
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onLogout={handleLogout}
          />
        </div>
      </div>
      
      {/* Main Content */}
      <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ${sidebarOpen ? 'lg:ml-0' : 'lg:ml-0'}`}>
        <Header 
          title={sectionTitles[activeSection]} 
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
        />
        
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="min-h-full"
            >
              <Suspense fallback={
                <div className="flex items-center justify-center h-[80vh]">
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 border-4 border-t-cyan-400 border-r-cyan-400 border-b-cyan-400 border-l-transparent rounded-full mx-auto mb-6"
                    ></motion.div>
                    <motion.p 
                      className="text-gray-400 text-lg"
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      加载中...
                    </motion.p>
                    <motion.div 
                      className="w-48 h-1 bg-white/10 rounded-full mt-4 mx-auto"
                    >
                      <motion.div 
                        className="h-1 bg-gradient-to-r from-cyan-400 to-emerald-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2, repeat: Infinity, repeatType: "loop" }}
                      ></motion.div>
                    </motion.div>
                  </div>
                </div>
              }>
                {renderSection()}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Performance Monitor */}
      <div className="hidden md:block">
        <PerformanceMonitor />
      </div>
    </div>
  );
}

export default App;
