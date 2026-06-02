export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white mt-16">
      <div className="max-w-5xl mx-auto px-4 py-6 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          © 2568 วิศวะจุฬา รุ่น 2521
        </span>
        <div className="flex gap-6">
          <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-700">
            ติดต่อผู้ดูแล
          </span>
          <span className="text-sm text-gray-500 cursor-pointer hover:text-gray-700">
            นโยบายความเป็นส่วนตัว
          </span>
        </div>
      </div>
    </footer>
  )
}