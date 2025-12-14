import { motion } from "framer-motion";

function AnimatedBox({ children, onClick }) {
  return (
    <motion.div
      className="box"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

export default AnimatedBox;
