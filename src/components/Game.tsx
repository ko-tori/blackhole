import { useGameContext } from "../hooks/usePlayers"
import useAnimationFrame from "../hooks/useAnimationFrame"
import useWindowSize from "../hooks/useWindowSize";
import React, { useRef, useEffect } from 'react';

const SCALE = 4;

export const Game = () => {
    const { room } = useGameContext()
    const roomRef = useRef(room);
    const elementRef = useRef<HTMLCanvasElement>(null);
    const size = useWindowSize();

    useEffect(() => {
        roomRef.current = room;
    }, [room]);

    useAnimationFrame((deltaTime) => {
        const [width, height] = size;
        const canvas = elementRef.current;
        if (!canvas) return;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        canvas.width = width / SCALE;
        canvas.height = height / SCALE;
        const ctx = canvas?.getContext('2d');
        if (!ctx) return;
        ctx.fillStyle = '#000'
        ctx.fillRect(0, 0, width, height);
        ctx.scale(1 / SCALE, 1 / SCALE);
        ctx.translate(width / 2, height / 2)
        const state = roomRef.current?.state;
        if (state?.spawns) {
            ctx.fillStyle = 'red';
            for (const s of state.spawns.values()) {
                ctx.beginPath();
                ctx.ellipse(s.x, s.y, 10, 10, 0, 0, 2 * Math.PI);
                ctx.fill();
            }

            ctx.fillStyle = '#3e1c00';
            ctx.beginPath();
            ctx.ellipse(0, 0, state.r, state.r, 0, 0, 2 * Math.PI);
            ctx.fill();
            ctx.fillStyle = 'white';
            ctx.font = '72px monospace'
            const text = `${state.m}`;
            const textDim = ctx.measureText(text);
            ctx.fillText(text, -textDim.width / 2, -height / SCALE)
        }
        ctx.resetTransform();
    });

    function handleClick(e: React.MouseEvent<HTMLCanvasElement>) {
        const [width, height] = size;
        console.log('spawn')
        room?.send('spawn', {
            x: e.clientX - width / 2,
            y: e.clientY - height / 2,
            z: 0
        })
    }

    return <canvas ref={elementRef} id="canvas" onClick={handleClick}></canvas>
}