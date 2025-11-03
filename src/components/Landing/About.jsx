import { motion } from 'framer-motion';

const About = () => {
  const features = [
    {
      title: 'Instant API Integration',
      description: 'Get started in minutes with our comprehensive REST API and SDKs.',
      icon: '⚡'
    },
    {
      title: 'High-risk Friendly',
      description: 'Specialized in processing payments for gaming and gambling businesses.',
      icon: '🎰'
    },
    {
      title: 'Advanced Fraud Tools',
      description: 'AI-powered fraud detection and prevention systems.',
      icon: '🛡️'
    },
    {
      title: 'Multi-currency Support',
      description: 'Accept payments in 50+ currencies including cryptocurrencies.',
      icon: '💱'
    },
    {
      title: '24/7 Support',
      description: 'Dedicated support team available around the clock.',
      icon: '📞'
    },
    {
      title: 'Real-time Analytics',
      description: 'Comprehensive dashboard with real-time transaction monitoring.',
      icon: '📊'
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose <span className="neon-text">Gate2Pay</span>?
          </h2>
          <p className="text-xl text-text/80 max-w-2xl mx-auto">
            We provide cutting-edge payment solutions tailored for the gaming and gambling industry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card hover:scale-105 cursor-pointer"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 neon-text">{feature.title}</h3>
              <p className="text-text/70">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

