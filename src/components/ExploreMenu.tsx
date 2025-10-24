import { createSignal, Show, For } from "solid-js";

interface Image {
  url: string;
  description: string;
}

const sampleImages: Image[] = [
  {
    url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
    description: "Mountain landscape with beautiful sky"
  },
  {
    url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    description: "Forest path in the wilderness"
  },
  {
    url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    description: "Nature scenery with trees"
  }
];

export default function ExploreMenu() {
  const [isMenuOpen, setIsMenuOpen] = createSignal(false);
  const [showImageModal, setShowImageModal] = createSignal(false);
  const [currentImageIndex, setCurrentImageIndex] = createSignal(0);

  const handleImageClick = () => {
    setIsMenuOpen(false);
    setShowImageModal(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % sampleImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + sampleImages.length) % sampleImages.length);
  };

  const currentImage = () => sampleImages[currentImageIndex()];

  return (
    <>
      <div class="relative">
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen())}
          class="bg-slate-700 hover:bg-slate-800 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200"
        >
          Explore
        </button>

        <Show when={isMenuOpen()}>
          <div class="absolute top-full mt-2 right-0 bg-white shadow-lg rounded-lg overflow-hidden min-w-40 z-50">
            <button
              type="button"
              onClick={handleImageClick}
              class="w-full text-left px-4 py-3 hover:bg-slate-100 transition-colors duration-150 text-slate-700"
            >
              Images
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              class="w-full text-left px-4 py-3 hover:bg-slate-100 transition-colors duration-150 text-slate-700"
            >
              Notes
            </button>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              class="w-full text-left px-4 py-3 hover:bg-slate-100 transition-colors duration-150 text-slate-700 flex items-center gap-2"
            >
              <span class="w-2 h-2 rounded-full bg-slate-700"></span>
              About
            </button>
          </div>
        </Show>
      </div>

      <Show when={showImageModal()}>
        <div
          class="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
          onClick={() => setShowImageModal(false)}
        >
          <div
            class="relative max-w-4xl w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowImageModal(false)}
              class="absolute top-4 right-4 text-white text-4xl font-bold hover:text-slate-300 z-10"
            >
              ×
            </button>

            <div class="bg-white rounded-lg overflow-hidden">
              <div class="relative">
                <img
                  src={currentImage().url}
                  alt={currentImage().description}
                  class="w-full h-96 object-cover"
                />

                <button
                  type="button"
                  onClick={prevImage}
                  class="absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-100 text-slate-900 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold transition-all"
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={nextImage}
                  class="absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-75 hover:bg-opacity-100 text-slate-900 w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold transition-all"
                >
                  ›
                </button>
              </div>

              <div class="p-6 text-center">
                <p class="text-slate-700 text-lg">{currentImage().description}</p>
              </div>
            </div>
          </div>
        </div>
      </Show>
    </>
  );
}
