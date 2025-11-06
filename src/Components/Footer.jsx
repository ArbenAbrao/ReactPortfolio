function Footer() {
  return (
    <footer className="bg-gradient-to-b from-red-950 via-black to-black text-white py-16 border-t border-red-600/30 shadow-[0_-5px_30px_rgba(239,68,68,0.2)]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center sm:text-left">
        
        {/* About Me */}
        <div>
          <h4 className="text-xl font-bold text-red-500 mb-4">About Me!</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="/aboutme" className="hover:text-red-400 transition-colors duration-300">
                About me
              </a>
            </li>
            <li>
              <a href="/achievement" className="hover:text-red-400 transition-colors duration-300">
                My Achievement
              </a>
            </li>
            <li>
              <a href="/gallery" className="hover:text-red-400 transition-colors duration-300">
                Gallery
              </a>
            </li>
          </ul>
        </div>

        {/* Education */}
        <div>
          <h4 className="text-xl font-bold text-red-500 mb-4">Educational Background</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>
              <a href="/elementary" className="hover:text-red-400 transition-colors duration-300">
                Holy Rosary School of Science & Technology
              </a>
            </li>
            <li>
              <a href="/highschool" className="hover:text-red-400 transition-colors duration-300">
                Angel John Integrated Academy
              </a>
            </li>
            <li>
              <a href="/college" className="hover:text-red-400 transition-colors duration-300">
                Dr. Yanga's Colleges, Inc.
              </a>
            </li>
          </ul>
        </div>

        {/* Skills */}
        <div>
          <h4 className="text-xl font-bold text-red-500 mb-4">My Skills</h4>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="/skills" className="hover:text-red-400 transition-colors duration-300">Python</a></li>
            <li><a href="/skills" className="hover:text-red-400 transition-colors duration-300">HTML & PHP</a></li>
            <li><a href="/skills" className="hover:text-red-400 transition-colors duration-300">Java</a></li>
            <li><a href="/skills" className="hover:text-red-400 transition-colors duration-300">Autocad 2D & 3D</a></li>
          </ul>
        </div>

        {/* Follow Me */}
        <div className="flex flex-col items-center sm:items-start">
          <h4 className="text-xl font-bold text-red-500 mb-4">Follow Me!</h4>
          <h1 className="text-lg font-semibold mb-2">
            Engr. <span className="text-red-500">Arben U. Abrao</span>
          </h1>

          <div className="flex justify-center sm:justify-start gap-4 mt-4">
            {/* Facebook */}
            <a
              href="https://www.facebook.com/arben.abrao.3"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 hover:border-red-500 hover:text-red-500 transition-all duration-300 hover:shadow-[0_0_10px_rgba(239,68,68,0.6)]"
            >
              <i className="fab fa-facebook-f text-lg"></i>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/ArbenAbrao"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 hover:border-red-500 hover:text-red-500 transition-all duration-300 hover:shadow-[0_0_10px_rgba(239,68,68,0.6)]"
            >
              <i className="fab fa-github text-lg"></i>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/a.rbnn_/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-700 hover:border-red-500 hover:text-red-500 transition-all duration-300 hover:shadow-[0_0_10px_rgba(239,68,68,0.6)]"
            >
              <i className="fab fa-instagram text-lg"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom copyright */}
      <div className="text-center text-xs sm:text-sm text-gray-400 mt-12 px-4 border-t border-red-900 pt-6">
        © {new Date().getFullYear()} <span className="text-red-500 font-semibold">Arben Abrao</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
