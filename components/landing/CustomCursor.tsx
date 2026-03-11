"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
    const cursorRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);
    const pos = useRef({ mx: 0, my: 0, rx: 0, ry: 0 });

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            pos.current.mx = e.clientX;
            pos.current.my = e.clientY;
            if (cursorRef.current) {
                cursorRef.current.style.left = e.clientX + "px";
                cursorRef.current.style.top = e.clientY + "px";
            }
        };
        document.addEventListener("mousemove", onMove);

        let raf: number;
        const animate = () => {
            pos.current.rx += (pos.current.mx - pos.current.rx) * 0.12;
            pos.current.ry += (pos.current.my - pos.current.ry) * 0.12;
            if (ringRef.current) {
                ringRef.current.style.left = pos.current.rx + "px";
                ringRef.current.style.top = pos.current.ry + "px";
            }
            raf = requestAnimationFrame(animate);
        };
        animate();

        const grow = () => {
            if (!cursorRef.current || !ringRef.current) return;
            cursorRef.current.style.transform = "translate(-50%,-50%) scale(2)";
            ringRef.current.style.transform = "translate(-50%,-50%) scale(1.5)";
            ringRef.current.style.borderColor = "rgba(232,103,58,0.6)";
        };
        const shrink = () => {
            if (!cursorRef.current || !ringRef.current) return;
            cursorRef.current.style.transform = "translate(-50%,-50%) scale(1)";
            ringRef.current.style.transform = "translate(-50%,-50%) scale(1)";
            ringRef.current.style.borderColor = "rgba(232,103,58,0.4)";
        };
        
        const attachHandlers = () => {
            document.querySelectorAll("a, button").forEach((el) => {
                el.addEventListener("mouseenter", grow);
                el.addEventListener("mouseleave", shrink);
            });
        };

        attachHandlers();
        
        // Handle dynamic content changes if any
        const observer = new MutationObserver(attachHandlers);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            document.removeEventListener("mousemove", onMove);
            cancelAnimationFrame(raf);
            observer.disconnect();
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="cursor" />
            <div ref={ringRef} className="cursor-ring" />
        </>
    );
}
