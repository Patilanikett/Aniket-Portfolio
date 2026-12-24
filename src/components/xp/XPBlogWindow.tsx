import XPWindow from '@/components/xp/XPWindow';
import NotepadIcon from '@/assets/xp/icons/notepad_icon.png';

interface XPBlogWindowProps {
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

const journalEntries = [
  {
    date: 'DEVELOPER PROFILE',
    title: 'Hello, I’m Aniket Patil',
    body: 'I am a Computer Engineering graduate based in Pune, Maharashtra, focused on Java development, backend engineering and building practical software. I enjoy understanding how applications work end to end and turning ideas into reliable products.',
    tags: ['Java', 'Backend Development', 'Software Engineering'],
  },
  {
    date: 'CURRENT LEARNING',
    title: 'Growing as a Backend Developer',
    body: 'My learning journey includes Java, Java 8, Spring Boot, REST APIs, SQL, data structures, system design and cloud fundamentals. I am also exploring Python and Generative AI while strengthening my core software engineering skills.',
    tags: ['Spring Boot', 'System Design', 'GenAI'],
  },
  {
    date: 'PROJECT NOTES',
    title: 'Building Systems, Not Just Screens',
    body: 'One project I have been developing is a scalable order ingestion system using Node.js, Express, PostgreSQL, Redis, BullMQ, Google Cloud Storage and Docker. It explores file uploads, validation, background jobs and database sharding.',
    tags: ['PostgreSQL', 'Redis', 'BullMQ', 'Google Cloud'],
  },
];

const XPBlogWindow = ({
  onClose,
  onMinimize,
  onMaximize,
  onFocus,
  zIndex = 1,
  isMaximized = false,
  isActive = true,
  onPositionChange,
  onSizeChange,
}: XPBlogWindowProps) => (
  <XPWindow
    title="Aniket's Developer Journal - Notepad"
    icon={<img src={NotepadIcon} alt="Notepad" className="w-4 h-4" />}
    onClose={onClose}
    onMinimize={onMinimize}
    onMaximize={onMaximize}
    onFocus={onFocus}
    zIndex={zIndex}
    isMaximized={isMaximized}
    isActive={isActive}
    onPositionChange={onPositionChange}
    onSizeChange={onSizeChange}
    className="bg-[#f3f3ed]"
  >
    <div className="flex items-center gap-4 px-3 py-1 bg-[#ece9d8] border-b border-[#b8b5a5] text-[11px] text-black">
      <span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span>
    </div>
    <div className="flex-1 min-h-0 overflow-y-auto bg-[#f5f5ef] p-4 md:p-7 text-[#202020]">
      <div className="mx-auto max-w-3xl">
        <header className="border-b-2 border-[#245edb] pb-4 mb-5">
          <p className="text-[10px] tracking-[0.2em] text-[#245edb] font-bold">PERSONAL DEVELOPER JOURNAL</p>
          <h1 className="text-2xl md:text-3xl font-bold mt-2">Notes from my development journey</h1>
          <p className="text-xs mt-2 text-gray-600">Aniket Patil · Pune, Maharashtra, India</p>
          <p className="text-sm mt-3 leading-relaxed">A place to share what I am learning, the systems I am building and the engineering ideas I am exploring.</p>
        </header>
        <div className="space-y-4">
          {journalEntries.map((entry) => (
            <article key={entry.title} className="bg-white border border-[#b8c6d8] shadow-sm p-4 md:p-5">
              <p className="text-[9px] font-bold tracking-[0.16em] text-[#245edb]">{entry.date}</p>
              <h2 className="text-lg font-bold mt-1 mb-2">{entry.title}</h2>
              <p className="text-sm leading-6 text-gray-700">{entry.body}</p>
              <div className="flex flex-wrap gap-2 mt-3">
                {entry.tags.map((tag) => <span key={tag} className="px-2 py-1 text-[10px] bg-[#e8f0fe] text-[#174ea6] border border-[#c5d7f5]">{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
        <footer className="mt-5 border-t border-[#c7c7c7] pt-4 text-xs text-gray-600">
          <p>Connect with me: <a className="text-blue-700 underline" href="mailto:patilaniket7757@gmail.com">patilaniket7757@gmail.com</a></p>
          <div className="flex flex-wrap gap-4 mt-2">
            <a className="text-blue-700 underline" href="https://github.com/patilanikett" target="_blank" rel="noreferrer">GitHub</a>
            <a className="text-blue-700 underline" href="https://www.linkedin.com/in/aniketpatil-/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </footer>
      </div>
    </div>
    <div className="px-3 py-1 bg-[#ece9d8] border-t border-[#b8b5a5] text-[10px] text-gray-600">Developer Journal　　Ready</div>
  </XPWindow>
);

export default XPBlogWindow;
