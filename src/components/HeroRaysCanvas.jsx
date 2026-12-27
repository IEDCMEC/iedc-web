import React, { useEffect, useRef } from "react";

// Normalized path matching the light-painting ribbons in hero.png
const HERO_PATH_ANCHORS = [
    [0.09, 0.36],
    [0.13, 0.40],
    [0.24, 0.27],
    [0.36, 0.22],
    [0.42, 0.19],
    [0.38, 0.12],
    [0.34, 0.18],
    [0.41, 0.29],
    [0.35, 0.20],
    [0.45, 0.23],
    [0.62, 0.23],
    [0.74, 0.31],
    [0.76, 0.41],
    [0.67, 0.51],
    [0.54, 0.52],
    [0.49, 0.46],
    [0.63, 0.41],
    [0.72, 0.32],
    [0.72, 0.17],
    [0.77, 0.04],
    [0.83, 0.02],
    [0.79, 0.10],
    [0.75, 0.14],
    [0.77, 0.23],
    [0.83, 0.25],
    [0.83, 0.19],
    [0.77, 0.18],
    [0.75, 0.09],
    [0.85, 0.13],
    [1.02, 0.19],
];

// Multiple crisp rays at different lengths, speeds, and parallel tracks along hero.png's ribbons
const LIGHT_RAYS = [
    { speed: 0.14, offset: 0.00, length: 0.22, track: -12, width: 2.8, color: "rgba(130, 195, 255, 0.90)" },
    { speed: 0.21, offset: 0.15, length: 0.10, track: 8, width: 2.2, color: "rgba(255, 130, 235, 0.85)" },
    { speed: 0.17, offset: 0.30, length: 0.18, track: -4, width: 3.0, color: "rgba(160, 225, 255, 0.95)" },
    { speed: 0.26, offset: 0.44, length: 0.08, track: 14, width: 2.0, color: "rgba(220, 145, 255, 0.85)" },
    { speed: 0.13, offset: 0.56, length: 0.24, track: 3, width: 3.2, color: "rgba(120, 185, 255, 0.90)" },
    { speed: 0.24, offset: 0.70, length: 0.12, track: -9, width: 2.4, color: "rgba(255, 155, 240, 0.90)" },
    { speed: 0.19, offset: 0.82, length: 0.16, track: 11, width: 2.6, color: "rgba(145, 210, 255, 0.85)" },
    { speed: 0.29, offset: 0.93, length: 0.07, track: -15, width: 1.8, color: "rgba(255, 170, 245, 0.90)" },
    { speed: 0.15, offset: 0.23, length: 0.14, track: 0, width: 2.5, color: "rgba(200, 235, 255, 0.95)" },
    { speed: 0.22, offset: 0.62, length: 0.09, track: -6, width: 2.2, color: "rgba(255, 120, 225, 0.85)" },
    { speed: 0.18, offset: 0.40, length: 0.20, track: 6, width: 2.8, color: "rgba(135, 200, 255, 0.90)" },
    { speed: 0.27, offset: 0.78, length: 0.11, track: -2, width: 2.0, color: "rgba(235, 190, 255, 0.90)" },
];

