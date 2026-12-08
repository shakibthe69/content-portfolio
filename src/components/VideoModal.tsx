import { useEffect } from 'react'
import { ExternalLink, X } from 'lucide-react'
import type { Project } from '../data'

type Props = { project: Project | null; onClose: () => void }

export default function VideoModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  if (!project) return null
  const preview = `https://drive.google.com/file/d/${project.driveId}/preview`
  const external = `https://drive.google.com/file/d/${project.driveId}/view`

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="video-modal" role="dialog" aria-modal="true" aria-label={`${project.title} video`}>
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close video"><X size={20} /></button>
        <div className="video-frame">
          <iframe src={preview} title={project.title} allow="autoplay; fullscreen" allowFullScreen />
        </div>
        <a className="drive-fallback" href={external} target="_blank" rel="noreferrer">
          Open video in Google Drive <ExternalLink size={16} />
        </a>
      </div>
    </div>
  )
}
