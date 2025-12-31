"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const Total_Frame = 20;
const px_per_frame = 60;

const scroll_distance = Total_Frame * px_per_frame;

export default function HomePage() {
  const textRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const imagePinRef = useRef<HTMLDivElement>(null);
  const img2Ref = useRef<HTMLImageElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const transitionTextRef = useRef<HTMLDivElement>(null);
  const nextSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!pinRef.current || !textRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      // section A
      gsap
        .timeline({
          scrollTrigger: {
            trigger: pinRef.current,
            start: "top top",
            end: "+=2000",
            scrub: true,
            pin: true,
          },
        })
        .to(textRef.current, {
          x: -3200,
          ease: "none",
        });

      // section B
      gsap.timeline({
        scrollTrigger: {
          trigger: imagePinRef.current,
          start: "top top",
          end: `+=${scroll_distance}`, // ⭐ 给 scroll 距离
          scrub: 0.3,
          pin: true, // ⭐ 固定画面（很重要）

          onUpdate: (self) => {
            const frame = Math.min(
              Total_Frame - 1,
              Math.floor(self.progress * Total_Frame)
            );

            imgRef.current!.src = `/imagevideo/frame_${String(
              frame + 1
            ).padStart(3, "0")}.png`;
          },
        },
      });
    });

    return () => ctx.revert();
  }, []);

  //floating image animation
  // useEffect(() => {
  //   if (!img2Ref.current) return;

  //   gsap.to(img2Ref.current, {
  //     y: 18,
  //     duration: 2,
  //     ease: "sine.inOut",
  //     repeat: -1,
  //     yoyo: true,
  //   });
  // }, []);

  //float + click tween
  // useEffect(() => {
  //   if (!img2Ref.current) return;

  //   const floatTween = gsap.to(img2Ref.current, {
  //     y: 18,
  //     duration: 4,
  //     ease: "sine.inOut",
  //     repeat: -1,
  //     yoyo: true,
  //     force3D: true,
  //   });

  //   const handleClick = () => {
  //     gsap.to(img2Ref.current, {
  //       rotationY: "+=180",
  //       duration: 0.6,
  //       ease: "power2.out",
  //       transformPerspective: 12000,
  //       force3D: true,
  //     });
  //   };

  //   img2Ref.current.addEventListener("click", handleClick);

  //   return () => {
  //     img2Ref.current?.removeEventListener("click", handleClick);
  //     floatTween.kill();
  //   };
  // }, []);

  //3d float + click tween
  useEffect(() => {
    if (!img2Ref.current) return;

    // 漂浮
    const floatTween = gsap.to(img2Ref.current, {
      y: 18,
      duration: 4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      force3D: true,
    });

    // 点击：3D 翻转
    const handleClick = () => {
      gsap.to(img2Ref.current, {
        rotationY: "+=60", // 每次点击旋转 60 度
        duration: 0.8,
        ease: "power2.out",
        force3D: true,
      });
    };

    img2Ref.current.addEventListener("click", handleClick);

    return () => {
      floatTween.kill();
      img2Ref.current?.removeEventListener("click", handleClick);
    };
  }, []);

  // section transition effect
  useEffect(() => {
    if (
      !transitionRef.current ||
      !transitionTextRef.current ||
      !nextSectionRef.current
    )
      return;

    // 下一 section 初始是被遮住的
    gsap.set(nextSectionRef.current, {
      scale: 1.2,
      opacity: 0,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: transitionRef.current,
        start: "top top",
        end: "+=1800",
        scrub: true,
        pin: true,
      },
    });

    // 字开始正常
    tl.fromTo(
      transitionTextRef.current,
      { scale: 1 },
      {
        scale: 25, // 非常大 = 像镜头穿进去
        ease: "power3.in",
      },
      0
    );

    // 下一 section 从字里面出现（重点）
    tl.to(
      nextSectionRef.current,
      {
        opacity: 1,
        scale: 1,
        ease: "power2.out",
      },
      0.3
    );

    // 字彻底离场（已经穿过去）
    tl.to(
      transitionTextRef.current,
      {
        opacity: 0,
        ease: "none",
      },
      0.6
    );

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#stack",
        start: "top top",
        end: "+=1000",
        scrub: true,
        pin: true,
      },
    });

    gsap.set("#card2", {
      yPercent: 100,
      zIndex: 2,
      boxShadow: "0 -20px 40px rgba(0,0,0,0.4)",
    });

    gsap.set("#card1", {
      zIndex: 1,
    });

    tl.to("#card2", {
      yPercent: 0,
      ease: "none",
    });
  }, []);

  return (
    <div>
      {/* scroll + pin 区域 */}
      <section
        ref={pinRef}
        className="h-screen overflow-hidden flex items-center"
      >
        <div ref={textRef} className="text-6xl whitespace-nowrap pl-12 ">
          Hello world, this is a testing area, please ignore.testing 123...
          Hello world, this is a testing area, please ignore.testing 123...
          Hello world, this is a testing area, please ignore.testing 123...
        </div>
      </section>
      <section
        ref={imagePinRef}
        className="h-screen flex items-center justify-center"
      >
        <img
          ref={imgRef}
          src="/imagevideo/frame_001.png"
          className=" object-cover "
          alt=""
        />
      </section>
      <section
        ref={transitionRef}
        className="h-screen relative overflow-hidden bg-black"
      >
        {/* 下一 section 先放在下面 */}
        <div
          ref={nextSectionRef}
          className="h-screen flex items-center justify-center text-3xl bg-red-800 relative "
        >
          <div className="flex flex-col ">
            <div> yaya here us</div>
            <div className="absolute right-40 -translate-y-1/2 perspective-3d">
              <div ref={img2Ref} className="gpu-float cursor-pointer">
                <Image
                  src="/image/3d.png"
                  width={400}
                  height={300}
                  alt="example"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 文字层（作为 mask） */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            ref={transitionTextRef}
            className="text-white text-9xl font-bold"
          >
            this is a transition section
          </div>
        </div>
      </section>

      <div className="relative h-[200vh]">
        <section id="stack" className="sticky top-0 h-screen overflow-hidden">
          <div
            id="card1"
            className="absolute inset-0 flex items-center justify-center text-3xl bg-blue-800"
          >
            this is a card 1
          </div>

          <div
            id="card2"
            className="absolute inset-0 flex items-center justify-center text-3xl bg-green-800"
          >
            this is a card 2
          </div>
        </section>
      </div>
    </div>
  );
}
