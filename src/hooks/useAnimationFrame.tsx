import { useRef, useEffect } from 'react';

function useAnimationFrame(callback: FrameRequestCallback) {
    const requestRef = useRef<number>();
    const previousTimeRef = useRef<number>();

    const animate = (time: number) => {
        if (previousTimeRef.current !== undefined) {
            const deltaTime = time - previousTimeRef.current;
            callback(deltaTime); // Pass delta time to the callback
        }
        previousTimeRef.current = time;
        requestRef.current = requestAnimationFrame(animate);
    };

    useEffect(() => {
        requestRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(requestRef.current ?? 0);
    }, []); // Empty dependency array ensures it runs once on mount and cleans up on unmount
}

export default useAnimationFrame;