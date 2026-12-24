interface XPWordDocumentProps {
  onClose: () => void;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onFocus?: () => void;
  zIndex?: number;
  isMaximized?: boolean;
  isActive?: boolean;
  onPositionChange?: (pos: { x: number; y: number }) => void;
  onSizeChange?: (size: { width: number; height: number }) => void;
}
const XPWordDocument = ({ onClose, onMinimize, onMaximize, onFocus, zIndex = 1, isMaximized = false, isActive = true }: XPWordDocumentProps) => (
  <div className="flex flex-col h-full bg-white overflow-hidden" style={{ zIndex, border: '2px solid #245edb', boxShadow: '0 4px 16px #0005' }} onMouseDown={onFocus}>
    <div className={`h-[30px] flex items-center justify-between px-2 text-white ${isActive ? 'xp-title-bar' : 'xp-title-bar-inactive'}`}>
      <span className="font-bold text-[13px]">Aniket_Patil_About_Me.doc - WordPad</span>
      <div className="flex gap-1">
        <button className="xp-control-btn" onClick={onMinimize}>_</button>
        <button className="xp-control-btn" onClick={onMaximize}>{isMaximized ? '❐' : '□'}</button>
        <button className="xp-control-btn xp-close" onClick={onClose}>×</button>
      </div>
    </div>
    <div className="bg-[#ece9d8] border-b border-gray-400 px-3 py-1 text-[11px]">File　 Edit　 View　 Insert　 Format　 Help</div>
    <div className="flex-1 overflow-y-auto bg-[#c0c0c0] p-4 flex justify-center">
      <article className="bg-white text-black w-full max-w-[820px] min-h-full shadow-xl p-8 md:p-12 text-[13px] leading-relaxed">
        <header className="text-center border-b-2 border-blue-700 pb-4 mb-6">
          <h1 className="text-3xl font-bold text-blue-800">Aniket Patil</h1>
          <p>Java Developer | Backend & Software Development</p>
          <p className="text-xs mt-2">Pune, Maharashtra · +91-9421379767 · patilaniket7757@gmail.com</p>
          <p className="text-xs">github.com/Patilanikett · linkedin.com/in/aniketpatil-</p>
        </header>
        <h2 className="font-bold text-blue-800 text-lg mb-2">Profile</h2>
        <p className="mb-5">Computer Engineering graduate with a strong interest in software and backend development. Skilled in Java, Python, JavaScript, SQL, Spring Boot, Django, React and React Native. Interested in building maintainable applications and scalable backend systems.</p>
        <h2 className="font-bold text-blue-800 text-lg mb-2">Experience</h2>
        <ul className="list-disc pl-5 mb-5 space-y-2">
          <li><b>Software Engineer Intern — PMIS Business Analytics Pvt Ltd</b> (Feb 2025 – Aug 2025)<br/>Contributed to data-driven web applications, core logic implementation, project coordination and MySQL backend management.</li>
          <li><b>Python Developer Intern — Elite Softwares</b> (Dec 2024 – Feb 2025)<br/>Worked with Python and Django on client projects and developed a school website using Django, HTML, CSS and Bootstrap.</li>
          <li><b>Software Engineer Intern — Operand Technologies & IT Solutions</b> (Jul 2022 – Sep 2022)<br/>Worked on ride-hailing application features including booking, driver matching and fare calculation; built Java backend services and integrated secure APIs.</li>
        </ul>
        <h2 className="font-bold text-blue-800 text-lg mb-2">Projects</h2>
        <ul className="list-disc pl-5 mb-5 space-y-2">
          <li><b>Worker GO:</b> React Native / Expo Router mobile app for worker profiles, skill selection and personalized job listings.</li>
          <li><b>Scalable Order Ingestion System:</b> Node.js, Express, PostgreSQL sharding, Redis, BullMQ, Google Cloud Storage and Docker.</li>
          <li><b>CI/CD Pipeline:</b> Docker and Jenkins automation with testing and monitoring; reduced deployment time by 60%.</li>
          <li><b>Personalized News Aggregator:</b> React and Node.js app that personalizes news using interests, history and trends.</li>
        </ul>
        <h2 className="font-bold text-blue-800 text-lg mb-2">Education</h2>
        <p className="mb-1"><b>Bachelor of Engineering, Computer Engineering</b> — Dr. D. Y. Patil College of Engineering and Innovation, Pune (2023–2026), CGPA 8.9</p>
        <p className="mb-5"><b>Diploma in Information Technology</b> — Puranmal Lahoti Government Polytechnic, Latur (2023), 85.50%</p>
        <h2 className="font-bold text-blue-800 text-lg mb-2">Technical Skills</h2>
        <p className="mb-5">Java, Python, JavaScript, SQL, HTML, CSS, Spring Boot, Django, React Native, React.js, Spring MVC, layered architecture and maintainable services.</p>
        <h2 className="font-bold text-blue-800 text-lg mb-2">Certifications & Coding</h2>
        <p>Master Spring, Spring Boot, REST, JPA and Hibernate · Mastering System Design</p>
        <p>CodeChef: codechef.com/users/aniketpatil95 · HackerRank: hackerrank.com/profile/patilaniket7757</p>
      </article>
    </div>
    <div className="px-3 py-1 bg-[#ece9d8] border-t text-[10px] text-gray-600">Aniket_Patil_About_Me.doc　　Ready</div>
  </div>
);
export default XPWordDocument;
