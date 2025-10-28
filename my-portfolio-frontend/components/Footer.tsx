// import React from 'react';
// import { motion } from 'framer-motion';
// import {
//     FaGithub,
//     FaLinkedinIn,
//     FaInstagram,
//     FaTwitter,
//     FaYoutube,
//     FaFacebookF,
// } from 'react-icons/fa';

// // Animation variants
// const footerVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: {
//         opacity: 1,
//         y: 0,
//         transition: {
//             duration: 0.5,
//             staggerChildren: 0.1,
//         },
//     },
// };

// const itemVariants = {
//     hidden: { opacity: 0, y: 20 },
//     visible: { opacity: 1, y: 0 },
// };

// export default function Footer() {
//     // Determine the current year for the copyright notice
//     const currentYear = new Date().getFullYear();

//     // Define the theme-matching primary color for the subscribe button
//     const BRAND_RED = '#BA1B1B'; // Assuming this is the main accent color

//     return (
//         <motion.footer
//             className="w-full bg-black border-t border-gray-800 py-12 text-gray-400 text-sm"
//             initial="hidden"
//             whileInView="visible"
//             variants={footerVariants}
//             viewport={{ once: true, amount: 0.2 }}
//         >
//             {/* Newsletter Section */}
//             <motion.div variants={itemVariants} className="w-full px-6 mb-8 text-center">
//                 <h3 className="text-xl md:text-2xl font-extrabold uppercase mb-2 text-white tracking-widest">
//                     Subscribe for Insights
//                 </h3>
//                 <p className="text-gray-400 mb-6 max-w-lg mx-auto text-sm">
//                     Receive high-value updates on Blockchain development, technical tutorials, and strategic career moves directly.
//                 </p>
//                 <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-xl mx-auto">
//                     <input
//                         type="email"
//                         placeholder="Enter your professional email"
//                         className="w-full sm:flex-1 px-5 py-3 rounded-xl border-2 border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition duration-300"
//                     />
//                     <button
//                         style={{ backgroundColor: BRAND_RED }}
//                         className="w-full sm:w-auto px-8 py-3 text-white font-bold uppercase rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transition duration-300 text-sm tracking-wider border-2 border-transparent"
//                     >
//                         Subscribe
//                     </button>
//                 </div>
//             </motion.div>

//             <hr className="border-gray-800 my-8 w-full" />

//             {/* Footer Main Content */}
//             <div className="w-full px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

//                 {/* Navigation Links (Animated) */}
//                 <motion.div
//                     variants={footerVariants}
//                     className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-3 text-xs font-semibold uppercase text-gray-500"
//                 >
//                     <motion.a variants={itemVariants} href="#projects" className="hover:text-white transition">Projects</motion.a>
//                     <motion.a variants={itemVariants} href="#about" className="hover:text-white transition">About</motion.a>
//                     <motion.a variants={itemVariants} href="#contact" className="hover:text-white transition">Contact</motion.a>
//                     <motion.a variants={itemVariants} href="#blog" className="hover:text-white transition">Blog</motion.a>
//                     <motion.a variants={itemVariants} href="#resume" className="hover:text-white transition">Resume</motion.a>
//                 </motion.div>

//                 {/* Social + Copyright */}
//                 <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">

//                     {/* Social Icons (Animated) */}
//                     <motion.div
//                         variants={footerVariants}
//                         className="flex flex-wrap justify-center gap-5 text-[24px]"
//                     >
//                         <motion.a variants={itemVariants} href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
//                             <FaGithub />
//                         </motion.a>
//                         <motion.a variants={itemVariants} href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition transform hover:scale-110">
//                             <FaLinkedinIn />
//                         </motion.a>
//                         <motion.a variants={itemVariants} href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-sky-400 transition transform hover:scale-110">
//                             <FaTwitter />
//                         </motion.a>
//                         <motion.a variants={itemVariants} href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-400 transition transform hover:scale-110">
//                             <FaInstagram />
//                         </motion.a>
//                         <motion.a variants={itemVariants} href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition transform hover:scale-110">
//                             <FaFacebookF />
//                         </motion.a>
//                         <motion.a variants={itemVariants} href="https://youtube.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-red-600 transition transform hover:scale-110">
//                             <FaYoutube />
//                         </motion.a>
//                     </motion.div>

//                     {/* Copyright */}
//                     <motion.p variants={itemVariants} className="text-xs font-light text-gray-600 mt-2 text-center md:text-right">
//                         &copy; {currentYear} Mon Aley Portfolio. Designed for professionalism and dynamism.
//                     </motion.p>
//                 </div>
//             </div>
//         </motion.footer>
//     );
// }

