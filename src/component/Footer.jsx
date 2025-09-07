import React from 'react'
import { FaFacebookF, FaInstagram, FaTwitter, FaSnapchatGhost } from 'react-icons/fa';

function Footer() {
  return (
    <>
      <footer className="bg-black text-white py-8 px-4">
      <div className="container mx-auto flex flex-wrap justify-between gap-8">
        {/* Left section: Company name, description, social icons */}
        <div className="flex-1 min-w-[200px] max-w-[300px]">
          <img className='w-[140px] shadow-2xs' src="https://broadwayinfosys.com/uploads/logo/1705900306_15549.svg" alt="" />
          <p className="mb-4">
            Lorem, ipsum dolor sit amet consectetur adipiscing elit. Id odit ullam iste repellat consequatur libero reiciendis, blanditiis accusantium.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="hover:opacity-75">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="hover:opacity-75">
              <FaInstagram size={20} />
            </a>
            <a href="#" className="hover:opacity-75">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:opacity-75">
              <FaSnapchatGhost size={20} />
            </a>
          </div>
        </div>

        {/* Solutions section */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">Solutions</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Analytics</a></li>
            <li><a href="#" className="hover:underline">Marketing</a></li>
            <li><a href="#" className="hover:underline">Commerce</a></li>
            <li><a href="#" className="hover:underline">Insights</a></li>
          </ul>
        </div>

        {/* Support section */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">Support</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">Pricing</a></li>
            <li><a href="#" className="hover:underline">Documentation</a></li>
            <li><a href="#" className="hover:underline">Guides</a></li>
            <li><a href="#" className="hover:underline">API Status</a></li>
          </ul>
        </div>

        {/* Company section */}
        <div className="flex-1 min-w-[150px]">
          <h3 className="font-bold mb-4">Company</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
            <li><a href="#" className="hover:underline">Jobs</a></li>
            <li><a href="#" className="hover:underline">Press</a></li>
            <li><a href="#" className="hover:underline">Careers</a></li>
          </ul>
        </div>
      </div>
    </footer>
    </>
  )
}

export default Footer
