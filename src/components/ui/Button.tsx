import { type ButtonHTMLAttributes, forwardRef } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { cn } from '../../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost' | 'glow' | 'white';
    size?: 'sm' | 'md' | 'lg';
    magnetic?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', magnetic = false, children, ...props }, ref) => {
        const x = useMotionValue(0);
        const y = useMotionValue(0);

        const springConfig = { damping: 15, stiffness: 150 };
        const dx = useSpring(x, springConfig);
        const dy = useSpring(y, springConfig);

        const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
            if (!magnetic) return;
            const { clientX, clientY, currentTarget } = e;
            const { left, top, width, height } = currentTarget.getBoundingClientRect();
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            const distanceX = clientX - centerX;
            const distanceY = clientY - centerY;

            // Limit the pull distance
            x.set(distanceX * 0.3);
            y.set(distanceY * 0.3);
        };

        const handleMouseLeave = () => {
            x.set(0);
            y.set(0);
        };

        const variants = {
            primary: 'bg-black text-white hover:bg-gray-800',
            outline: 'border-2 border-black text-black hover:bg-black hover:text-white',
            ghost: 'text-gray-600 hover:text-black hover:bg-gray-50',
            white: 'bg-white text-black hover:bg-gray-100',
            glow: 'bg-black text-white shadow-[0_0_20px_rgba(0,0,0,0.2)] hover:shadow-[0_0_30px_rgba(0,0,0,0.3)] transition-shadow'
        };

        const sizes = {
            sm: 'px-4 py-2 text-sm',
            md: 'px-8 py-4',
            lg: 'px-12 py-6 text-lg font-bold'
        };

        const content = (
            <button
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={cn(
                    'inline-flex items-center justify-center rounded-2xl transition-all active:scale-95 disabled:opacity-50',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {children}
            </button>
        );

        if (magnetic) {
            return (
                <motion.div style={{ x: dx, y: dy }}>
                    {content}
                </motion.div>
            );
        }

        return content;
    }
);
