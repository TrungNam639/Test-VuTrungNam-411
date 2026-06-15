export interface VideoData {
  id: string;
  videoUrl: string;
  authorName: string;
  description: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
}

export const mockVideos: VideoData[] = [
  {
    id: '1',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    authorName: '@big_buck_bunny',
    description: 'Trải nghiệm animation kinh điển đời đầu 🐰 #animation #classic',
    likesCount: 1200,
    commentsCount: 88,
    sharesCount: 45,
  },
  {
    id: '2',
    videoUrl: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
    authorName: '@weekend_vibes',
    description: 'Cuối tuần rồi quẩy lên thôi anh em ơi! 🎉 #friday #chill',
    likesCount: 850,
    commentsCount: 42,
    sharesCount: 12,
  },
  {
    id: '3',
    videoUrl: 'https://media.w3.org/2010/05/sintel/trailer.mp4',
    authorName: '@sintel_official',
    description: 'Trailer phim hoạt hình Sintel cực đỉnh đồ họa. #cgi #blender',
    likesCount: 3400,
    commentsCount: 230,
    sharesCount: 95,
  },
];