"use client";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white text-center p-4 mt-8">
      <p className="mb-2">Connect with me:</p>
      <div className="flex justify-center gap-4 text-sm">
        <a href="https://wa.me/your-number" target="_blank" className="hover:underline">WhatsApp</a>
        <a href="https://facebook.com/yourprofile" target="_blank" className="hover:underline">Facebook</a>
        <a href="https://linkedin.com/in/yourprofile" target="_blank" className="hover:underline">LinkedIn</a>
        <a href="https://instagram.com/yourprofile" target="_blank" className="hover:underline">Instagram</a>
        <a href="https://tiktok.com/@yourprofile" target="_blank" className="hover:underline">TikTok</a>
      </div>
    </footer>
  );
}
