import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'

const pageVariants = {
  initial: { opacity: 0, y: 10, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, filter: 'blur(6px)' },
}

export default function PageShell({ title, description, children }) {
  const fullTitle = title ? `${title} | MyWindsurf Portfolio` : 'MyWindsurf Portfolio'

  return (
    <>
      <Helmet>
        <title>{fullTitle}</title>
        {description ? <meta name="description" content={description} /> : null}
      </Helmet>
      <motion.section
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        {children}
      </motion.section>
    </>
  )
}
