export default function AcademyFAQ() {
  const faqs = [
    {
      q: "Are these courses online or physical?",
      a: "Currently, all our programs are delivered 100% online through intensive, project-based learning modules."
    },
    {
      q: "Do I need prior experience to join?",
      a: "No. Our curriculum is designed to take you from absolute zero to a production-ready level, provided you are willing to put in the hard work."
    },
    {
      q: "Will I get a certificate?",
      a: "Yes, but we believe skills > paper. Your final project will serve as your actual portfolio to show clients and employers."
    },
    {
      q: "How does the payment process work?",
      a: "Once you submit your application form, our team will review it and contact you via WhatsApp with the bank transfer or digital wallet (NayaPay/Easypaisa) details."
    }
  ];

  return (
    <section className="bg-brand-navy py-24 text-white">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold mb-4">
            Common Questions
          </h2>
          <p className="text-brand-ice/70 text-lg">
            Read this before you apply. We value your time and ours.
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-brand-tone/30 border border-brand-tone/50 p-6 rounded-lg">
              <h3 className="font-bold text-brand-gold text-lg mb-2">
                {faq.q}
              </h3>
              <p className="text-brand-ice/80 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}