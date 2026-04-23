import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Activity, AlertTriangle, Shield, Play, Pause, TrendingUp, Clock } from 'lucide-react'

function App() {
  const [isMonitoring, setIsMonitoring] = useState(false)
  const [heartRate, setHeartRate] = useState(72)
  const [ecgData, setEcgData] = useState([])
  const [anomalies, setAnomalies] = useState([])
  const [riskLevel, setRiskLevel] = useState('low')

  useEffect(() => {
    let interval
    if (isMonitoring) {
      interval = setInterval(() => {
        const newRate = Math.floor(Math.random() * 40) + 60
        setHeartRate(newRate)
        
        const newEcgPoint = Math.sin(Date.now() / 100) * 50 + Math.random() * 20
        setEcgData(prev => [...prev.slice(-50), newEcgPoint])
        
        if (newRate > 95 || newRate < 55) {
          setAnomalies(prev => [...prev, {
            id: Date.now(),
            type: newRate > 95 ? 'Tachycardia' : 'Bradycardia',
            rate: newRate,
            time: new Date().toLocaleTimeString()
          }].slice(-5))
          setRiskLevel(newRate > 95 ? 'high' : 'medium')
        } else {
          setRiskLevel('low')
        }
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isMonitoring])

  const getRiskColor = (level) => {
    switch(level) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      default: return 'bg-green-500'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-red-900/20 to-slate-900 p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <header className="text-center mb-12">
          <motion.h1
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className="text-5xl font-bold bg-gradient-to-r from-red-400 via-pink-400 to-rose-400 bg-clip-text text-transparent mb-4"
          >
            PulseGuard
          </motion.h1>
          <p className="text-gray-400 text-lg">AI-Powered Heart Anomaly Detection System</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-1 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-red-400" />
                Vital Signs
              </h2>
              
              <div className="space-y-6">
                <div className="text-center">
                  <div className="relative inline-block">
                    <motion.div
                      animate={{ scale: isMonitoring ? [1, 1.1, 1] : 1 }}
                      transition={{ duration: 0.5, repeat: isMonitoring ? Infinity : 0 }}
                      className="w-32 h-32 rounded-full bg-gradient-to-br from-red-500 to-pink-500 flex items-center justify-center"
                    >
                      <Heart className="w-16 h-16 text-white" />
                    </motion.div>
                    <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full ${getRiskColor(riskLevel)}`} />
                  </div>
                  <div className="mt-4">
                    <div className="text-4xl font-bold">{heartRate}</div>
                    <div className="text-gray-400">BPM</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-2xl font-bold text-green-400">98%</div>
                    <div className="text-gray-400 text-sm">SpO2</div>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4">
                    <div className="text-2xl font-bold text-blue-400">120/80</div>
                    <div className="text-gray-400 text-sm">BP</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Risk Assessment
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Current Risk</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    riskLevel === 'high' ? 'bg-red-500/20 text-red-400' :
                    riskLevel === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {riskLevel.toUpperCase()}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <motion.div
                    className={`h-2 rounded-full ${getRiskColor(riskLevel)}`}
                    initial={{ width: 0 }}
                    animate={{ width: riskLevel === 'high' ? '90%' : riskLevel === 'medium' ? '50%' : '20%' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold flex items-center gap-2">
                  <Activity className="w-5 h-5 text-red-400" />
                  ECG Monitor
                </h2>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsMonitoring(!isMonitoring)}
                  className={`px-6 py-2 rounded-xl font-semibold flex items-center gap-2 ${
                    isMonitoring 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {isMonitoring ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  {isMonitoring ? 'Stop' : 'Start'}
                </motion.button>
              </div>

              <div className="h-48 bg-slate-900/50 rounded-xl border border-white/10 relative overflow-hidden">
                <svg className="w-full h-full" viewBox="0 0 600 200">
                  <defs>
                    <linearGradient id="ecgGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
                      <stop offset="50%" stopColor="#ef4444" stopOpacity="1" />
                      <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d={`M 0 100 ${ecgData.map((y, i) => `L ${i * 12} ${100 + y}`).join(' ')}`}
                    stroke="url(#ecgGradient)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                  />
                </svg>
                {!isMonitoring && ecgData.length === 0 && (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <Activity className="w-12 h-12 mx-auto mb-2 opacity-30" />
                      <p>Click Start to begin monitoring</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                Anomaly Log
              </h2>
              
              <div className="space-y-3 max-h-48 overflow-y-auto">
                <AnimatePresence>
                  {anomalies.length === 0 ? (
                    <div className="text-center text-gray-500 py-8">
                      <Shield className="w-12 h-12 mx-auto mb-2 opacity-30" />
                      <p>No anomalies detected</p>
                    </div>
                  ) : (
                    anomalies.map((anomaly) => (
                      <motion.div
                        key={anomaly.id}
                        initial={{ x: 50, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -50, opacity: 0 }}
                        className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10"
                      >
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="w-5 h-5 text-yellow-400" />
                          <div>
                            <div className="font-medium">{anomaly.type}</div>
                            <div className="text-sm text-gray-400 flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {anomaly.time}
                            </div>
                          </div>
                        </div>
                        <div className="text-xl font-bold text-red-400">{anomaly.rate} BPM</div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4"
        >
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-red-400">{anomalies.length}</div>
            <div className="text-gray-400 text-sm">Anomalies Detected</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-pink-400">{isMonitoring ? 'Active' : 'Idle'}</div>
            <div className="text-gray-400 text-sm">Monitoring Status</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-rose-400">AI</div>
            <div className="text-gray-400 text-sm">Detection Model</div>
          </div>
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
            <div className="text-2xl font-bold text-green-400">99.2%</div>
            <div className="text-gray-400 text-sm">Accuracy</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default App
