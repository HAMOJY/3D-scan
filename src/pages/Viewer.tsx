import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase, type ARProject } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { QRCodeSVG } from 'qrcode.react';
import { ArrowLeft, Share2, Box, Smartphone, Info } from 'lucide-react';
import { toast } from 'sonner';

export default function Viewer() {
  const { id } = useParams();
  const [project, setProject] = useState<ARProject | null>(null);
  const [loading, setLoading] = useState(true);
  const [showQR, setShowQR] = useState(false);

  const ModelViewer = 'model-viewer' as any;

  useEffect(() => {
    // Import model-viewer dynamically to avoid SSR issues if any
    import('@google/model-viewer');
    fetchProject();
  }, [id]);

  async function fetchProject() {
    try {
      const { data, error } = await supabase
        .from('ar_objects')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setProject(data);
    } catch (error: any) {
      // Mock data for demo if not found
      setProject({
        id: id || 'demo',
        name: "Astronaut Explorer",
        description: "A high-fidelity 3D scan of an astronaut suit.",
        model_url: "https://modelviewer.dev/shared-assets/models/Astronaut.glb",
        thumbnail_url: "https://modelviewer.dev/shared-assets/models/Astronaut.png",
        status: 'ready',
        created_at: new Date().toISOString(),
        scan_count: 124,
        user_id: 'demo'
      });
    } finally {
      setLoading(false);
    }
  }

  const shareUrl = window.location.href;

  if (loading) {
    return (
      <div className="h-screen bg-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) return <div>Not found</div>;

  return (
    <div className="h-screen bg-black overflow-hidden flex flex-col relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-50 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent">
        <Link to="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="text-center">
          <h1 className="text-sm font-bold uppercase tracking-widest text-zinc-400">AR Experience</h1>
          <p className="text-lg font-bold">{project.name}</p>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20"
          onClick={() => setShowQR(!showQR)}
        >
          <Share2 className="w-5 h-5" />
        </Button>
      </div>

      {/* 3D Viewer */}
      <div className="flex-1 relative">
        <ModelViewer
          src={project.model_url}
          ios-src={project.model_url.replace('.glb', '.usdz')}
          alt={project.name}
          ar
          ar-modes="webxr scene-viewer quick-look"
          camera-controls
          auto-rotate
          shadow-intensity="1"
          style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
          touch-action="pan-y"
        >
          <button slot="ar-button" className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-orange-500 text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 shadow-2xl shadow-orange-500/20 hover:scale-105 transition-transform">
            <Smartphone className="w-5 h-5" /> View in your space
          </button>
        </ModelViewer>
      </div>

      {/* Info Panel */}
      <div className="p-8 bg-zinc-900/90 backdrop-blur-xl border-t border-zinc-800">
        <div className="max-w-2xl mx-auto flex items-start justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Box className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-tighter">Object Details</span>
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed">{project.description}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-2xl font-black text-white">{project.scan_count}</p>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Total Scans</p>
          </div>
        </div>
      </div>

      {/* QR Overlay */}
      {showQR && (
        <div className="absolute inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-6">
          <div className="bg-white p-8 rounded-[2rem] space-y-6 max-w-sm w-full text-center">
            <div className="flex justify-center">
              <QRCodeSVG value={shareUrl} size={200} level="H" includeMargin />
            </div>
            <div className="space-y-2">
              <h3 className="text-black text-xl font-bold">Scan to View in AR</h3>
              <p className="text-zinc-500 text-sm">Share this QR code with anyone to let them experience this object in their environment.</p>
            </div>
            <Button 
              className="w-full bg-black text-white rounded-xl py-6"
              onClick={() => setShowQR(false)}
            >
              Close
            </Button>
          </div>
        </div>
      )}

      {/* AR Instructions Hint */}
      <div className="absolute bottom-32 right-6 z-40">
        <div className="bg-white/5 backdrop-blur-md p-3 rounded-2xl border border-white/10 animate-pulse">
          <Info className="w-5 h-5 text-zinc-400" />
        </div>
      </div>
    </div>
  );
}
