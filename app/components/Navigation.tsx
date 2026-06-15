import { Home, Compass, User } from 'lucide-react'; 

export default function Navigation() {
  const navItems = [
    { icon: <Home className="w-6 h-6" />, label: 'Trang chủ', active: true },
    { icon: <Compass className="w-6 h-6" />, label: 'Khám phá', active: false },
    { icon: <User className="w-6 h-6" />, label: 'Hồ sơ', active: false },
  ];

  return (
    <nav className="
      /* Mobile: Hiển thị ở đáy màn hình */
      fixed bottom-0 left-0 right-0 h-16 bg-black border-t border-zinc-800 flex justify-around items-center z-50 text-gray-400
      /* PC: Chuyển thành Sidebar bên trái */
      md:sticky md:top-0 md:h-screen md:w-64 md:border-t-0 md:border-r md:flex-col md:justify-start md:items-start md:p-6 md:gap-4
    ">
      <div className="hidden md:block text-white font-bold text-xl mb-8 px-3">
        VideoFeed
      </div>

      {navItems.map((item, index) => (
        <button
          key={index}
          className={`
            flex flex-col items-center justify-center w-full py-2 transition-colors
            md:flex-row md:justify-start md:gap-4 md:px-4 md:py-3 md:rounded-xl md:hover:bg-zinc-900
            ${item.active ? 'text-white font-semibold md:bg-zinc-900' : 'hover:text-white'}
          `}
        >
          {item.icon}
          <span className="text-[10px] mt-1 md:text-base md:mt-0">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}