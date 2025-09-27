'use client'

import Link from 'next/link'
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { fadeIn } from '@/lib/motion.config'
import { useScrollReveal } from '@/lib/useScrollReveal'
import { useReducedMotion } from '@/lib/useReducedMotion'

export function Footer() {
  const reduced = useReducedMotion()
  const [ref, inView] = useScrollReveal()
  return (
    <motion.footer
      ref={ref}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      variants={reduced ? undefined : fadeIn}
  className="hidden bg-white text-black pt-8 lg:block border-t border-gray-200"
    >
      <div className="container mx-auto px-4 py-8">
        {/* 3-column footer layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Shop Links */}
          <div>
            <span className="text-lg font-bold mb-4 block">Shop</span>
            <ul className="space-y-2">
              <li><Link href="/men" className="hover:text-blue-500">Men</Link></li>
              <li><Link href="/women" className="hover:text-blue-500">Women</Link></li>
              <li><Link href="/hoodies" className="hover:text-blue-500">Hoodies</Link></li>
              <li><Link href="/baggy" className="hover:text-blue-500">Baggy</Link></li>
              <li><Link href="/customs" className="hover:text-blue-500">Customs</Link></li>
            </ul>
          </div>
          {/* Support */}
          <div>
            <span className="text-lg font-bold mb-4 block">Support</span>
            <ul className="space-y-2">
              <li><Link href="/contact" className="hover:text-blue-500">Contact</Link></li>
              <li><Link href="/help" className="hover:text-blue-500">Help</Link></li>
              <li><Link href="/privacy" className="hover:text-blue-500">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-blue-500">Terms</Link></li>
            </ul>
            <div className="mt-4">
              <div className="flex items-center space-x-3 mb-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <span className="text-blue-500 text-sm">shahf3724@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-blue-500" />
                <span className="text-blue-500 text-sm">+91 97187 07211</span>
              </div>
            </div>
          </div>
          {/* Social Media */}
          <div>
            <span className="text-lg font-bold mb-4 block">Social</span>
            <div className="flex space-x-4 mb-4">
              <Link href="#" className="text-gray-700 hover:text-blue-500"><Facebook className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-700 hover:text-blue-500"><Twitter className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-700 hover:text-blue-500"><Instagram className="w-5 h-5" /></Link>
              <Link href="#" className="text-gray-700 hover:text-blue-500"><Youtube className="w-5 h-5" /></Link>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-black via-blue-500 to-green-400 bg-clip-text text-transparent mb-4 tracking-tight block">Crocknestclub</span>
          </div>
        </div>

        {/* Bottom bar - even more condensed */}
        <div className="border-t border-gray-300 mt-6 pt-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-700 text-sm">
              © 2025 Crocknestclub. Join the nest. Rock the crock.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4">
              <Link
                href="/privacy"
                className="text-gray-700 hover:text-secondary transition-colors text-sm"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-700 hover:text-secondary transition-colors text-sm"
              >
                Terms
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}
