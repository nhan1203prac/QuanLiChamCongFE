import React, { useEffect, useRef, useState } from "react";
import "./style.css";

/**
 * Default imports (place your 3 images here)
 * Ensure these files exist:
 *  src/assets/images/banner/banner1.jpg
 *  src/assets/images/banner/banner2.jpg
 *  src/assets/images/banner/banner3.jpg
 *
 * If you keep different names, change the imports below or pass images prop.
 */
import banner1 from "../../assets/images/banners/banner-img-1.jpg";
import banner2 from "../../assets/images/banners/banner-img-2.jpg";
import banner3 from "../../assets/images/banners/banner-img-3.jpg";
import { BannerSliderProps } from "../../types";

export default function BannerSlider({
    images = [banner1, banner2, banner3],
    intervalMs = 4500,
    height = 280,
    className,
    showDots = true,
}: BannerSliderProps) {
    const [index, setIndex] = useState(0);
    const slidesCount = images.length;
    const timerRef = useRef<number | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const isHoverRef = useRef(false);

    const goto = (next: number) => {
        setIndex((prev) => {
            const v = next < 0 ? slidesCount - 1 : next >= slidesCount ? 0 : next;
            return v;
        });
    };

    const next = () => goto(index + 1);
    const prev = () => goto(index - 1);

    useEffect(() => {
        if (intervalMs <= 0 || slidesCount <= 1) return;
        const tick = () => {
            if (!isHoverRef.current) {
                setIndex((prev) => (prev + 1) % slidesCount);
            }
        };
        timerRef.current = window.setInterval(tick, intervalMs);
        return () => {
            if (timerRef.current) window.clearInterval(timerRef.current);
        };
    }, [intervalMs, slidesCount]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
        };
        el.addEventListener("keydown", onKey);
        return () => el.removeEventListener("keydown", onKey);
    }, [index, slidesCount]);

    return (
        <div
            className={["banner-slider", className].filter(Boolean).join(" ")}
            style={{ height: typeof height === "number" ? `${height}px` : height }}
            ref={containerRef}
            role="region"
            aria-label="Banner slider"
            tabIndex={0}
            onMouseEnter={() => {
                isHoverRef.current = true;
            }}
            onMouseLeave={() => {
                isHoverRef.current = false;
            }}
        >
            <div
                className="banner-slider__track"
                style={{
                    width: `${slidesCount * 100}%`,
                    transform: `translateX(-${(index * 100) / slidesCount}%)`,
                }}
            >
                {images.map((src, i) => (
                    <div
                        key={i}
                        className="banner-slider__slide"
                        style={{ width: `${100 / slidesCount}%` }}
                        aria-hidden={i !== index}
                    >
                        <img
                            src={src}
                            alt={`Banner ${i + 1}`}
                            className="banner-slider__img"
                            draggable={false}
                        />
                        <div className="banner-slider__overlay" aria-hidden="true" />
                    </div>
                ))}
            </div>

            {/* {showArrows && slidesCount > 1 && (
                <>
                    <button
                        className="banner-slider__arrow banner-slider__arrow--left"
                        aria-label="Previous slide"
                        onClick={prev}
                    >
                        ‹
                    </button>
                    <button
                        className="banner-slider__arrow banner-slider__arrow--right"
                        aria-label="Next slide"
                        onClick={next}
                    >
                        ›
                    </button>
                </>
            )} */}

            {showDots && slidesCount > 1 && (
                <div className="banner-slider__dots" aria-hidden="false">
                    <div className="banner-slider__dots-pill">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                className={
                                    "banner-slider__dot " + (i === index ? "banner-slider__dot--active" : "")
                                }
                                onClick={() => goto(i)}
                                aria-label={`Đi đến slide ${i + 1}`}
                                aria-pressed={i === index}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}