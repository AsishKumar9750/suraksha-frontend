import { Camera3D } from './camera-3d'

export function Features() {
  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning algorithms detect threats, anomalies, and unusual behavior with 99.8% accuracy in real-time',
    },
    {
      icon: '🌐',
      title: 'Multi-Site Monitoring',
      description: 'Centralized dashboard to monitor unlimited locations with synchronized cloud storage and analytics',
    },
    {
      icon: '⚡',
      title: 'Ultra-Low Latency',
      description: 'Sub-100ms response time for instant threat detection and emergency alerts across all channels',
    },
    {
      icon: '🔐',
      title: 'Military-Grade Security',
      description: 'End-to-end AES-256 encryption ensures all footage and data remain completely secure',
    },
  ]

  const stats = [
    { number: '99.8%', label: 'Detection Accuracy' },
    { number: '24/7', label: 'Monitoring' },
    { number: '<100ms', label: 'Response Time' },
    { number: '10K+', label: 'Active Deployments' },
  ]

  return (
    <section id="features" className="relative py-24 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-screen blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800/50 border border-cyan-500/30 rounded-xl p-6 text-center backdrop-blur hover:border-cyan-400/50 transition-colors"
            >
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-2">
                {stat.number}
              </div>
              <p className="text-gray-400 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Suraksha</span>?
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Enterprise-grade AI security solutions designed for modern threat detection and prevention
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-800/30 backdrop-blur border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/50 hover:bg-slate-800/50 transition-all group"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{feature.icon}</div>
                <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="h-96 rounded-xl overflow-hidden border border-cyan-500/30 bg-slate-900/50 shadow-2xl">
            <Camera3D />
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-20 bg-slate-800/30 border border-cyan-500/20 rounded-xl p-8 backdrop-blur">
          <h3 className="text-2xl font-bold text-white mb-6">Supported Technologies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['IP Cameras', 'RTSP Streams', 'Cloud Storage', 'Mobile Access'].map((tech, index) => (
              <div key={index} className="flex items-center gap-3 text-gray-300">
                <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
