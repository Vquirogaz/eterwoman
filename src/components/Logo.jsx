// Componente Logo
import logoImage from '../assets/logo.png';

export default function Logo({ className = "h-12 w-auto" }) {
  return (
    <img 
      src={logoImage} 
      alt="Eterwoman" 
      className={className}
    />
  );
}

