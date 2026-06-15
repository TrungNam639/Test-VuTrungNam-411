import Navigation from './components/Navigation';
import VideoCard from './components/VideoCard';
import { mockVideos } from './data/MockVideos';

export default function Home() {
  return (
    <div className="w-full h-screen bg-[#121212] flex flex-col md:flex-row overflow-hidden">
      
      <Navigation />

      <main className="flex-1 flex justify-center items-center bg-[#1a1a1a] pb-16 md:pb-0 h-full">
        
        <div className="w-full h-full md:max-w-[450px] md:h-[90vh] flex flex-col overflow-y-scroll snap-y snap-mandatory no-scrollbar md:rounded-xl md:border md:border-zinc-800">
          {mockVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>

      </main>
    </div>
  );
}