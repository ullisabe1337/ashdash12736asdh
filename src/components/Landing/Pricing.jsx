import { motion } from 'framer-motion';

const Pricing = () => {
  const plans = [
    {
      name: 'Basic',
      price: '2.9%',
      description: 'Perfect for small businesses',
      features: [
        'Up to $10K/month volume',
        'Basic fraud protection',
        'Email support',
        'Standard API access'
      ],
      popular: false
    },
    {
      name: 'Premium',
      price: '2.5%',
      description: 'For growing businesses',
      features: [
        'Up to $100K/month volume',
        'Advanced fraud protection',
        'Priority support',
        'Enhanced API features',
        'Custom integrations'
      ],
      popular: true
    },
    {
      name: 'VIP',
      price: 'Custom',
      description: 'Enterprise solutions',
      features: [
        'Unlimited volume',
        'White-label solution',
        'Dedicated account manager',
        'Custom SLA',
        'Multi-region support'
      ],
      popular: false
    }
  ];

  return (
    <section className="py-20 px-6 bg-primary-dark/50">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Simple <span className="neon-text">Pricing</span>
          </h2>
          <p className="text-xl text-text/80">
            Choose the plan that fits your business needs
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`card relative ${plan.popular ? 'border-2 border-accent scale-105' : ''}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-accent text-primary-dark px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold mb-2 neon-text">{plan.name}</h3>
              <div className="text-4xl font-bold mb-2">{plan.price}</div>
              <p className="text-text/70 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-accent">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full btn-primary">
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

