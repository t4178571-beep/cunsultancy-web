import { ArrowRight, CheckCircle2, TrendingUp, Users, Award, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-primary via-gray-900 to-primary text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20 text-center md:text-left flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-8">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              Transform Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">Business Vision</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-lg mx-auto md:mx-0">
              Strategic consulting tailored for ambitious companies ready to scale, optimize, and dominate their market.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link to="/contact" className="bg-accent text-primary px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                Book Consultation <ArrowRight size={20} />
              </Link>
              <Link to="/services" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center">
                Explore Services
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 mt-16 md:mt-0 relative hidden md:block">
            <div className="w-96 h-96 bg-accent rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative z-10 glass-card bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
               <div className="space-y-4">
                  <div className="h-4 bg-white/20 rounded w-3/4"></div>
                  <div className="h-4 bg-white/20 rounded w-1/2"></div>
                  <div className="h-4 bg-white/20 rounded w-5/6"></div>
                  <div className="mt-8 flex justify-between items-end">
                    <div className="h-24 w-16 bg-accent/80 rounded-t-lg"></div>
                    <div className="h-32 w-16 bg-accent/60 rounded-t-lg"></div>
                    <div className="h-48 w-16 bg-accent rounded-t-lg"></div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white py-12 shadow-sm relative z-20 -mt-10 mx-4 sm:mx-8 lg:mx-auto max-w-6xl rounded-2xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
          {[
            { number: '500+', label: 'Clients Served' },
            { number: '98%', label: 'Success Rate' },
            { number: '$2B+', label: 'Revenue Generated' },
            { number: '15+', label: 'Years Experience' },
          ].map((stat, i) => (
            <div key={i} className="px-4">
              <div className="text-4xl font-extrabold text-primary mb-2">{stat.number}</div>
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Our Expertise</h2>
            <h3 className="text-4xl font-bold text-primary">Strategic Solutions for Complex Challenges</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <TrendingUp className="text-accent w-10 h-10 mb-4" />, title: 'Growth Strategy', desc: 'Accelerate your market share with data-driven expansion strategies and new market entry.' },
              { icon: <Briefcase className="text-accent w-10 h-10 mb-4" />, title: 'Operational Excellence', desc: 'Streamline processes, reduce costs, and improve efficiency across your entire value chain.' },
              { icon: <Users className="text-accent w-10 h-10 mb-4" />, title: 'Digital Transformation', desc: 'Modernize your tech stack and leverage AI to build future-proof digital capabilities.' },
            ].map((srv, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 border border-gray-100">
                <div className="bg-secondary w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  {srv.icon}
                </div>
                <h4 className="text-xl font-bold text-primary mb-3">{srv.title}</h4>
                <p className="text-gray-600 mb-6">{srv.desc}</p>
                <Link to="/services" className="text-primary font-semibold flex items-center gap-2 group-hover:text-accent transition-colors">
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="w-full h-[500px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl relative overflow-hidden group">
               <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                  <Award className="w-32 h-32 text-primary opacity-20 group-hover:scale-110 transition-transform duration-500" />
               </div>
            </div>
          </div>
          <div className="md:w-1/2 space-y-8">
            <div>
              <h2 className="text-sm font-bold text-accent tracking-widest uppercase mb-3">Why Elevate</h2>
              <h3 className="text-4xl font-bold text-primary">Unmatched Expertise. Measurable Results.</h3>
            </div>
            <div className="space-y-6">
              {[
                'Deep Industry Knowledge Across Sectors',
                'Proprietary Data-Driven Methodologies',
                'Implementation-Focused Approach',
                'Senior Partner Involvement on Every Project'
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 className="text-accent shrink-0 mt-1" />
                  <p className="text-lg text-gray-700 font-medium">{point}</p>
                </div>
              ))}
            </div>
            <Link to="/about" className="inline-block mt-8 border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
              Discover Our Firm
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent rounded-full blur-[120px] opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Accelerate Your Growth?</h2>
          <p className="text-xl text-gray-300 mb-10">Schedule a complimentary strategy session with our senior partners to discuss your objectives.</p>
          <Link to="/contact" className="bg-accent text-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-400 transition-all shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_40px_rgba(245,158,11,0.5)]">
            Book Your Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
