export function Products() {
  const products = [
    {
      name: 'SENTINEL Pro',
      price: '$1,299',
      period: '/month',
      description: 'Professional-grade CCTV system with advanced AI analytics',
      features: [
        '4K UHD Resolution',
        'Real-time Person Detection',
        'Vehicle Recognition',
        '100GB Cloud Storage',
        'Mobile App Access',
        'Email Alerts',
      ],
      icon: '🎥',
    },
    {
      name: 'FORTRESS Elite',
      price: '$3,999',
      period: '/month',
      description: 'Enterprise-grade security for large deployments',
      features: [
        '8K Ultra Resolution',
        'Advanced Behavioral Analytics',
        'Multi-site Dashboard',
        'Unlimited Cloud Storage',
        'Custom AI Models',
        '24/7 Priority Support',
        'API Access',
      ],
      icon: '🏢',
      featured: true,
    },
    {
      name: 'SECURE Hub',
      price: '$499',
      period: '/month',
      description: 'Compact solution for small businesses',
      features: [
        'Full HD Resolution',
        'Basic AI Detection',
        '50GB Cloud Storage',
        'Mobile App',
        'Standard Alerts',
        'Email Support',
      ],
      icon: '📱',
    },
  ]

  return (
    <section id="products" className="relative py-24 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Our Products
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Enterprise security solutions designed for any scale—from small businesses to large deployments
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className={`relative group transition-all transform ${
                product.featured ? 'md:scale-105' : 'hover:scale-105'
              }`}
            >
              {product.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="px-4 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-sm font-bold rounded-full">
                    MOST POPULAR
                  </div>
                </div>
              )}

              <div
                className={`relative bg-slate-800/50 backdrop-blur border rounded-2xl p-8 h-full flex flex-col transition-all ${
                  product.featured
                    ? 'border-cyan-400/50 shadow-2xl shadow-cyan-500/20'
                    : 'border-cyan-500/20 hover:border-cyan-500/50'
                }`}
              >
                <div className="text-6xl mb-4">{product.icon}</div>

                <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
                <p className="text-gray-400 text-sm mb-6 flex-grow">{product.description}</p>

                <div className="mb-8">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                      {product.price}
                    </span>
                    <span className="text-gray-400 text-sm">{product.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="text-gray-300 text-sm flex items-start gap-3">
                      <span className="text-cyan-400 font-bold flex-shrink-0">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 font-bold rounded-lg transition-all transform hover:scale-105 ${
                    product.featured
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 shadow-lg hover:shadow-xl'
                      : 'bg-slate-700 hover:bg-slate-600 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-6">Need a custom solution? Contact our sales team.</p>
          <button className="px-8 py-3 border border-cyan-500/50 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300 font-semibold rounded-lg transition-colors">
            Request Demo
          </button>
        </div>
      </div>
    </section>
  )
}
