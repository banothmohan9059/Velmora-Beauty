import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    fullWidth?: boolean;
}

export default function Button({ children, variant = 'primary', fullWidth, className = '', ...props }: ButtonProps) {
    const baseClass = `btn btn-${variant} ${fullWidth ? 'w-full' : ''} ${className}`;
    return (
        <button className={baseClass.trim()} {...props}>
            {children}
        </button>
    );
}
