'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Loader2, Lock, Plus, Trash2, Unlock } from 'lucide-react';
import type { ProjectItem } from './data';

interface AdminDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onProjectsChanged: () => void;
}

const emptyForm = {
  title: '',
  description: '',
  tech: '',
  repoUrl: '',
  liveUrl: '',
  imageUrl: '',
  featured: false,
};

export function AdminDialog({ open, onOpenChange, onProjectsChanged }: AdminDialogProps) {
  const [authed, setAuthed] = useState(false);
  const [pass, setPass] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadProjects = useCallback(async () => {
    try {
      const res = await fetch('/api/projects', { cache: 'no-store' });
      if (res.ok) setProjects(await res.json());
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    if (open && authed) void loadProjects();
  }, [open, authed, loadProjects]);

  const handleAuth = async () => {
    setError('');
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-pass': pass },
      body: JSON.stringify({ title: '__ping__', description: 'ping' }),
    });
    if (res.status === 401) {
      setError('Wrong passphrase. Try again.');
      return;
    }
    // ping succeeded (created) — remove it immediately
    const created = await res.json();
    if (created?.id) {
      await fetch(`/api/projects/${created.id}`, {
        method: 'DELETE',
        headers: { 'x-admin-pass': pass },
      });
    }
    setAuthed(true);
    void loadProjects();
  };

  const handleAdd = async () => {
    setError('');
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-pass': pass },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Failed to save the project.');
        return;
      }
      setForm(emptyForm);
      await loadProjects();
      onProjectsChanged();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/projects/${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-pass': pass },
    });
    await loadProjects();
    onProjectsChanged();
  };

  const field =
    'border-white/10 bg-white/5 text-[#f2f2ee] placeholder:text-[#8f8f8a]/50 focus-visible:ring-[#d9ff3f]/50';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-[#121214] text-[#f2f2ee] sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold">
            Project <span className="text-[#d9ff3f]">admin</span>
          </DialogTitle>
          <DialogDescription className="text-[#8f8f8a]">
            {authed
              ? 'Add a new project to your portfolio, or remove an old one.'
              : 'Enter your passphrase to manage portfolio projects.'}
          </DialogDescription>
        </DialogHeader>

        {!authed ? (
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="admin-pass" className="text-[#b5b5b0]">
                Passphrase
              </Label>
              <Input
                id="admin-pass"
                type="password"
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAuth()}
                placeholder="Enter admin passphrase"
                className={field}
              />
              <p className="font-mono text-[11px] text-[#8f8f8a]/70">
                Default: <span className="text-[#d9ff3f]">aswin-2026</span> (change later via
                ADMIN_PASSPHRASE)
              </p>
            </div>
            {error && <p className="text-sm text-[#ff5c5c]">{error}</p>}
            <Button
              onClick={handleAuth}
              className="w-full bg-[#d9ff3f] font-semibold text-[#0a0a0b] hover:bg-[#e6ff70]"
            >
              <Unlock className="mr-2 h-4 w-4" /> Unlock admin
            </Button>
          </div>
        ) : (
          <div className="space-y-5 py-2">
            <div className="space-y-2">
              <Label htmlFor="p-title" className="text-[#b5b5b0]">
                Title *
              </Label>
              <Input
                id="p-title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="My Awesome Project"
                className={field}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-desc" className="text-[#b5b5b0]">
                Description *
              </Label>
              <Textarea
                id="p-desc"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="What does it do? What did you build it with? Any metrics?"
                rows={3}
                className={field}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="p-tech" className="text-[#b5b5b0]">
                Tech stack (comma separated)
              </Label>
              <Input
                id="p-tech"
                value={form.tech}
                onChange={(e) => setForm({ ...form, tech: e.target.value })}
                placeholder="Python, FastAPI, React"
                className={field}
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="p-repo" className="text-[#b5b5b0]">
                  GitHub repo URL
                </Label>
                <Input
                  id="p-repo"
                  value={form.repoUrl}
                  onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                  placeholder="https://github.com/aswin-c123/..."
                  className={field}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="p-live" className="text-[#b5b5b0]">
                  Live URL
                </Label>
                <Input
                  id="p-live"
                  value={form.liveUrl}
                  onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  placeholder="https://..."
                  className={field}
                />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
              <Label htmlFor="p-featured" className="text-[#b5b5b0]">
                Mark as featured
              </Label>
              <Switch
                id="p-featured"
                checked={form.featured}
                onCheckedChange={(v) => setForm({ ...form, featured: v })}
              />
            </div>

            {error && <p className="text-sm text-[#ff5c5c]">{error}</p>}

            <Button
              onClick={handleAdd}
              disabled={saving}
              className="w-full bg-[#d9ff3f] font-semibold text-[#0a0a0b] hover:bg-[#e6ff70]"
            >
              {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
              Add project
            </Button>

            <div className="space-y-2 border-t border-white/10 pt-4">
              <p className="font-mono text-xs uppercase tracking-widest text-[#8f8f8a]">
                Existing projects ({projects.length})
              </p>
              <ScrollArea className="max-h-48 rounded-lg border border-white/10">
                <div className="divide-y divide-white/5">
                  {projects.map((p) => (
                    <div key={p.id} className="flex items-center justify-between gap-3 px-3 py-2.5">
                      <span className="truncate text-sm text-[#f2f2ee]">{p.title}</span>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="shrink-0 text-[#8f8f8a] transition-colors hover:text-[#ff5c5c]"
                        aria-label={`Delete ${p.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  {projects.length === 0 && (
                    <p className="px-3 py-4 text-sm text-[#8f8f8a]">No projects found.</p>
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        )}

        {authed && (
          <p className="flex items-center gap-1.5 font-mono text-[11px] text-[#8f8f8a]/70">
            <Lock className="h-3 w-3" /> Session locked to this dialog only.
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
