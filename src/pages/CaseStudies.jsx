import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseStudies = () => {
  const cases = [
    { client: 'Global Retailer', metric: '+145%', result: 'E-commerce Revenue Growth', tags: ['Digital Transformation', 'Retail'] },
    { client: 'FinTech Startup', metric: '$50M', result: 'Series B Funding Secured', tags: ['Strategy', 'Finance'] },
    { client: 'Manufacturing Co.', metric: '-30%', result: 'Supply Chain Costs Reduced', tags: ['Operations', 'Manufacturing'] },
    { client: 'Healthcare Provider', metric: '2x', result: 'Patient Throughput Increase', tags: ['Process Optimization', 'Healthcare'] }
  ];

  return (
    <div className="min-h-screen bg-secondary py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-primary mb-6">Results & Portfolio</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Real impact. Measurable outcomes. Discover how we've helped our clients achieve extraordinary success.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {cases.map((c, i) => (
            <div key={i} className="bg-white rounded-3xl p-8 md:p-12 shadow-md hover:shadow-xl transition-shadow group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-[100px] -z-0"></div>
              <div className="relative z-10">
                <div className="flex gap-2 mb-6">
                  {c.tags.map(tag => (
                    <span key={tag} className="bg-secondary text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{c.client}</h3>
                <div className="flex items-end gap-4 my-8">
                  <span className="text-6xl font-black text-primary tracking-tighter">{c.metric}</span>
                </div>
                <p className="text-xl text-gray-600 font-medium mb-8">{c.result}</p>
                <Link to="/contact" className="inline-flex items-center text-accent font-bold group-hover:text-yellow-500 transition-colors">
                  Read Full Case Study <ArrowUpRight className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudies;
