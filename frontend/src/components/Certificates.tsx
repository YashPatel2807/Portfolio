import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, ExternalLink, Calendar } from 'lucide-react'
import { personalInfo } from '../data/personalInfo'

const Certificates = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="certificates" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              {personalInfo.certificates.title}
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-600 to-purple-600 mx-auto rounded-full mb-8"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Professional certifications and achievements that validate my skills and expertise.
            </p>
          </motion.div>

          {/* Certificates Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {personalInfo.certificates.items.map((certificate, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden"
              >
                {/* Certificate Image */}
                {certificate.image && (
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={certificate.image}
                      alt={certificate.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="flex items-center space-x-2 text-white">
                        <Award size={20} />
                        <span className="font-medium">Certificate</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Certificate Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                    {certificate.name}
                  </h3>
                  
                  <p className="text-primary-600 dark:text-primary-400 font-medium mb-4">
                    {certificate.issuer}
                  </p>

                  {/* Certificate Details */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar size={16} />
                      <span>{certificate.date}</span>
                    </div>
                    
                    {certificate.credentialId && (
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Credential ID:</span> {certificate.credentialId}
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    {certificate.url && (
                      <a
                        href={certificate.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 btn-primary text-sm"
                      >
                        <ExternalLink size={16} />
                        <span>Verify</span>
                      </a>
                    )}
                    
                    <button className="flex items-center space-x-2 btn-secondary text-sm">
                      <Award size={16} />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div variants={itemVariants} className="text-center mt-12">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Continuously learning and expanding my skill set through professional development.
            </p>
            <a
              href="#contact"
              className="btn-outline inline-flex items-center space-x-2"
            >
              <span>Get in Touch</span>
              <ExternalLink size={16} />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Certificates 