function catmullRomPoint(p0, p1, p2, p3, t) {
    const t2 = t * t;
    const t3 = t2 * t;
    return [
        0.5 * (
            2 * p1[0] +
            (-p0[0] + p2[0]) * t +
            (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
            (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3
        ),
        0.5 * (
            2 * p1[1] +
            (-p0[1] + p2[1]) * t +
            (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
            (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3
        ),
    ];
}

function sampleSpline(anchors, imgX, imgY, imgW, imgH, totalSamples = 360) {
    const raw = [];
    const n = anchors.length;
    const stepsPerSeg = 18;

    for (let i = 0; i < n - 1; i += 1) {
        const p0 = anchors[Math.max(0, i - 1)];
        const p1 = anchors[i];
        const p2 = anchors[i + 1];
        const p3 = anchors[Math.min(n - 1, i + 2)];
        for (let s = 0; s < stepsPerSeg; s += 1) {
            const [nx, ny] = catmullRomPoint(p0, p1, p2, p3, s / stepsPerSeg);
            raw.push({ x: imgX + nx * imgW, y: imgY + ny * imgH });
        }
    }
    const last = anchors[n - 1];
    raw.push({ x: imgX + last[0] * imgW, y: imgY + last[1] * imgH });

    const dists = [0];
    for (let i = 1; i < raw.length; i += 1) {
        const dx = raw[i].x - raw[i - 1].x;
        const dy = raw[i].y - raw[i - 1].y;
        dists.push(dists[i - 1] + Math.hypot(dx, dy));
    }
    const totalLen = dists[dists.length - 1] || 1;
    const uniform = [];
    let j = 0;

    for (let k = 0; k < totalSamples; k += 1) {
        const target = (k / (totalSamples - 1)) * totalLen;
        while (j < dists.length - 2 && dists[j + 1] < target) {
            j += 1;
        }
        const segLen = dists[j + 1] - dists[j] || 1;
        const frac = (target - dists[j]) / segLen;
        uniform.push({
            x: raw[j].x + (raw[j + 1].x - raw[j].x) * frac,
            y: raw[j].y + (raw[j + 1].y - raw[j].y) * frac,
            nx: 0,
            ny: 0,
        });
    }

    for (let k = 0; k < uniform.length; k += 1) {
        const prev = uniform[Math.max(0, k - 1)];
        const next = uniform[Math.min(uniform.length - 1, k + 1)];
        const dx = next.x - prev.x;
        const dy = next.y - prev.y;
        const len = Math.hypot(dx, dy) || 1;
        uniform[k].nx = -dy / len;
        uniform[k].ny = dx / len;
    }

    return uniform;
}

/**
 * Sweeps soft color-dodge light pulses along hero.png's ribbon path so the
 * actual hero.png artwork shimmers and flows without altering its design.
 */
const HeroRaysCanvas = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        if (typeof navigator !== "undefined" && /jsdom/i.test(navigator.userAgent)) {
            return undefined;
        }

        const ctx = canvas.getContext("2d");
        if (!ctx) return undefined;

        const reducedMotionQuery =
            typeof window.matchMedia === "function"
                ? window.matchMedia("(prefers-reduced-motion: reduce)")
                : { matches: false };

        let width = 0;
        let height = 0;
        let dpr = 1;
        let animId = null;
        let isVisible = true;
        let pathPoints = [];
        const startTime = performance.now();

        const getImageRect = (w, h) => {
            if (w <= 600) {
                const imgW = w * 1.35;
                const imgH = imgW * (4095 / 3628);
                const imgX = (w - imgW) * 0.6;
                return { imgX, imgY: 0, imgW, imgH };
            }
            return { imgX: 0, imgY: 0, imgW: w, imgH: h * 0.99 };
        };

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            width = rect.width || window.innerWidth;
            height = rect.height || window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = Math.max(1, Math.floor(width * dpr));
            canvas.height = Math.max(1, Math.floor(height * dpr));
            const { imgX, imgY, imgW, imgH } = getImageRect(width, height);
            pathPoints = sampleSpline(HERO_PATH_ANCHORS, imgX, imgY, imgW, imgH);
        };

        resize();

        const renderFrame = (now) => {
            if (reducedMotionQuery.matches) {
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                ctx.clearRect(0, 0, width, height);
                animId = null;
                return;
            }

            const t = (now - startTime) * 0.001;
            const scale = Math.max(0.55, Math.min(width / 1440, 1.25));
            const total = pathPoints.length;

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, width, height);

            if (total > 1) {
                ctx.globalCompositeOperation = "lighter";
                ctx.lineCap = "round";
                ctx.lineJoin = "round";

                for (let i = 0; i < LIGHT_RAYS.length; i += 1) {
                    const ray = LIGHT_RAYS[i];
                    const headNorm = ((t * ray.speed + ray.offset) % 1.24) - 0.04;
                    const tailNorm = headNorm - ray.length;

                    const startIdx = Math.max(0, Math.floor(tailNorm * (total - 1)));
                    const endIdx = Math.min(total - 1, Math.floor(headNorm * (total - 1)));
                    if (endIdx <= startIdx + 1) continue;

                    const span = endIdx - startIdx;
                    const chunks = 12;
                    const trackOffset = ray.track * scale;

                    for (let c = 0; c < chunks; c += 1) {
                        const i0 = startIdx + Math.floor((c / chunks) * span);
                        const i1 = startIdx + Math.floor(((c + 1) / chunks) * span);
                        if (i1 <= i0) continue;

                        const progress = (c + 0.5) / chunks;
                        const alpha = Math.sin(progress * Math.PI) * 0.7 + progress * 0.3;

                        ctx.beginPath();
                        for (let k = i0; k <= i1; k += 1) {
                            const pt = pathPoints[k];
                            const px = pt.x + pt.nx * trackOffset;
                            const py = pt.y + pt.ny * trackOffset;
                            if (k === i0) ctx.moveTo(px, py);
                            else ctx.lineTo(px, py);
                        }

                        ctx.save();
                        ctx.globalAlpha = alpha * 0.9;
                        ctx.lineWidth = ray.width * (0.5 + progress * 0.7) * scale;
                        ctx.shadowColor = ray.color;
                        ctx.shadowBlur = 8 * scale;
                        ctx.strokeStyle = ray.color;
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            }

            if (isVisible && !document.hidden) {
                animId = window.requestAnimationFrame(renderFrame);
            } else {
                animId = null;
            }
        };

        const start = () => {
            if (animId === null && isVisible && !document.hidden && !reducedMotionQuery.matches) {
                animId = window.requestAnimationFrame(renderFrame);
            }
        };

        const stop = () => {
            if (animId !== null) {
                window.cancelAnimationFrame(animId);
                animId = null;
            }
        };

        const handleVisibility = () => {
            if (document.hidden) {
                stop();
            } else {
                start();
            }
        };

        let resizeObserver = null;
        if (typeof ResizeObserver === "function") {
            resizeObserver = new ResizeObserver(resize);
            resizeObserver.observe(canvas);
        } else {
            window.addEventListener("resize", resize);
        }

        let intersectionObserver = null;
        if (typeof IntersectionObserver === "function") {
            intersectionObserver = new IntersectionObserver(
                ([entry]) => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) {
                        start();
                    } else {
                        stop();
                    }
                },
                { threshold: 0.01 }
            );
            intersectionObserver.observe(canvas);
        }

        document.addEventListener("visibilitychange", handleVisibility);
        animId = window.requestAnimationFrame(renderFrame);

        return () => {
            stop();
            document.removeEventListener("visibilitychange", handleVisibility);
            if (resizeObserver) {
                resizeObserver.disconnect();
            } else {
                window.removeEventListener("resize", resize);
            }
            if (intersectionObserver) {
                intersectionObserver.disconnect();
            }
        };
    }, []);

    return <canvas ref={canvasRef} className="hero-rays-canvas" aria-hidden="true" />;
};

export default HeroRaysCanvas;
