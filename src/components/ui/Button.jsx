function Button({ children, href, variant = 'primary', className = '' }) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition';

  const variants = {
    primary: 'bg-white text-black hover:bg-zinc-200',
    secondary: 'border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]',
    ghost: 'text-zinc-300 hover:text-white',
  };

  return (
    <a href={href} className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </a>
  );
}

export default Button;