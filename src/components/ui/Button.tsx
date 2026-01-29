import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'ghost';
    className?: string;
}

export const Button = ({ variant = 'primary', className = '', ...props }: ButtonProps) => {
    const variants = {
        primary: 'btn-primary',
        outline: 'btn-outline',
        ghost: 'hover:bg-white/5 text-[var(--muted)] hover:text-white px-3 py-1',
    };

    return (
        <button
            className={`${variants[variant]} ${className}`}
            {...props}
        />
    );
};
