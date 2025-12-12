'use client';
import type React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

type GradientBackgroundProps = React.ComponentProps<'div'> & {
    gradients?: string[];
    animationDuration?: number;
    overlay?: boolean;
    overlayOpacity?: number;
};

const Default_Gradients = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
  "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
]


export function GradientBackground({
    children,
    className = '',
    gradients = Default_Gradients,
    animationDuration = 12,
    overlay = false,
    overlayOpacity = 0.5,
}: GradientBackgroundProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % gradients.length);
        }, animationDuration * 1000);

        return () => clearInterval(interval);
    }, [gradients.length, animationDuration]);

    return (
        <div className={cn('w-full relative min-h-screen overflow-hidden', className)}>
            {/* Animated gradient layers with crossfade */}
            <AnimatePresence mode="sync">
                <motion.div
                    key={currentIndex}
                    className="absolute inset-0"
                    style={{ background: gradients[currentIndex] }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                        duration: animationDuration * 0.6,
                        ease: "easeInOut"
                    }}
                />
            </AnimatePresence>

            {/* Optional overlay */}
            {overlay && (
                <div
                    className="absolute inset-0 bg-black"
                    style={{ opacity: overlayOpacity }}
                />
            )}

            {/* Content wrapper */}
            {children && (
                <div className="relative z-10 flex min-h-screen items-center justify-center">
                    {children}
                </div>
            )}
        </div>
    );
}
