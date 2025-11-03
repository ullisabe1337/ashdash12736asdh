import { motion } from 'framer-motion';
import { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Can I connect a casino platform?',
      answer: 'Yes, Gate2Pay specializes in processing payments for gaming and gambling businesses. We support all major casino platforms and provide seamless integration.'
    },
    {
      question: 'Do you support cryptocurrencies?',
      answer: 'Yes, we support Bitcoin, Ethereum, USDT, and other major cryptocurrencies. All crypto transactions are processed instantly.'
    },
    {
      question: 'What is the minimum transaction amount?',
      answer: 'There is no minimum transaction amount. You can process payments of any size, from micro-transactions to large enterprise payments.'
    },
    {
      question: 'How long does API integration take?',
      answer: 'Most integrations can be completed within 24 hours. Our API is well-documented and we provide comprehensive SDKs for popular programming languages.'
    },
    {
      question: 'Is my data secure?',
      answer: 'Absolutely. We use bank-level encryption and comply with PCI DSS standards. All sensitive data is encrypted and stored securely.'
    },
    {
      question: 'What currencies do you support?',
      answer: 'We support over 50 fiat currencies and 10+ cryptocurrencies. You can accept payments in multiple currencies simultaneously.'
    }
  ];

  return (
    <section className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Frequently Asked <span className="neon-text">Questions</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card cursor-pointer"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">{faq.question}</h3>
                <span className="text-2xl neon-text">
                  {openIndex === index ? '−' : '+'}
                </span>
              </div>
              {openIndex === index && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 text-text/70"
                >
                  {faq.answer}
                </motion.p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

