import { motion } from "framer-motion";
import { personalInfo } from "../data/personalInfo";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ className = "", showText = false, size = "md" }: LogoProps) => {
  const sizeClasses = {
    sm: "h-6",
    md: "h-8",
    lg: "h-12",
  };

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className={`flex items-center space-x-2 ${className}`}
    >
      {personalInfo.logo ? (
        <>
          <img
            src={personalInfo.logo}
            alt={`${personalInfo.name} Logo`}
            className={`${sizeClasses[size]} w-auto object-contain`}
          />
          {showText && (
            <span className="text-lg font-bold gradient-text">
              {personalInfo.name.split(" ")[0]}
            </span>
          )}
        </>
      ) : (
        <span className="text-xl font-bold gradient-text">
          {personalInfo.name.split(" ")[0]}
        </span>
      )}
    </motion.div>
  );
};

export default Logo;
