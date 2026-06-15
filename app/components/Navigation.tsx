import { Home, Compass, User } from 'lucide-react'; 

export default function Navigation() {
  const navItems = [
    { icon: <Home className="w-6 h-6" />, label: 'Trang chủ', active: true },
    { icon: <Compass className="w-6 h-6" />, label: 'Khám phá', active: false },
    { icon: <User className="w-6 h-6" />, label: 'Hồ sơ', active: false },
  ];

  return (
    <nav className="
      /* Mobile: Cố định dưới đáy */
      fixed bottom-0 left-0 right-0 h-16 bg-black border-t border-zinc-800 flex justify-around items-center z-50 text-gray-400
      /* PC (md): Biến thành Sidebar đứng cố định bên trái, không bị co giãn */
      md:relative md:h-full md:w-64 md:border-t-0 md:border-r md:flex-col md:justify-start md:items-start md:p-6 md:gap-4 md:flex-shrink-0
    ">
      <div className="hidden md:block text-white font-bold text-xl mb-8 px-4 select-none">
        VideoFeed
      </div>

      <div className="flex w-full justify-around items-center md:flex-col md:gap-2 md:items-start">
        {navItems.map((item, index) => (
          <button
            key={index}
            className={`
              flex flex-col items-center justify-center py-1 transition-colors w-20
              md:flex-row md:justify-start md:gap-4 md:px-4 md:py-3 md:w-full md:rounded-xl md:hover:bg-zinc-900
              ${item.active ? 'text-white font-semibold md:bg-zinc-900' : 'hover:text-white'}
            `}
          >
            {item.icon}
            <span className="text-[10px] mt-0.5 md:text-base md:mt-0">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}