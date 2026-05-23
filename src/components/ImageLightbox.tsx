import { useEffect } from "react";
import { X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
}

interface ImageLightboxProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export default function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  useEffect(() => {
    if (!image) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div className="image-lightbox" role="dialog" aria-modal="true" aria-label="查看大图">
      <button className="image-lightbox__backdrop" type="button" aria-label="关闭大图" onClick={onClose} />
      <div className="image-lightbox__frame">
        <button className="icon-button image-lightbox__close" type="button" aria-label="关闭大图" onClick={onClose}>
          <X size={20} />
        </button>
        <img src={image.src} alt={image.alt} />
        <div className="image-lightbox__caption">{image.alt}</div>
      </div>
    </div>
  );
}
