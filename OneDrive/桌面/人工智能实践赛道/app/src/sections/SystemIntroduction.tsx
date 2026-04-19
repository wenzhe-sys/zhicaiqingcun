import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target,
  Users,
  Lightbulb,
  TrendingDown,
  BarChart3,
  FileText,
  Download,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Building2,
  Calculator,
  LineChart,
  PieChart,
  Shield,
  Zap,
  Globe,
  Sun,
  Mountain,
  DollarSign,
  Clock,
  FileSpreadsheet,
  Presentation,
  Brain,
  Database,
  Network,
  Cog,
  Gauge
} from 'lucide-react';
import useAppStore from '../store/useAppStore';

const SystemIntroduction = () => {
  const { theme } = useAppStore();
  const [expandedSection, setExpandedSection] = useState<string | null>('overview');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const cardClass = theme === 'dark'
    ? 'bg-gray-800/50 backdrop-blur-sm rounded-xl border border-white/10 p-6'
    : 'bg-white rounded-xl border border-gray-200 shadow-sm p-6';

  const cardHover = 'hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10 transition-all duration-300';

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* ===== Hero Section - 讲好系统故事 ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-6"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-emerald-500 rounded-full blur-xl opacity-30 animate-pulse" />
            <div className="relative p-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30">
              <Sun className="w-16 h-16 text-cyan-400" />
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-white"
        >
          山地光伏智能设计系统
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
        >
          为光伏电站设计企业打造的专业智能设计平台
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4 text-sm"
        >
          <span className="px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              智能算法驱动
            </span>
            <span className="px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              数据驱动决策
            </span>
            <span className="px-4 py-2 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
              降低建设成本
            </span>
            <span className="px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
              专业报告输出
            </span>
        </motion.div>
      </motion.div>

      {/* ===== 核心问题：光伏设计企业面临什么挑战？ ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div
          className={`${cardClass} cursor-pointer ${cardHover}`}
          onClick={() => toggleSection('problems')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-red-500/10">
                <Target className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">光伏设计企业面临的核心挑战</h2>
                <p className="text-gray-400 text-sm mt-1">为什么需要一个智能设计系统？</p>
              </div>
            </div>
            {expandedSection === 'problems' ? (
              <ChevronDown className="w-6 h-6 text-gray-400" />
            ) : (
              <ChevronRight className="w-6 h-6 text-gray-400" />
            )}
          </div>

          <AnimatePresence>
            {expandedSection === 'problems' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                  <div className="bg-red-500/5 rounded-lg p-4 border border-red-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-5 h-5 text-red-400" />
                      <h3 className="font-semibold text-white">设计周期长</h3>
                    </div>
                    <p className="text-sm text-gray-400">山地地形复杂，传统方法需要反复现场勘测和人工计算，一个项目设计周期长达2-3个月</p>
                    <p className="text-xs text-red-400 mt-2">痛点：时间成本高，人力投入大</p>
                  </div>

                  <div className="bg-amber-500/5 rounded-lg p-4 border border-amber-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-amber-400" />
                      <h3 className="font-semibold text-white">成本控制难</h3>
                    </div>
                    <p className="text-sm text-gray-400">设备选型、电缆路由、施工方案都需要精细计算，稍有不慎就会造成成本超支</p>
                    <p className="text-xs text-amber-400 mt-2">痛点：预算不可控，利润被压缩</p>
                  </div>

                  <div className="bg-purple-500/5 rounded-lg p-4 border border-purple-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Gauge className="w-5 h-5 text-purple-400" />
                      <h3 className="font-semibold text-white">效率优化难</h3>
                    </div>
                    <p className="text-sm text-gray-400">山坡朝向、阴影遮挡、面板间距等因素众多，人工难以找到最优方案</p>
                    <p className="text-xs text-purple-400 mt-2">痛点：发电效率低，投资回报差</p>
                  </div>

                  <div className="bg-blue-500/5 rounded-lg p-4 border border-blue-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-5 h-5 text-blue-400" />
                      <h3 className="font-semibold text-white">报告撰写繁</h3>
                    </div>
                    <p className="text-sm text-gray-400">可行性报告、技术方案、投资分析需要大量时间整理数据和编写文档</p>
                    <p className="text-xs text-blue-400 mt-2">痛点：文档工作量大，质量难保证</p>
                  </div>

                  <div className="bg-cyan-500/5 rounded-lg p-4 border border-cyan-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-cyan-400" />
                      <h3 className="font-semibold text-white">风险评估难</h3>
                    </div>
                    <p className="text-sm text-gray-400">地质条件、极端天气、设备故障等风险难以量化评估</p>
                    <p className="text-xs text-cyan-400 mt-2">痛点：项目风险不可预测</p>
                  </div>

                  <div className="bg-emerald-500/5 rounded-lg p-4 border border-emerald-500/20">
                    <div className="flex items-center gap-2 mb-2">
                      <Lightbulb className="w-5 h-5 text-emerald-400" />
                      <h3 className="font-semibold text-white">方案对比少</h3>
                    </div>
                    <p className="text-sm text-gray-400">没有量化工具，很难在多个设计方案中做出最优选择</p>
                    <p className="text-xs text-emerald-400 mt-2">痛点：决策缺乏数据支撑</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ===== 我们的解决方案：如何帮助企业 ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div
          className={`${cardClass} cursor-pointer ${cardHover}`}
          onClick={() => toggleSection('solution')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-emerald-500/10">
                <Sparkles className="w-8 h-8 text-emerald-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">我们的解决方案</h2>
                <p className="text-gray-400 text-sm mt-1">系统如何帮助企业解决这些问题？</p>
              </div>
            </div>
            {expandedSection === 'solution' ? (
              <ChevronDown className="w-6 h-6 text-gray-400" />
            ) : (
              <ChevronRight className="w-6 h-6 text-gray-400" />
            )}
          </div>

          <AnimatePresence>
            {expandedSection === 'solution' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-6 mt-6">
                  {/* 核心价值主张 */}
                  <div className="bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 rounded-xl p-6 border border-cyan-500/20">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-cyan-400" />
                      核心价值主张
                    </h3>
                    <p className="text-gray-300 leading-relaxed">
                      将复杂的山地光伏设计问题转化为<strong className="text-cyan-400">标准化算例</strong>，
                      通过<strong className="text-emerald-400">先进算法</strong>快速生成最优设计方案，
                      以<strong className="text-amber-400">可视化方式</strong>呈现设计效果，
                      最终<strong className="text-purple-400">辅助决策</strong>，<strong className="text-rose-400">降低成本</strong>。
                    </p>
                  </div>

                  {/* 数据流转可视化 */}
                  <div className="bg-gray-900/50 rounded-xl p-6 border border-white/5">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Network className="w-5 h-5 text-cyan-400" />
                      数据处理流程
                    </h3>
                    <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
                      <div className="px-4 py-3 bg-blue-500/20 text-blue-400 rounded-lg border border-blue-500/30 flex items-center gap-2">
                        <Database className="w-4 h-4" />
                        工程数据
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-500" />
                      <div className="px-4 py-3 bg-purple-500/20 text-purple-400 rounded-lg border border-purple-500/30 flex items-center gap-2">
                        <Cog className="w-4 h-4" />
                        标准化算例
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-500" />
                      <div className="px-4 py-3 bg-cyan-500/20 text-cyan-400 rounded-lg border border-cyan-500/30 flex items-center gap-2">
                        <Brain className="w-4 h-4" />
                        AI算法优化
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-500" />
                      <div className="px-4 py-3 bg-emerald-500/20 text-emerald-400 rounded-lg border border-emerald-500/30 flex items-center gap-2">
                        <LineChart className="w-4 h-4" />
                        最优方案
                      </div>
                      <ArrowRight className="w-5 h-5 text-gray-500" />
                      <div className="px-4 py-3 bg-amber-500/20 text-amber-400 rounded-lg border border-amber-500/30 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        专业报告
                      </div>
                    </div>
                  </div>

                  {/* 具体如何降低成本 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-emerald-500/5 rounded-lg p-4 border border-emerald-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <TrendingDown className="w-5 h-5 text-emerald-400" />
                        <h4 className="font-semibold text-white">设计成本降低</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-400">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                          <span>算法自动优化，无需反复人工计算</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                          <span>设计周期从3个月缩短到1周</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-emerald-400 mt-0.5" />
                          <span>减少现场勘测次数，节省人力成本</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-cyan-500/5 rounded-lg p-4 border border-cyan-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <PieChart className="w-5 h-5 text-cyan-400" />
                        <h4 className="font-semibold text-white">建设成本降低</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-400">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5" />
                          <span>智能电缆路由，减少电缆用量15-20%</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5" />
                          <span>优化设备选型，避免过度配置</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5" />
                          <span>减少施工难度，优化运输方案</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-amber-500/5 rounded-lg p-4 border border-amber-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <LineChart className="w-5 h-5 text-amber-400" />
                        <h4 className="font-semibold text-white">运营成本降低</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-400">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-amber-400 mt-0.5" />
                          <span>优化面板布局，提升发电效率8-12%</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-amber-400 mt-0.5" />
                          <span>降低线路损耗，减少运维成本</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-amber-400 mt-0.5" />
                          <span>预测性维护，减少故障停机时间</span>
                        </li>
                      </ul>
                    </div>

                    <div className="bg-purple-500/5 rounded-lg p-4 border border-purple-500/20">
                      <div className="flex items-center gap-2 mb-3">
                        <BarChart3 className="w-5 h-5 text-purple-400" />
                        <h4 className="font-semibold text-white">决策质量提升</h4>
                      </div>
                      <ul className="space-y-2 text-sm text-gray-400">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5" />
                          <span>量化对比不同方案，数据支撑决策</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5" />
                          <span>风险评估量化，提前规避潜在损失</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5" />
                          <span>一键生成专业报告，提升客户信任度</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ===== 专业报告示例：长啥样？ ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div
          className={`${cardClass} cursor-pointer ${cardHover}`}
          onClick={() => toggleSection('report')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-purple-500/10">
                <FileText className="w-8 h-8 text-purple-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">专业报告示例</h2>
                <p className="text-gray-400 text-sm mt-1">AI辅助生成的专业报告包含哪些内容？</p>
              </div>
            </div>
            {expandedSection === 'report' ? (
              <ChevronDown className="w-6 h-6 text-gray-400" />
            ) : (
              <ChevronRight className="w-6 h-6 text-gray-400" />
            )}
          </div>

          <AnimatePresence>
            {expandedSection === 'report' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                  {/* 报告结构 */}
                  <div className="bg-gray-900/50 rounded-xl p-5 border border-white/5">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <Presentation className="w-5 h-5 text-purple-400" />
                      专业报告结构
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-2 bg-cyan-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-cyan-500 text-white text-xs flex items-center justify-center font-bold">1</span>
                        <div>
                          <p className="text-white font-medium">项目概述</p>
                          <p className="text-xs text-gray-400">项目背景、建设规模、地理位置、气候条件</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-emerald-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-bold">2</span>
                        <div>
                          <p className="text-white font-medium">地形与环境分析</p>
                          <p className="text-xs text-gray-400">3D地形模型、坡度分析、阴影分析、地质条件</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-amber-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-bold">3</span>
                        <div>
                          <p className="text-white font-medium">模块一：面板布局优化</p>
                          <p className="text-xs text-gray-400">分区规划、面板选型、倾角优化、间距计算</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-blue-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold">4</span>
                        <div>
                          <p className="text-white font-medium">模块二：电缆路由与设备选型</p>
                          <p className="text-xs text-gray-400">电缆路径优化、设备选型、共沟设计、损耗计算</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-purple-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">5</span>
                        <div>
                          <p className="text-white font-medium">模块三：多目标优化</p>
                          <p className="text-xs text-gray-400">成本效益分析、发电量预测、敏感性分析</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-rose-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-rose-500 text-white text-xs flex items-center justify-center font-bold">6</span>
                        <div>
                          <p className="text-white font-medium">电力系统分析</p>
                          <p className="text-xs text-gray-400">潮流计算、故障分析、电压质量评估</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-indigo-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-indigo-500 text-white text-xs flex items-center justify-center font-bold">7</span>
                        <div>
                          <p className="text-white font-medium">成本与收益分析</p>
                          <p className="text-xs text-gray-400">投资预算、运营成本、收益预测、ROI分析</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 bg-green-500/10 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-green-500 text-white text-xs flex items-center justify-center font-bold">8</span>
                        <div>
                          <p className="text-white font-medium">风险评估与建议</p>
                          <p className="text-xs text-gray-400">地质风险、气候风险、设备风险、应对措施</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 报告示例预览 */}
                  <div className="bg-gray-900/50 rounded-xl p-5 border border-white/5">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-cyan-400" />
                      模块设计方案示例
                    </h3>
                    <div className="space-y-4">
                      {/* 模块一：面板布局优化 */}
                      <div className="bg-amber-500/5 rounded-lg p-4 border border-amber-500/20">
                        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-amber-500 text-white text-xs flex items-center justify-center font-bold">1</span>
                          面板布局优化方案
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <span className="text-amber-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">分区规划：</span>
                              <span className="text-gray-400">根据地形坡度划分为3个区域，坡度≤15°区域安装固定支架，15-25°区域安装可调支架，＞25°区域种植植被</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-amber-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">面板选型：</span>
                              <span className="text-gray-400">单晶硅PERC组件，功率540W，效率22.5%，尺寸1960×990×30mm</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-amber-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">倾角优化：</span>
                              <span className="text-gray-400">基于当地纬度35°，优化倾角为32°，年均发电量提升8.2%</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-amber-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">间距计算：</span>
                              <span className="text-gray-400">冬季阴影最短间距2.8m，夏季通风间距1.5m，综合最优间距2.2m</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 模块二：电缆路由与设备选型 */}
                      <div className="bg-blue-500/5 rounded-lg p-4 border border-blue-500/20">
                        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs flex items-center justify-center font-bold">2</span>
                          电缆路由与设备选型
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <span className="text-blue-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">电缆路径：</span>
                              <span className="text-gray-400">采用最短路径算法，总长度12.8km，较传统方案减少22%</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-blue-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">设备选型：</span>
                              <span className="text-gray-400">集中式逆变器500kW×4台，箱式变压器35kV×2台，SVG无功补偿装置1套</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-blue-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">共沟设计：</span>
                              <span className="text-gray-400">10kV电缆与通信光缆共沟敷设，减少管沟长度3.5km，节约成本18.5万元</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-blue-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">损耗计算：</span>
                              <span className="text-gray-400">线路损耗率2.1%，低于行业平均水平3.5%，年节约电量89.8万kWh</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 模块三：多目标优化结果 */}
                      <div className="bg-purple-500/5 rounded-lg p-4 border border-purple-500/20">
                        <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                          <span className="w-6 h-6 rounded-full bg-purple-500 text-white text-xs flex items-center justify-center font-bold">3</span>
                          多目标优化结果
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex items-start gap-2">
                            <span className="text-purple-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">成本效益：</span>
                              <span className="text-gray-400">初始投资1.82亿元，单位千瓦投资9100元，低于行业平均水平15%</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-purple-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">发电量预测：</span>
                              <span className="text-gray-400">年均发电量4,280万kWh，首年利用小时数1,120小时，系统效率82.5%</span>
                            </div>
                          </div>
                          <div className="flex items-start gap-2">
                            <span className="text-purple-400 font-medium">•</span>
                            <div>
                              <span className="text-gray-300">敏感性分析：</span>
                              <span className="text-gray-400">组件价格波动±10%时，IRR变化±1.2个百分点，投资风险可控</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 关键技术指标 */}
                      <div className="bg-gray-800/50 p-3 rounded-lg">
                        <p className="text-xs text-gray-400 mb-2">关键技术指标</p>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-emerald-500/10 p-2 rounded">
                            <p className="text-xs text-gray-400">系统效率</p>
                            <p className="text-sm font-bold text-emerald-400">82.5%</p>
                          </div>
                          <div className="bg-cyan-500/10 p-2 rounded">
                            <p className="text-xs text-gray-400">投资回收期</p>
                            <p className="text-sm font-bold text-cyan-400">6.2年</p>
                          </div>
                          <div className="bg-amber-500/10 p-2 rounded">
                            <p className="text-xs text-gray-400">内部收益率</p>
                            <p className="text-sm font-bold text-amber-400">12.8%</p>
                          </div>
                          <div className="bg-purple-500/10 p-2 rounded">
                            <p className="text-xs text-gray-400">土地利用率</p>
                            <p className="text-sm font-bold text-purple-400">85.3%</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 报告格式 */}
                <div className="mt-6 bg-gray-900/50 rounded-xl p-5 border border-white/5">
                  <h3 className="text-lg font-bold text-white mb-4">支持导出的报告格式</h3>
                  <div className="flex flex-wrap gap-3">
                    <div className="px-4 py-3 bg-red-500/10 rounded-lg border border-red-500/20 flex items-center gap-2">
                      <FileText className="w-5 h-5 text-red-400" />
                      <div>
                        <p className="text-white font-medium">PDF报告</p>
                        <p className="text-xs text-gray-400">完整版演示文稿</p>
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-blue-500/10 rounded-lg border border-blue-500/20 flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-blue-400" />
                      <div>
                        <p className="text-white font-medium">Excel数据</p>
                        <p className="text-xs text-gray-400">详细数据表格</p>
                      </div>
                    </div>
                    <div className="px-4 py-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20 flex items-center gap-2">
                      <Download className="w-5 h-5 text-emerald-400" />
                      <div>
                        <p className="text-white font-medium">JSON数据</p>
                        <p className="text-xs text-gray-400">系统对接格式</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ===== 目标用户：谁在使用 ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div
          className={`${cardClass} cursor-pointer ${cardHover}`}
          onClick={() => toggleSection('users')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <Users className="w-8 h-8 text-blue-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">目标用户</h2>
                <p className="text-gray-400 text-sm mt-1">哪些企业和机构在使用我们的系统？</p>
              </div>
            </div>
            {expandedSection === 'users' ? (
              <ChevronDown className="w-6 h-6 text-gray-400" />
            ) : (
              <ChevronRight className="w-6 h-6 text-gray-400" />
            )}
          </div>

          <AnimatePresence>
            {expandedSection === 'users' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                  <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-xl p-5 border border-cyan-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Building2 className="w-6 h-6 text-cyan-400" />
                      <h3 className="text-lg font-bold text-white">光伏电站设计企业</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      需要快速生成专业设计方案，提高设计效率和质量
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full">提高设计效率</span>
                      <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full">降低成本</span>
                      <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 text-xs rounded-full">提升竞争力</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl p-5 border border-purple-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Calculator className="w-6 h-6 text-purple-400" />
                      <h3 className="text-lg font-bold text-white">工程咨询机构</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      为客户提供专业的可行性分析和投资评估服务
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">量化分析</span>
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">专业报告</span>
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs rounded-full">投资建议</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 rounded-xl p-5 border border-amber-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Globe className="w-6 h-6 text-amber-400" />
                      <h3 className="text-lg font-bold text-white">投资开发企业</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      评估项目可行性和投资回报，辅助投资决策
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs rounded-full">风险评估</span>
                      <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs rounded-full">ROI分析</span>
                      <span className="px-2 py-1 bg-amber-500/20 text-amber-400 text-xs rounded-full">项目对比</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-xl p-5 border border-emerald-500/20">
                    <div className="flex items-center gap-3 mb-3">
                      <Mountain className="w-6 h-6 text-emerald-400" />
                      <h3 className="text-lg font-bold text-white">研究机构</h3>
                    </div>
                    <p className="text-sm text-gray-400 mb-3">
                      进行算法研究和性能评估，验证设计优化效果
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">算法研究</span>
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">性能评估</span>
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">学术发表</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ===== 使用流程 ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <div
          className={`${cardClass} cursor-pointer ${cardHover}`}
          onClick={() => toggleSection('flow')}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-amber-500/10">
                <Network className="w-8 h-8 text-amber-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">如何使用系统</h2>
                <p className="text-gray-400 text-sm mt-1">简单四步，完成智能设计方案</p>
              </div>
            </div>
            {expandedSection === 'flow' ? (
              <ChevronDown className="w-6 h-6 text-gray-400" />
            ) : (
              <ChevronRight className="w-6 h-6 text-gray-400" />
            )}
          </div>

          <AnimatePresence>
            {expandedSection === 'flow' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                  <div className="relative">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-cyan-500 text-white font-bold flex items-center justify-center z-10">1</div>
                    <div className="bg-gray-900/50 rounded-xl p-5 border border-cyan-500/20 h-full">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                        <Database className="w-6 h-6 text-cyan-400" />
                      </div>
                      <h3 className="text-white font-bold mb-2">导入工程数据</h3>
                      <p className="text-sm text-gray-400">上传地形数据或选择标准算例模板</p>
                    </div>
                    <ArrowRight className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-cyan-500" />
                  </div>

                  <div className="relative">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-emerald-500 text-white font-bold flex items-center justify-center z-10">2</div>
                    <div className="bg-gray-900/50 rounded-xl p-5 border border-emerald-500/20 h-full">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center mb-4">
                        <Cog className="w-6 h-6 text-emerald-400" />
                      </div>
                      <h3 className="text-white font-bold mb-2">配置优化目标</h3>
                      <p className="text-sm text-gray-400">设置成本、效率、可靠性等优化权重</p>
                    </div>
                    <ArrowRight className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-emerald-500" />
                  </div>

                  <div className="relative">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-amber-500 text-white font-bold flex items-center justify-center z-10">3</div>
                    <div className="bg-gray-900/50 rounded-xl p-5 border border-amber-500/20 h-full">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center mb-4">
                        <Brain className="w-6 h-6 text-amber-400" />
                      </div>
                      <h3 className="text-white font-bold mb-2">AI算法优化</h3>
                      <p className="text-sm text-gray-400">系统自动运行多目标优化算法</p>
                    </div>
                    <ArrowRight className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 text-amber-500" />
                  </div>

                  <div className="relative">
                    <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-purple-500 text-white font-bold flex items-center justify-center z-10">4</div>
                    <div className="bg-gray-900/50 rounded-xl p-5 border border-purple-500/20 h-full">
                      <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-4">
                        <FileText className="w-6 h-6 text-purple-400" />
                      </div>
                      <h3 className="text-white font-bold mb-2">生成报告</h3>
                      <p className="text-sm text-gray-400">查看可视化结果，导出专业报告</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ===== 试点项目 ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-xl p-6 border border-cyan-500/30">
          <h3 className="text-lg font-bold text-white mb-3">试点验证项目</h3>
          <p className="text-gray-300 mb-4">中国电建集团甘肃省临夏州东乡县200兆瓦山地光伏项目</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-xs text-gray-400">项目规模</p>
              <p className="text-xl font-bold text-cyan-400">200MW</p>
            </div>
            <div className="bg-white/5 rounded-lg p-3">
              <p className="text-xs text-gray-400">建设地点</p>
              <p className="text-xl font-bold text-emerald-400">甘肃临夏</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4">
          <div className="bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-xl p-4 border border-amber-500/30 text-center">
            <p className="text-2xl font-bold text-amber-400 mb-1">15-20%</p>
            <p className="text-sm text-gray-400">成本节约</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-xl p-4 border border-purple-500/30 text-center">
            <p className="text-2xl font-bold text-purple-400 mb-1">8-12%</p>
            <p className="text-sm text-gray-400">效率提升</p>
          </div>
        </div>
      </motion.div>

      {/* ===== 底部CTA ===== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="text-center py-8"
      >
        <div className="inline-block p-8 rounded-2xl bg-gradient-to-r from-cyan-500/10 via-emerald-500/10 to-purple-500/10 border border-cyan-500/20">
          <h2 className="text-2xl font-bold text-white mb-4">准备好提升您的光伏设计能力了吗？</h2>
          <p className="text-gray-400 mb-6 max-w-xl mx-auto">
            导入您的第一个项目，体验智能算法带来的效率提升和成本优化
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
              onClick={() => window.location.href = '/site-selection'}
            >
              立即体验
            </button>
            <button 
              className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg border border-white/20 hover:bg-white/20 transition-all"
              onClick={() => window.location.href = '/docs'}
            >
              了解更多
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SystemIntroduction;