import React from 'react';
import { motion } from 'framer-motion';
import {
    FaGithub,
    FaLinkedinIn,
    FaInstagram,
    FaTwitter,
    FaYoutube,
    FaFacebookF,
} from 'react-icons/fa';

// Animation variants for the whole footer
const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            staggerChildren: 0.1, // Stagger animation for child elements
        },
    },
};

// Animation variants for individual items (links, input, button, etc.)
const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

/**
 * A dynamic, animated footer component featuring a newsletter sign-up,
 * navigation links, social media icons, and a copyright notice.
 */
export default function Footer() {
    // Determine the current year for the copyright notice
    const currentYear = new Date().getFullYear();

    // Define the theme-matching primary color for the subscribe button
    const BRAND_RED = '#BA1B1B'; // Assuming this is the main accent color

    return (
        <motion.footer
            // Tailwind CSS classes for a dark, professional footer
            className="w-full bg-black border-t border-gray-800 py-12 text-gray-400 text-sm"
            initial="hidden"
            // Animate when the footer comes into view
            whileInView="visible"
            variants={footerVariants}
            // Configuration for when to trigger the animation
            viewport={{ once: true, amount: 0.2 }}
        >
            {/* Newsletter Section */}
            <motion.div variants={itemVariants} className="w-full px-6 mb-8 text-center">
                <h3 className="text-xl md:text-2xl font-extrabold uppercase mb-2 text-white tracking-widest">
                    Subscribe for Insights
                </h3>
                <p className="text-gray-400 mb-6 max-w-lg mx-auto text-sm">
                    Receive high-value updates on Blockchain development, technical tutorials, and strategic career moves directly.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-3 max-w-xl mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your professional email"
                        // Styling for dark background and modern look
                        className="w-full sm:flex-1 px-5 py-3 rounded-xl border-2 border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-gray-500 focus:border-gray-500 outline-none transition duration-300"
                    />
                    <button
                        // Apply the theme-specific brand color
                        style={{ backgroundColor: BRAND_RED }}
                        className="w-full sm:w-auto px-8 py-3 text-white font-bold uppercase rounded-xl shadow-lg hover:shadow-xl hover:opacity-90 transition duration-300 text-sm tracking-wider border-2 border-transparent"
                    >
                        Subscribe
                    </button>
                </div>
            </motion.div>

            <hr className="border-gray-800 my-8 w-full" />

            {/* Footer Main Content (Links, Social, Copyright) */}
            <div className="w-full px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Navigation Links (Animated) */}
                <motion.div
                    variants={footerVariants}
                    className="flex flex-wrap justify-center md:justify-start gap-x-8 gap-y-3 text-xs font-semibold uppercase text-gray-500"
                >
                    <motion.a variants={itemVariants} href="#projects" className="hover:text-white transition">Projects</motion.a>
                    <motion.a variants={itemVariants} href="#about" className="hover:text-white transition">About</motion.a>
                    <motion.a variants={itemVariants} href="#contact" className="hover:text-white transition">Contact</motion.a>
                    <motion.a variants={itemVariants} href="#blog" className="hover:text-white transition">Blog</motion.a>
                    <motion.a variants={itemVariants} href="#resume" className="hover:text-white transition">Resume</motion.a>
                </motion.div>

                {/* Social + Copyright Container */}
                <div className="flex flex-col items-center md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0">

                    {/* Social Icons (Animated) */}
                    <motion.div
                        variants={footerVariants}
                        className="flex flex-wrap justify-center gap-5 text-[24px]"
                    >
                        <motion.a variants={itemVariants} href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition transform hover:scale-110">
                            <FaGithub />
                        </motion.a>
                        <motion.a variants={itemVariants} href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition transform hover:scale-110">
                            <FaLinkedinIn />
                        </motion.a>
                        <motion.a variants={itemVariants} href="https://twitter.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-sky-400 transition transform hover:scale-110">
                            <FaTwitter />
                        </motion.a>
                        <motion.a variants={itemVariants} href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-pink-400 transition transform hover:scale-110">
                            <FaInstagram />
                        </motion.a>
                        <motion.a variants={itemVariants} href="https://facebook.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-blue-500 transition transform hover:scale-110">
                            <FaFacebookF />
                        </motion.a>
                        <motion.a variants={itemVariants} href="https://youtube.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-red-600 transition transform hover:scale-110">
                            <FaYoutube />
                        </motion.a>
                    </motion.div>

                    {/* Copyright */}
                    <motion.p variants={itemVariants} className="text-xs font-light text-gray-600 mt-2 text-center md:text-right">
                        &copy; {currentYear} Mon Aley Portfolio. Designed for professionalism and dynamism.
                    </motion.p>
                </div>
            </div>
        </motion.footer>
    );
}