"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import Link from "next/link";
import useIsMobile from "../../hooks/useIsMobile";
import { useLang } from "../../i18n/LangContext";
import { translations, t } from "../../i18n/translations";
import SweepText from "../shared/SweepText";

gsap.registerPlugin(ScrollTrigger);

export default function WhoIAm() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const isMobile = useIsMobile();
    const { lang } = useLang();

    // Three.js wireframe sphere
    useEffect(() => {
        if (isMobile) return;
        const canvas = canvasRef.current;
        if (!canvas) return;

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
        camera.position.z = 4;

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Wireframe icosahedron
        const geo = new THREE.IcosahedronGeometry(1.5, 2);
        const mat = new THREE.MeshBasicMaterial({
            color: 0x5470eb,
            wireframe: true,
            transparent: true,
            opacity: 0.35,
        });
        const mesh = new THREE.Mesh(geo, mat);
        scene.add(mesh);

        // Orbiting particles
        const particleCount = 80;
        const pGeo = new THREE.BufferGeometry();
        const pPos = new Float32Array(particleCount * 3);
        for (let i = 0; i < particleCount * 3; i += 3) {
            const r = 1.8 + Math.random() * 0.8;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI;
            pPos[i] = r * Math.sin(phi) * Math.cos(theta);
            pPos[i + 1] = r * Math.sin(phi) * Math.sin(theta);
            pPos[i + 2] = r * Math.cos(phi);
        }
        pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
        const pMat = new THREE.PointsMaterial({
            color: 0x5470eb,
            size: 0.04,
            transparent: true,
            opacity: 0.5,
        });
        const particles = new THREE.Points(pGeo, pMat);
        scene.add(particles);

        let animationId: number;
        const animate = () => {
            animationId = requestAnimationFrame(animate);
            mesh.rotation.y += 0.003;
            mesh.rotation.x += 0.001;
            particles.rotation.y -= 0.002;
            renderer.render(scene, camera);
        };
        animate();

        const handleResize = () => {
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            if (w === 0 || h === 0) return;
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
        };
        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", handleResize);
            renderer.dispose();
            geo.dispose();
            mat.dispose();
            pGeo.dispose();
            pMat.dispose();
        };
    }, [isMobile]);

    // GSAP scroll-triggered fade-in
    useEffect(() => {
        if (!sectionRef.current || !textRef.current || !canvasRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                textRef.current,
                { opacity: 0, x: -60 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    },
                }
            );

            gsap.fromTo(
                canvasRef.current,
                { opacity: 0, x: 60 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={sectionRef} className="who-section">
            <div ref={textRef} className="who-text">
                <h2
                    className="text-3xl font-normal text-black"
                    style={{ fontFamily: 'var(--font-display), "Instrument Serif", serif' }}
                >
                    {t(translations.about.whoTitle, lang)}
                </h2>

                <SweepText
                    text={t(translations.about.whoDesc1, lang)}
                    className="mt-4 text-gray-700"
                    initialColor="rgba(0, 0, 0, 0.35)"
                    sweepColor="#5470EB"
                    finalColor="#000000"
                    stagger={0.08}
                    sweepDuration={0.6}
                    returnDuration={0.8}
                />

                <SweepText
                    text={t(translations.about.whoDesc2, lang)}
                    className="mt-4 text-gray-700"
                    initialColor="rgba(0, 0, 0, 0.35)"
                    sweepColor="#5470EB"
                    finalColor="#000000"
                    stagger={0.08}
                    sweepDuration={0.6}
                    returnDuration={0.8}
                />

                <SweepText
                    text={t(translations.about.whoDesc3, lang)}
                    className="mt-4 text-gray-700"
                    initialColor="rgba(0, 0, 0, 0.35)"
                    sweepColor="#5470EB"
                    finalColor="#000000"
                    stagger={0.08}
                    sweepDuration={0.6}
                    returnDuration={0.8}
                />

                <Link
                    href="/projects"
                    className="btn-primary"
                >
                    {t(translations.about.viewCodeSnippets, lang)}
                </Link>
            </div>

            <div className="who-visual">
                <canvas ref={canvasRef} className="w-full h-full" />
            </div>
        </div>
    );
}
