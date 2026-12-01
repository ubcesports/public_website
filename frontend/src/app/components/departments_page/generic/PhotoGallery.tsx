import Image from "next/image";
import classNames from "classnames";

interface PhotoGalleryProps {
  images: string[];
}

export default function PhotoGallery({ images }: PhotoGalleryProps) {
  if (images.length === 0) return null;

  return (
    <section
      id="gallery"
      aria-label="Department photos"
      className="w-full px-5 py-12 sm:px-8 lg:py-16"
    >
      <h2 className="mb-8 text-center font-header text-[clamp(1.75rem,3.125vw,3.5rem)] uppercase text-header-light-blue">
        Gallery
      </h2>

      <div
        className={classNames(
          "mx-auto grid gap-3 sm:gap-5",
          images.length === 1 ? "max-w-xl grid-cols-1" : "max-w-6xl grid-cols-2 lg:grid-cols-3",
        )}
      >
        {images.map((image) => (
          <div
            key={image}
            className="relative aspect-[4/3] overflow-hidden rounded-md bg-bg-gray shadow-[0_6px_10px_rgb(14_19_54/45%)] ring-1 ring-white/10"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1152px) 368px, (min-width: 640px) 50vw, 50vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
