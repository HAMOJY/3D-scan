import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Scan, QrCode, Globe, Smartphone, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-32 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white">
            SCAN OBJECTS.<br />
            <span className="text-orange-500">DEPLOY IN AR.</span>
          </h1>
        </motion.div>
        
        <motion.p 
          className="text-xl text-zinc-400 max-w-2xl mx-auto font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          The complete ecosystem for 3D scanning and instant WebAR deployment. 
          Capture reality, generate QR codes, and share experiences anywhere.
        </motion.p>

        <motion.div 
          className="flex flex-wrap justify-center gap-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link to="/auth">
            <Button size="lg" className="bg-white text-black hover:bg-zinc-200 text-lg px-8 py-6 font-bold rounded-full">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Button size="lg" variant="outline" className="text-lg px-8 py-6 font-bold rounded-full border-zinc-700">
            View Demo
          </Button>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          {
            icon: Scan,
            title: "High-End Scanning",
            desc: "Native iOS Object Capture integration for photorealistic 3D models."
          },
          {
            icon: QrCode,
            title: "Instant QR Deployment",
            desc: "Generate dynamic QR codes that link directly to WebAR experiences."
          },
          {
            icon: Globe,
            title: "Universal WebAR",
            desc: "View in AR on any device without installing an app. iOS & Android supported."
          }
        ].map((feature, i) => (
          <motion.div
            key={i}
            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800/50 hover:border-orange-500/50 transition-colors group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-black transition-colors">
              <feature.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
            <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Workflow Section */}
      <section className="bg-zinc-900 rounded-[3rem] p-12 md:p-24 overflow-hidden relative">
        <div className="relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              From Physical to Digital in Minutes.
            </h2>
            <div className="space-y-6">
              {[
                "Define scan boundaries with Bounding Box UI",
                "Capture 360° high-resolution images",
                "Cloud-based USDZ & GLB reconstruction",
                "Instant WebAR landing page generation"
              ].map((step, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-500 flex items-center justify-center text-xs font-bold mt-1">
                    {i + 1}
                  </div>
                  <p className="text-zinc-300 font-medium">{step}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square bg-zinc-800 rounded-3xl border border-zinc-700 flex items-center justify-center overflow-hidden">
             {/* Placeholder for 3D Preview */}
             <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent" />
             <Smartphone className="w-32 h-32 text-zinc-700" />
             <div className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-zinc-500 uppercase font-bold tracking-widest">Processing</p>
                    <p className="text-sm font-bold">Vintage Camera Scan</p>
                  </div>
                  <div className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent animate-spin" />
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
