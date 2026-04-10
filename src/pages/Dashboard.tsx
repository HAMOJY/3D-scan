import { useState, useEffect } from 'react';
import { supabase, type ARProject } from '@/lib/supabase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Scan, ExternalLink, QrCode, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [projects, setProjects] = useState<ARProject[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const { data, error } = await supabase
        .from('ar_objects')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  // Mock upload for demo purposes
  async function handleMockUpload() {
    const mockProject: Partial<ARProject> = {
      name: `Scan ${projects.length + 1}`,
      description: "A high-quality 3D scan of a physical object.",
      status: 'ready',
      model_url: 'https://modelviewer.dev/shared-assets/models/Astronaut.glb',
      thumbnail_url: 'https://picsum.photos/seed/ar/400/300',
      scan_count: 0
    };

    try {
      const { data, error } = await supabase
        .from('ar_objects')
        .insert([mockProject])
        .select();

      if (error) throw error;
      setProjects([data[0], ...projects]);
      toast.success("New scan added successfully!");
    } catch (error: any) {
      toast.error("Supabase not configured. This is a demo view.");
      // Add to local state for demo
      setProjects([{ ...mockProject, id: Math.random().toString(), created_at: new Date().toISOString() } as ARProject, ...projects]);
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Scans</h1>
          <p className="text-zinc-400">Manage and deploy your 3D objects.</p>
        </div>
        <Button onClick={handleMockUpload} className="bg-orange-500 hover:bg-orange-600 text-black font-bold gap-2">
          <Plus className="w-4 h-4" /> New Scan
        </Button>
      </div>

      {loading ? (
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <Card key={i} className="bg-zinc-900 border-zinc-800">
              <Skeleton className="h-48 w-full rounded-t-xl bg-zinc-800" />
              <CardHeader>
                <Skeleton className="h-6 w-3/4 bg-zinc-800" />
                <Skeleton className="h-4 w-1/2 bg-zinc-800" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="text-center py-24 border-2 border-dashed border-zinc-800 rounded-3xl">
          <Scan className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">No scans yet</h3>
          <p className="text-zinc-500 mb-6">Start by capturing your first 3D object.</p>
          <Button onClick={handleMockUpload} variant="outline" className="border-zinc-700">
            Create Sample Scan
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="bg-zinc-900 border-zinc-800 overflow-hidden group hover:border-orange-500/50 transition-all">
              <div className="relative h-48 bg-zinc-800 overflow-hidden">
                <img 
                  src={project.thumbnail_url} 
                  alt={project.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4">
                  <Badge className={project.status === 'ready' ? 'bg-green-500/20 text-green-500 border-green-500/20' : 'bg-orange-500/20 text-orange-500 border-orange-500/20'}>
                    {project.status.toUpperCase()}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {project.name}
                  <span className="text-xs text-zinc-500 font-normal">
                    {new Date(project.created_at).toLocaleDateString()}
                  </span>
                </CardTitle>
                <CardDescription className="line-clamp-2">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Link to={`/view/${project.id}`} className="flex-1">
                  <Button variant="secondary" className="w-full gap-2 text-xs">
                    <ExternalLink className="w-3 h-3" /> View AR
                  </Button>
                </Link>
                <Button variant="outline" size="icon" className="border-zinc-800 hover:bg-zinc-800">
                  <QrCode className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="border-zinc-800 hover:text-red-500 hover:bg-red-500/10">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
