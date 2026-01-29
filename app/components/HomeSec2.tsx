import React from 'react'
import { FaCheckCircle, FaEye, FaThLarge, FaBullseye, FaClipboardCheck, FaShieldAlt } from 'react-icons/fa'


const HomeSec2 = () => {
  return (
    <div className="w-full max-w-7xl mx-auto pt-12 pb-16 px-4 sm:px-6">
      
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center mb-4">
          <div className="w-16 h-1 bg-teal-500 rounded-full"></div>
          <span className="mx-6 text-teal-600 font-bold uppercase tracking-wider text-lg">TOUGHFORCES SECURITY</span>
          <div className="w-16 h-1 bg-teal-500 rounded-full"></div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Professional Security Solutions</h1>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Introduction & Vision */}
        <div className="space-y-8">
          {/* Introduction Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-blue-100 rounded-lg">
                <FaShieldAlt className="text-blue-600 text-2xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">About Toughforces Security</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Toughforces Security Limited is dedicated to supporting sustainable safety and security for our customers and the community by providing the best security solutions founded in our people, innovation and our commitment to social responsibility. We serve all customers with quality, discipline, loyalty, integrity and enthusiasm.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white rounded-lg">
                <FaEye className="text-teal-600 text-xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">OUR VISION</h3>
            </div>
            <p className="text-gray-700">
              To provide professional security services with a focus of reliability and adherence to SIA Charter and international security standards.
            </p>
          </div>
        </div>

        {/* Center Column: Mission & Objectives */}
        <div className="space-y-8">
          {/* Mission Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-gray-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gray-100 rounded-lg">
                <FaThLarge className="text-gray-700 text-2xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">MISSION STATEMENT</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To ensure that Toughforce Security Limited is dedicated to excellence in providing professional security solution with a sharp focus on provision and delivery of exceptional value in the quality of our service that ensures the highest standards of safety and security.
            </p>
          </div>

          {/* Objectives Card */}
          <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-xl shadow-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-white rounded-lg">
                <FaBullseye className="text-teal-600 text-2xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">OUR OBJECTIVES</h2>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <p className="text-gray-800 text-lg font-medium">
                To supply professional and highly motivated staff who are trained to manage their tasks with confidence and authority whilst remaining calm, courteous and approachable.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Method & Contact */}
        <div className="space-y-8">
          {/* Our Method Card */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-t-4 border-purple-500">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-purple-100 rounded-lg">
                <FaClipboardCheck className="text-purple-600 text-2xl" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">OUR METHOD</h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-gray-700">
                We will maintain up to date report which will be monitored and evaluated regularly to enhance the quality of our services.
              </p>
              
              <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-500">
                <p className="font-semibold text-gray-900 mb-3">
                  Not every officer is Toughforce material. Our standards are high.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">We will not hire individuals that cannot meet your specific requirements</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">We will not hire individuals with undesirable drug or criminal backgrounds</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <FaCheckCircle className="text-red-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">We will not hire individuals with bad employment records or other problems</span>
                  </div>
                </div>
              </div>
              
              <div className="text-gray-700">
                <p className="mb-2">The problems of these unacceptable applicants should not become your problems.</p>
                <p>Whether you need commercial-residential security services or an integrated premises protection program for multiple locations, we have the experience, versatility and resources to handle all your security needs.</p>
              </div>
            </div>
          </div>

         
        </div>
      </div>

      {/* Footer Invitation */}
      <div className="mt-16 text-center">
        <div className="inline-block bg-gray-100 rounded-full px-8 py-4">
          <p className="text-gray-700 text-lg">
            <span className="font-semibold text-teal-600">We invite you</span> to take a closer look at our company, our commitment and reputation.
          </p>
        </div>
      </div>
    </div>
  )
}

export default HomeSec2