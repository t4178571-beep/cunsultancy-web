import { ArrowRight, BarChart, Settings, Smartphone, Globe, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    { icon: <BarChart />, title: 'Corporate Strategy', desc: 'Develop winning strategies to capture market share and drive sustainable growth.' },
    { icon: <Settings />, title: 'Operations Transformation', desc: 'Optimize your operating model for maximum efficiency and agility.' },
    { icon: <Smartphone />, title: 'Digital Innovation', desc: 'Leverage cutting-edge technology to create new revenue streams and customer experiences.' },
    { icon: <Globe />, title: 'Market Expansion', desc: 'Navigate complex global markets and execute successful entry strategies.' },
    { icon: <ShieldCheck />, title: 'Risk & Compliance', desc: 'Build resilient frameworks to mitigate risk and ensure regulatory compliance.' },
    { icon: <Zap />, title: 'Performance Improvement', desc: 'Rapidly improve bottom-line results through targeted cost and revenue initiatives.' }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-primary py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">Comprehensive consulting solutions designed to solve your most critical business challenges.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((srv, i) => (
            <div key={i} className="p-8 rounded-2xl bg-secondary hover:bg-white border border-transparent hover:border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-white transition-colors shadow-sm mb-6">
                {srv.icon}
              </div>
              <h3 className="text-2xl font-bold text-primary mb-3">{srv.title}</h3>
              <p className="text-gray-600 mb-6">{srv.desc}</p>
              <Link to="/contact" className="inline-flex items-center text-primary font-semibold hover:text-accent transition-colors">
                Discuss this service <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-secondary py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">Pricing & Engagement Models</h2>
          <p className="text-lg text-gray-600 mb-10">We offer flexible engagement structures tailored to your specific needs, ranging from strategic advisory retainers to project-based implementation and performance-linked models.</p>
          <Link to="/contact" className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-colors shadow-lg">
            Request a Custom Proposal
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
