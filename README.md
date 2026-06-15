## Cách Xử Lý Logic Auto Play/Pause Khi Cuộn Trang

Để tối ưu hóa hiệu năng hiển thị và mang lại trải nghiệm cuộn mượt mà dự án sử dụng **Intersection Observer API** tích hợp trực tiếp trong React `useEffect` của từng `VideoCard` thay vì bắt sự kiện `onScroll` truyền thống.

### Cơ chế hoạt động:
* **Khởi tạo Bộ giám sát (Observer):** Mỗi một thẻ video được cấu hình một `IntersectionObserver` riêng với cấu hình:
  ```typescript
  const options = {
    root: null,       // Sử dụng viewport của trình duyệt làm khung bao
    threshold: 0.6,   // Kích hoạt logic khi video hiển thị từ 60% diện tích trở lên
  };
Khi cuộn video VÀO tầm nhìn (entry.isIntersecting): Trình duyệt nhận diện video hiện tại đã chiếm trên 60% màn hình, lập tức gọi hàm .play() của HTML5 Video để tự động phát và cập nhật trạng thái giao diện (isPlaying = true).

Khi cuộn video KHUẤT tầm nhìn: Ngay khi video bị cuộn trôi qua (diện tích hiển thị dưới mức quy định), trình duyệt sẽ lập tức gọi hàm .pause() và chuyển trạng thái giao diện (isPlaying = false).








This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

