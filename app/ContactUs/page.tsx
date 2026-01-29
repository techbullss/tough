import { FaPhone, FaEnvelope, FaGlobe, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import Image from 'next/image';

const ContactPage = () => {
  return (
    <div className="">
      <div className="max-w-7xl mx-auto">
        {/* Page Heading with Image */}
        <div className="relative h-64 md:h-80 mb-12">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src="/man.jpg" // Updated to a more professional security-themed image
              alt="Contact Toughforces Security"
              fill
              className="object-cover"
              priority
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-gray-900/70"></div>
          </div>

          {/* Heading Text */}
          <div className="relative flex flex-col items-center justify-center h-full px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
              CONTACT US
            </h1>
            <p className="text-xl text-blue-100 text-center max-w-2xl">
              Get in touch with Toughforces Security for professional security solutions
            </p>
          </div>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-4 md:px-6">
          {/* Left Side: Contact Info Cards */}
          <div className="space-y-6 order-2 lg:order-1">
            {/* Contact Information Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">Contact Information</h2>
              <div className="space-y-5">
                {/* Landline */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    <FaPhone className="text-blue-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Landline</p>
                    <a href="tel:02085939228" className="text-lg font-semibold text-gray-900 hover:text-blue-700 transition-colors">
                      020 8593 9228
                    </a>
                  </div>
                </div>

                {/* Mobile */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-green-100 rounded-lg">
                    <FaPhone className="text-green-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Mobile</p>
                    <a href="tel:07853001901" className="text-lg font-semibold text-gray-900 hover:text-green-700 transition-colors">
                      07853 001 901
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-purple-100 rounded-lg">
                    <FaEnvelope className="text-purple-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Email</p>
                    <a href="mailto:info@toughforcesecurity.co.uk" className="text-lg font-semibold text-gray-900 hover:text-purple-700 transition-colors break-all">
                      info@toughforcesecurity.co.uk
                    </a>
                  </div>
                </div>

                {/* Website */}
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-amber-100 rounded-lg">
                    <FaGlobe className="text-amber-600 w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Website</p>
                    <a href="https://toughforcesecurity.co.uk" target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-gray-900 hover:text-amber-700 transition-colors">
                      toughforcesecurity.co.uk
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Office Address Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">Office Location</h2>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-red-100 rounded-lg">
                  <FaMapMarkerAlt className="text-red-600 w-5 h-5 mt-1" />
                </div>
                <div>
                  <p className="text-gray-800 font-semibold text-lg">Toughforces Security Ltd</p>
                  <p className="text-gray-600">16/18 Woodford Road</p>
                  <p className="text-gray-600">London</p>
                  <p className="text-gray-600">E7 0HA</p>
                  <p className="text-gray-600 mt-2">United Kingdom</p>
                </div>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 pb-3 border-b">Business Hours</h2>
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-green-100 rounded-lg">
                  <FaClock className="text-green-600 w-5 h-5" />
                </div>
                <div>
                  <p className="text-gray-800 font-semibold">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Saturday: 9:00 AM - 4:00 PM</p>
                  <p className="text-gray-600">Sunday: Emergency Services Only</p>
                  <p className="text-gray-500 text-sm mt-2">24/7 emergency response available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Google Map - Now takes 2 columns on desktop */}
          <div className="w-full h-full rounded-xl overflow-hidden shadow-xl order-1 lg:order-2 lg:col-span-2">
            <div className="bg-gray-100 p-4 rounded-t-xl">
              <h3 className="text-lg font-semibold text-gray-800">Find Us</h3>
              <p className="text-gray-600">16/18 Woodford Road, London E7 0HA, UK</p>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2481.3179999999998!2d0.0222!3d51.5452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a6b1a1b5b5b5%3A0x1c1c1c1c1c1c1c1c!2s16%2F18%20Woodford%20Rd%2C%20London%20E7%200HA%2C%20UK!5e0!3m2!1sen!2suk!4v1699999999999!5m2!1sen!2suk" 
              width="100%" 
              height="500" 
              style={{ border: "0" }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Toughforces Security Office Location"
              className="rounded-b-xl"
            ></iframe>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 px-4 md:px-6">
          <div className="bg-gradient-to-r from-blue-700 to-gray-800 rounded-2xl p-8 md:p-10 text-center text-white shadow-xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Need Immediate Security Assistance?</h2>
            <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
              Contact us today for a professional security assessment and consultation. Our team is ready to protect what matters most to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="tel:07853001901" className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3">
                <FaPhone />
                <span>Emergency: 07853 001 901</span>
              </a>
              <a href="mailto:info@toughforcesecurity.co.uk" className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3">
                <FaEnvelope />
                <span>Email Our Team</span>
              </a>
            </div>
            <p className="text-blue-200 mt-6 text-sm">
              Professional Security Solutions • 24/7 Emergency Response • SIA Compliant
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;