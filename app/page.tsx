import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-[#fff5f6] overflow-hidden">
        <div className="relative z-10 px-12 md:px-24 max-w-4xl">
          <span className="uppercase tracking-[0.4em] text-pink-400 font-semibold mb-4 block text-xs italic">The New Era of Beauty</span>
          <h1 className="text-6xl md:text-8xl font-serif mb-6 italic leading-tight text-gray-900 font-bold tracking-tighter">Glow <span className="text-pink-300">&</span> Grace</h1>
          <p className="text-gray-600 text-lg mb-10 max-w-md leading-relaxed">Koleksi kosmetik premium untuk merayakan kecantikan unikmu dengan formulasi berkualitas tinggi.</p>
          <Link href="/products" className="bg-pink-400 text-white px-12 py-4 rounded-full font-bold hover:bg-pink-500 transition-all shadow-md inline-block uppercase tracking-widest text-xs">Explore Collection</Link>
        </div>
        <div className="absolute -right-20 bottom-0 w-[50%] h-[90%] bg-[url('https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1000')] bg-cover bg-center opacity-40 rounded-l-[100px] hidden md:block"></div>
      </section>

      {/* Categories */}
      <section className="py-24 px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-serif mb-16 italic text-gray-800 font-bold tracking-widest uppercase">Shop By Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <CategoryCard
            title="Face"
            img="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=800"
            link="/products?cat=foundation"
          />
          <CategoryCard
            title="Lips"
            img="https://images.unsplash.com/photo-1665625771509-072025eb2d47?q=80&w=2070"
            link="/products?cat=lipstick"
          />
          <CategoryCard
            title="Eyes"
            img="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=800"
            link="/products?cat=eyeliner"
          />
        </div>
      </section>

      {/* Brand Story  */}
      <section className="py-24 bg-[#fffafa] px-8 border-y border-pink-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-pink-300 uppercase tracking-widest text-xs font-bold mb-4 block">Our Story</span>
            <h2 className="text-4xl font-serif mb-8 italic text-gray-800 font-bold">Kecantikan yang Menginspirasi</h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-sm">
              <p>Glow & Grace lahir untuk menghadirkan produk makeup yang merawat kesehatan kulit. Kami percaya setiap sapuan warna adalah bentuk apresiasi diri.</p>
              <div className="flex gap-8">
                <div><h4 className="text-pink-400 font-bold text-xl italic">100%</h4><p className="text-[10px] uppercase tracking-widest">Cruelty Free</p></div>
                <div><h4 className="text-pink-400 font-bold text-xl italic">Premium</h4><p className="text-[10px] uppercase tracking-widest">Organic Ingredients</p></div>
              </div>
            </div>
          </div>
          {/* */}
          <div className="relative">
            <img
              src="https://plus.unsplash.com/premium_photo-1683120952553-af3ec9cd60c0?w=1000"
              className="relative rounded-[60px] shadow-2xl z-10 w-full h-[500px] object-cover"
              alt="Glow & Grace Philosophy Illustration"
            />
          </div>
        </div>
      </section>

      {/* Beauty Guide */}
      <section className="py-24 px-8 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-serif italic text-gray-800 mb-16 font-bold">Beauty Guide</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-10 bg-white border border-pink-100 rounded-[40px] hover:shadow-2xl transition-all">
            <div className="text-4xl mb-6">✨</div>
            <h4 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-widest">Skin Prep</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Gunakan pelembap agar foundation menempel sempurna dan tahan lama.</p>
          </div>
          <div className="p-10 bg-white border border-pink-100 rounded-[40px] hover:shadow-2xl transition-all">
            <div className="text-4xl mb-6">💄</div>
            <h4 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-widest">Lip Care</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Eksfoliasi bibir secara rutin agar lipstick tampak lebih halus dan merata.</p>
          </div>
          <div className="p-10 bg-white border border-pink-100 rounded-[40px] hover:shadow-2xl transition-all">
            <div className="text-4xl mb-6">👁️</div>
            <h4 className="font-bold text-gray-800 mb-4 uppercase text-xs tracking-widest">Eye Definition</h4>
            <p className="text-xs text-gray-500 leading-relaxed">Gunakan eyeliner dengan garis tipis untuk hasil natural yang dramatis.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function CategoryCard({ title, img, link }: { title: string, img: string, link: string }) {
  return (
    <Link href={link} className="group relative h-[450px] overflow-hidden rounded-[40px] block shadow-lg">
      <img src={img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={title} />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
      <div className="absolute bottom-10 left-10 text-white">
        <h3 className="text-4xl font-serif italic mb-3 tracking-wide">{title}</h3>
        <span className="text-xs uppercase tracking-[0.3em] border-b border-white pb-1 font-medium italic">Shop Now</span>
      </div>
    </Link>
  );
}