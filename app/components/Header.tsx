import React from 'react'
import { FaPhoneAlt } from 'react-icons/fa'
import Image from "next/image"
import Navbar from './Navbar'
// or if you're using react-icons/fa6
import {  FaEnvelope } from 'react-icons/fa6';
function Header() {
  return (
    <div className='flex  flex-col z[10]'>
 
    <div className='flex items-center h-24 w-full bg-white-100 md:justify-between px-4 md:px-8'>
       <div className='flex flex-col md:flex-row items-center  h-auto md:h-24 w-full bg-white py-4 md:py-0'>
  {/* Logo */}
  <div className='w-full md:w-auto mb-4 md:mb-0'>
    <Image 
      src="/toughicon.png"  
      alt="My Image"
      width={900}   
      height={400}  
      className='h-24 w-auto object-contain'
    />
  </div>
  
  {/* Contact Information with Icons */}
  <div className='flex flex-col md:flex-row items-center pl-36 w-full'>
    
    {/* Email Section */}
    <div className='flex items-center space-x-3 md:px-12'>
      <div className='bg-gray-400 p-2 rounded-full'>
        <FaEnvelope className='text-white w-4 h-4' />
      </div>
      <div>
        <p className='text-sm text-gray-600'>Drop an Email</p>
        <a href="mailto:info@toughforcesecurity.co.uk" className='text-teal-700 font-medium hover:text-red-600 transition-colors'>
         info@toughforcesecurity.co.uk
        </a>
      </div>
    </div>
    
    {/* Phone Section */}
    <div className='flex items-center space-x-3'>
      <div className='bg-gray-400 p-2 rounded-full'>
        <FaPhoneAlt className='text-white w-4 h-4' />
      </div>
      <div>
        <p className='text-sm text-gray-600'>Get in Touch</p>
        <a href="tel:02085939228" className='text-teal-700 font-medium hover:text-red-600 transition-colors'>
         02085939228 | 07853001901
        </a>
      </div>
    </div>
    
    {/* Address Section */}
   
    
  </div>
</div>
      
      </div>
      <Navbar />
    </div>
  )
}

export default Header
