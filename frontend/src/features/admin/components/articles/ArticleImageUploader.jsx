import { useRef, useEffect, useState } from "react";
import { UploadCloud, X, AlertCircle } from "lucide-react";

const MAX_IMAGES = 7;
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ArticleImageUploader({
  images,
  setImages,
  open,
  maxImages,
}) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  // If the dialog is not open anymore, clear the images
  useEffect(() => {
    if (!open) {
      setImages([]);
    }
  }, [open, setImages]);

  const addImages = (files) => {
    setError("");

    const selectedFiles = Array.from(files);

    if (!selectedFiles.length) return;

    // Maximum 7 images
    if (images.length + selectedFiles.length > (maxImages ?? MAX_IMAGES)) {
      setError(
        `Vous pouvez sélectionner maximum ${maxImages ?? MAX_IMAGES} images.`,
      );
      return;
    }

    // Validate files
    const invalidType = selectedFiles.find(
      (file) => !ACCEPTED_TYPES.includes(file.type),
    );

    if (invalidType) {
      setError("Seuls les formats JPG, PNG et WEBP sont acceptés.");
      return;
    }

    const oversized = selectedFiles.find((file) => file.size > MAX_SIZE);

    if (oversized) {
      setError("Chaque image doit faire moins de 5 MB.");
      return;
    }

    setImages((prev) => [...prev, ...selectedFiles]);
  };

  const handleInputChange = (event) => {
    addImages(event.target.files);

    // Allows selecting the same file again after removing it
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();

    addImages(event.dataTransfer.files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setError("");
  };

  return (
    <div className="mt-5 w-full">
      {/* Label */}
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-third">
            Images de l'article
          </p>

          <p className="mt-0.5 text-xs text-ink-soft">
            Ajoutez jusqu'à {maxImages} images
          </p>
        </div>

        <span className="text-xs font-medium text-ink-soft">
          {images.length}/{maxImages}
        </span>
      </div>

      {/* Upload area */}
      {images.length < MAX_IMAGES && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-line bg-fog/40 px-6 py-8 text-center transition hover:border-second hover:bg-fog"
        >
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-sm">
            <UploadCloud size={21} className="text-second" />
          </div>

          <p className="text-sm font-semibold text-third">
            Cliquez pour sélectionner vos images
          </p>

          <p className="mt-1 text-xs text-ink-soft">
            ou glissez-déposez vos images ici
          </p>

          <p className="mt-3 text-[11px] text-ink-soft">
            JPG, PNG ou WEBP • 5 MB maximum par image
          </p>

          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            hidden
            onChange={handleInputChange}
          />
        </button>
      )}

      {/* Error */}
      {error && (
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}

      {/* Previews */}
      {images.length > 0 && (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {images.map((file, index) => (
            <ImagePreview
              key={`${file.name}-${file.lastModified}-${index}`}
              file={file}
              index={index}
              onRemove={removeImage}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function ImagePreview({ file, index, onRemove }) {
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreviewUrl(url);

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  if (!previewUrl) {
    return (
      <div className="flex aspect-square items-center justify-center rounded-xl border border-line bg-fog">
        <span className="text-xs text-ink-soft">Chargement...</span>
      </div>
    );
  }

  return (
    <div className="group relative aspect-square overflow-hidden rounded-xl border border-line bg-fog">
      <img
        src={previewUrl}
        alt={`Image ${index + 1}`}
        className="h-full w-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/20" />

      {/* Remove */}
      <button
        type="button"
        onClick={() => onRemove(index)}
        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-third opacity-0 shadow-sm transition group-hover:opacity-100 hover:bg-second hover:text-white"
      >
        <X size={15} />
      </button>

      {/* Number */}
      <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-[10px] font-medium text-white">
        {index + 1}
      </span>
    </div>
  );
}
