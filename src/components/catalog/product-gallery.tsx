"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductGalleryImage } from "@/data/products";

type ProductGalleryProps = {
  brand: string;
  name: string;
  tag: string;
  images: ProductGalleryImage[];
};

export function ProductGallery({ brand, name, tag, images }: ProductGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = images[activeIndex];
  const showNextImage = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  return (
    <div className="product-detail-gallery">
      <div className="product-detail-image-wrap">
        <button
          className="product-detail-image-button"
          type="button"
          aria-label={`Mostrar próxima foto de ${brand} ${name}`}
          onClick={showNextImage}
        >
          <Image
            className="product-detail-image"
            src={activeImage.src}
            alt={`Foto ${activeIndex + 1} de ${brand} ${name}`}
            width={activeImage.width}
            height={activeImage.height}
            loading="eager"
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <span className="product-detail-image-next-indicator" aria-hidden="true">
            →
          </span>
        </button>
        <span className="product-tag">{tag}</span>
      </div>

      {images.length > 1 && (
        <div
          className="product-detail-thumbnails"
          role="group"
          aria-label={`Fotos de ${brand} ${name}`}
        >
          {images.map((image, index) => (
            <button
              className="product-detail-thumbnail"
              type="button"
              key={image.src}
              aria-label={`Mostrar foto ${index + 1} de ${images.length}`}
              aria-pressed={activeIndex === index}
              onClick={() => setActiveIndex(index)}
            >
              <Image
                className="product-detail-thumbnail-image"
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                sizes="72px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
