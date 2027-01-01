import { ExternalLink } from 'lucide-react';
import { Modal } from './Modal';

// Aceita links do YouTube, do Google Drive ou um ficheiro de vídeo (.mp4/.webm)
function toEmbed(url) {
  if (!url) return null;
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0` };
  const drive = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return { kind: 'iframe', src: `https://drive.google.com/file/d/${drive[1]}/preview` };
  const loom = url.match(/loom\.com\/share\/([\w-]+)/);
  if (loom) return { kind: 'iframe', src: `https://www.loom.com/embed/${loom[1]}` };
  return { kind: 'video', src: url };
}

export function VideoModal({ project, onClose }) {
  const embed = toEmbed(project?.video);
  return (
    <Modal isOpen={!!project} onClose={onClose} label={`Demonstração de ${project?.title ?? ''}`} className="max-w-5xl">
      {project && (
        <div>
          <div className="aspect-video w-full overflow-hidden bg-black sm:rounded-t-3xl">
            {embed?.kind === 'iframe' ? (
              <iframe
                src={embed.src}
                title={`Demonstração de ${project.title}`}
                className="h-full w-full"
                allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={embed?.src} controls autoPlay playsInline className="h-full w-full" />
            )}
          </div>
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500">Demonstração do sistema</p>
              <h3 className="font-display text-xl font-medium">{project.title}</h3>
            </div>
            <a href={project.video} target="_blank" rel="noopener noreferrer" className="btn-ghost text-xs">
              Abrir numa nova aba <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </Modal>
  );
}
