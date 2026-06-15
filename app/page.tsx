import Navigation from './components/Navigation';
import VideoCard from './components/VideoCard';
import { mockVideos } from './data/MockVideos';

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#121212] flex flex-col md:flex-row">
      <Navigation />

      <main className="flex-1 flex justify-center items-center pb-16 md:pb-0 md:py-4">
        <div className="w-full h-[calc(100vh-64px)] md:max-w-[450px] md:h-[90vh] flex flex-col overflow-y-scroll snap-y snap-mandatory no-scrollbar md:rounded-xl">
          {mockVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </main>
    </div>
  );
}