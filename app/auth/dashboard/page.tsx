import Image from "next/image";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-white px-4 py-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-black">Menu</h1>

        <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-white shadow">
          <Image src="/burger.png" alt="avatar" width={56} height={56} className="object-cover" />
        </div>
      </div>

      <div className="mt-6">
        <div className="relative">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="6" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          <input
            type="search"
            placeholder=""
            className="w-full bg-[#f3f3f3] rounded-full py-3 pl-12 pr-4 text-sm placeholder-gray-400"
          />
        </div>

        <div className="mt-4 flex items-center gap-4 overflow-x-auto pb-2">
          {['All', 'Pizza', 'Chicken', 'Shawarma'].map((label, idx) => (
            <div key={label} className="flex-shrink-0 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full overflow-hidden bg-white shadow flex items-center justify-center">
                <Image src="/burger.png" alt={label} width={56} height={56} className="object-cover" />
              </div>
              <span className="text-xs mt-2 text-black">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold text-black">Main</h2>

          <div className="mt-4 flex gap-4 items-start">
            <div className="flex-1 bg-[#111827] text-black rounded-2xl p-4 flex items-center gap-4">
              <div className="w-28 h-28 rounded-lg overflow-hidden bg-white">
                <Image src="/burger.png" alt="offer" width={112} height={112} className="object-cover" />
              </div>
              <div>
                <p className="text-sm font-medium">Today's offer</p>
                <p className="text-xs opacity-80 mt-2">Free Cup of Ice Cream on all orders above Rs 2000</p>
              </div>
            </div>

            <div className="w-32 flex items-center justify-center">
              <Image src="/burger.png" alt="cup" width={128} height={128} className="object-cover rounded-xl" />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold text-black">Popular</h2>

          <div className="mt-4 grid grid-cols-2 gap-4">
            {[{price:'Rs 1000'},{price:'Rs 1,500'}].map((item, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-white shadow">
                <div className="relative p-3">
                  <div className="rounded-full w-36 h-36 overflow-hidden mx-auto">
                    <Image src="/burger.png" alt={`dish${i}`} width={144} height={144} className="object-cover" />
                  </div>
                  <div className="absolute bottom-3 left-3 bg-black text-white text-xs px-2 py-1 rounded">{item.price}</div>
                  <div className="absolute bottom-3 right-3 bg-[#b86a5b] text-white w-7 h-7 rounded-full flex items-center justify-center text-sm">+</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
