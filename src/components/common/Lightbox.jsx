import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Modal } from "./Modal";
import { Button } from "./Button";

export function Lightbox({ images, index, onClose, onIndex, title = "Image preview" }) {
  const open = index != null;
  const count = images.length;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") onIndex((index + 1) % count);
      if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, count, onIndex]);

  return (
    <Modal open={open} onClose={onClose} title={title} description={open ? `Image ${index + 1} of ${count}` : ""} size="xl" testId="lightbox">
      {open && (
        <div className="relative">
          <div className="overflow-hidden rounded-panel bg-black/80">
            <AnimatePresence mode="wait">
              <motion.img
                key={images[index]}
                src={images[index]}
                alt={`${title} ${index + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mx-auto max-h-[62vh] w-full object-contain"
                data-testid="lightbox-image"
              />
            </AnimatePresence>
          </div>
          {count > 1 && (
            <div className="mt-4 flex justify-center gap-2">
              <Button variant="secondary" size="icon" icon={ChevronLeft} aria-label="Previous image" onClick={() => onIndex((index - 1 + count) % count)} data-testid="lightbox-prev" />
              <Button variant="secondary" size="icon" icon={ChevronRight} aria-label="Next image" onClick={() => onIndex((index + 1) % count)} data-testid="lightbox-next" />
            </div>
          )}
        </div>
      )}
    </Modal>
  );
}

export default Lightbox;
