import { Users, Target, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-secondary py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-primary mb-4">About Elevate Consulting</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a premier management consulting firm dedicated to driving transformative growth for ambitious organizations worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-primary">Our Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              To empower business leaders with unparalleled strategic insights, innovative methodologies, and the executional excellence required to turn bold visions into market-leading realities. We don't just advise; we partner for success.
            </p>
            <div className="h-1 w-20 bg-accent rounded"></div>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full"></div>
            <h3 className="text-2xl font-bold text-primary mb-6">Core Values</h3>
            <ul className="space-y-4">
              <li className="flex items-center gap-4">
                <div className="bg-accent/20 p-3 rounded-xl text-accent"><Target size={24} /></div>
                <span className="text-lg font-semibold text-gray-800">Relentless Excellence</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl text-primary"><Shield size={24} /></div>
                <span className="text-lg font-semibold text-gray-800">Uncompromising Integrity</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-accent/20 p-3 rounded-xl text-accent"><Users size={24} /></div>
                <span className="text-lg font-semibold text-gray-800">Collaborative Partnership</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">Leadership Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Jenkins', role: 'Managing Partner' },
              { name: 'Michael Chen', role: 'Senior Partner, Strategy' },
              { name: 'Elena Rodriguez', role: 'Partner, Operations' }
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
                <div className="h-64 bg-gray-200 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                     <div className="font-bold text-xl">{member.name}</div>
                     <div className="text-sm text-gray-300">{member.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
