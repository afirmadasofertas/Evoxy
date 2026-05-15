"use client";

import { useEffect, useRef } from "react";
import "swiper/css";

const IMAGES = [
  "magnific_deixe-a-imagem-100-igual-_2934007364.webp",
  "magnific_deixe-a-imagem-100-igual-_2934007779.webp",
  "magnific_deixe-a-imagem-100-igual-_2934009460.webp",
  "magnific_deixe-a-imagem-100-igual-_2934011376.webp",
  "magnific_deixe-a-imagem-100-igual-_2934013192.webp",
  "magnific_deixe-a-imagem-100-igual-_2934013760.webp",
  "magnific_deixe-a-imagem-100-igual-_2934015450.webp",
  "magnific_deixe-a-imagem-100-igual-_2934015892.webp",
  "magnific_deixe-a-imagem-100-igual-_2934017564.webp",
  "magnific_deixe-a-imagem-100-igual-_2934019280.webp",
  "magnific_deixe-a-imagem-100-igual-_2934020977.webp",
  "magnific_deixe-a-imagem-100-igual-_2934022718.webp",
  "magnific_deixe-a-imagem-100-igual-_2934024430.webp",
];


// Exact CodePen plugin — adds swiper-3d class (perspective + preserve-3d from Swiper CSS)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function panoramaPlugin({ swiper, extendParams, on }: any) {
  extendParams({
    panoramaEffect: { depth: 200, rotate: 30 },
  });

  on("beforeInit", () => {
    if (swiper.params.effect !== "panorama") return;
    swiper.classNames.push(`${swiper.params.containerModifierClass}panorama`);
    swiper.classNames.push(`${swiper.params.containerModifierClass}3d`); // ← key: swiper-3d CSS
    Object.assign(swiper.params, { watchSlidesProgress: true });
    Object.assign(swiper.originalParams, { watchSlidesProgress: true });
  });

  on("progress", () => {
    if (swiper.params.effect !== "panorama") return;
    const { depth = 200, rotate = 30 } = swiper.params.panoramaEffect;
    const angleRad    = (rotate * Math.PI) / 180 / 2;
    const angleFactor = 1 / (180 / rotate);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    swiper.slides.forEach((slide: any, index: number) => {
      const progress     = slide.progress;
      const slideSize    = swiper.slidesSizesGrid[index];
      const centerOffset = swiper.params.centeredSlides
        ? 0
        : ((swiper.params.slidesPerView as number) - 1) * 0.5;
      const position    = progress + centerOffset;
      const scaleFactor = 1 - Math.cos(position * angleFactor * Math.PI);
      const translateX  = `${position * (slideSize / 3) * scaleFactor}px`;
      const rotateAngle = position * rotate;
      const translateZ  = `${(slideSize * 0.5) / Math.sin(angleRad) * scaleFactor - depth}px`;

      slide.style.transform =
        `translateX(${translateX}) translateZ(${translateZ}) rotateY(${rotateAngle}deg)`;
    });
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  on("setTransition", (s: any, duration: number) => {
    if (s.params.effect !== "panorama") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    s.slides.forEach((slide: any) => {
      slide.style.transitionDuration = `${duration}ms`;
    });
  });
}

export default function PanoramaCarousel() {
  const swiperElRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let instance: any = null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let st: any = null;

    async function init() {
      const { default: Swiper } = await import("swiper");
      const { Autoplay }        = await import("swiper/modules");
      const { gsap }            = await import("gsap");
      const { ScrollTrigger }   = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      const el = swiperElRef.current;
      if (!el) return;

      instance = new Swiper(el, {
        modules:        [Autoplay, panoramaPlugin],
        effect:         "panorama",
        centeredSlides: true,
        grabCursor:     true,
        loop:           false,
        watchSlidesProgress: true,
        speed:          600,
        slidesPerView:  1.5,
        spaceBetween:   10,
        autoplay: {
          delay:                2500,
          disableOnInteraction: false,
          pauseOnMouseEnter:    true,
        },
        panoramaEffect: { depth: 150, rotate: 45 },
        breakpoints: {
          480:  { slidesPerView: 2,  panoramaEffect: { rotate: 35, depth: 150 } },
          640:  { slidesPerView: 3,  panoramaEffect: { rotate: 30, depth: 150 } },
          1024: { slidesPerView: 5,  panoramaEffect: { rotate: 25, depth: 200 } },
          1200: { slidesPerView: 6,  panoramaEffect: { rotate: 22, depth: 250 } },
        },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } as any);

      await new Promise((r) => requestAnimationFrame(r));
      instance.update();

      // minTranslate = first slide (positive), maxTranslate = last slide (negative)
      const minTx = instance.minTranslate();
      const maxTx = instance.maxTranslate();
      const scrollRange = Math.abs(minTx - maxTx);

      const section = el.closest("section");
      if (!section) return;

      instance.autoplay.stop();

      st = ScrollTrigger.create({
        trigger:    section,
        start:      "top top",
        end:        `+=${scrollRange}`,
        pin:        true,
        pinSpacing: true,
        scrub:      1.5,
        onUpdate(self: { progress: number }) {
          const t = minTx + self.progress * (maxTx - minTx);
          instance.setTranslate(t);
          instance.updateSlidesProgress(t);
          // trigger panorama recalc via progress event
          instance.emit("progress");
        },
        onLeave()     { instance.autoplay.start(); },
        onEnterBack() { instance.autoplay.stop();  },
      });
    }

    init();
    return () => {
      st?.kill();
      instance?.destroy(true, true);
    };
  }, []);

  return (
    <>
      <style>{`
        .swiper-panorama { overflow: visible !important; }
      `}</style>

      <div
        style={{
          width:     "100vw",
          position:  "relative",
          left:      "50%",
          transform: "translateX(-50%)",
          overflow:  "hidden",
          padding:   "48px 0",
        }}
      >
        <div
          ref={swiperElRef}
          className="swiper"
          style={{ width: "100%", height: 420 }}
        >
          <div className="swiper-wrapper">
            {IMAGES.map((img, i) => (
              <div key={i} className="swiper-slide" style={{ borderRadius: 12, overflow: "hidden" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/images/carrossel/${img}`}
                  alt={`Portfolio ${i + 1}`}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none" }}
                  draggable={false}
                  loading={i < 4 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
