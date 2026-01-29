import Link from 'next/link'
import React from 'react'
import { 
  Shield, 
 
  Users, 
  Eye, 
  CheckCircle,
  Award,
  Clock,
  FileText,
  TrendingUp,
  Heart
} from 'lucide-react'

const HomeSec3 = () => {
  return (
    <div className='relative bg-gradient-to-b from-white to-gray-50 py-12 md:py-2'>
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-x-32 -translate-y-32"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-gray-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-32 translate-y-32"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center mb-4">
            <div className="w-12 h-1 bg-teal-500 rounded-full"></div>
            <span className="mx-4 text-teal-600 font-semibold uppercase tracking-wider text-sm"> TOUGHFORCES SECURITY </span>
            <div className="w-12 h-1 bg-teal-500 rounded-full"></div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Excellence in Professional Security
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Dedicated to sustainable safety and security with discipline, loyalty, integrity, and enthusiasm
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 mb-12 md:mb-16">
          
          {/* OUR COMMITMENT */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-6 mx-auto lg:mx-0">
              <Heart className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              Our Commitment
            </h3>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              Toughforces Security Limited is dedicated to supporting sustainable safety and security 
              for our customers and the community. We serve all customers with quality, discipline, 
              loyalty, integrity and enthusiasm.
            </p>
            
            {/* Commitment pillars */}
            <div className="mt-6 space-y-3">
              {['Quality Service Delivery', 'Community Safety Focus', 'Innovation Driven'].map((item, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* OUR STANDARDS */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            <div className="flex items-center justify-center w-16 h-16 bg-gray-100 rounded-xl mb-6 mx-auto lg:mx-0">
              <Award className="w-8 h-8 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              Our Standards
            </h3>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              Not every officer is Toughforce material. Our standards are high. We maintain rigorous 
              hiring processes and regular evaluations to ensure exceptional service quality.
            </p>
            
            {/* Standards highlights */}
            <div className="mt-6 p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-3 mb-2">
                <FileText className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Rigorous Screening</span>
              </div>
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-5 h-5 text-gray-600" />
                <span className="font-semibold text-gray-900">Continuous Evaluation</span>
              </div>
            </div>
          </div>

          {/* OUR CAPABILITIES */}
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border border-gray-100">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-xl mb-6 mx-auto lg:mx-0">
              <Shield className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center lg:text-left">
              Our Capabilities
            </h3>
            <p className="text-gray-600 leading-relaxed text-center lg:text-left">
              Whether you need commercial-residential security services or an integrated premises 
              protection program for multiple locations, we have the experience and resources to 
              handle all your security needs.
            </p>
            
            {/* Capabilities grid */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { icon: Users, text: 'Versatile Solutions', color: 'green' },
                { icon: Eye, text: 'Multi-Location', color: 'green' },
                { icon: Shield, text: 'Integrated Programs', color: 'green' },
                { icon: Clock, text: '24/7 Coverage', color: 'green' }
              ].map((item, index) => (
                <div key={index} className="flex flex-col items-center p-3 bg-green-50 rounded-lg">
                  <item.icon className={`w-6 h-6 text-green-600 mb-2`} />
                  <span className="text-sm font-medium text-green-900 text-center">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats section */}
        <div className="bg-gradient-to-r from-teal-400 to-teal-500 rounded-2xl p-8 md:p-12 mb-12 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { number: 'High', label: 'Hiring Standards' },
              { number: '100%', label: 'SIA Compliant' },
              { number: 'Multi', label: 'Service Coverage' },
              { number: 'Zero', label: 'Compromise Policy' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-blue-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Ready to Enhance Your Security?
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get in touch with our security experts for a personalized consultation and discover 
              how our disciplined approach can protect what matters most to you.
            </p>
          </div>
          
          <Link href="/ContactUs">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-teal-600 to-gray-700 rounded-full hover:from-blue-700 hover:to-gray-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              <span>Get Your Security Assessment</span>
              <svg className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </Link>
          
          <p className="mt-6 text-gray-500 text-sm">
            We invite you to take a closer look at our company, our commitment and reputation
          </p>
        </div>
      </div>
    </div>
  )
}

export default HomeSec3