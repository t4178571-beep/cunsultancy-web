import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-secondary py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold text-primary mb-4">Get in Touch</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">Ready to elevate your business? Contact us today to schedule a strategic consultation with our senior partners.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4"><MapPin /></div>
            <h3 className="font-bold text-gray-800 mb-2">Headquarters</h3>
            <p className="text-gray-600 text-sm">Level 42, Innovation Tower<br />Mumbai, MH 400001, India</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4"><Phone /></div>
            <h3 className="font-bold text-gray-800 mb-2">Phone / WhatsApp</h3>
            <p className="text-gray-600 text-sm">+91 98765 43210<br />Mon-Fri, 9am-6pm IST</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4"><Mail /></div>
            <h3 className="font-bold text-gray-800 mb-2">Email</h3>
            <p className="text-gray-600 text-sm">hello@elevateconsulting.com<br />support@elevateconsulting.com</p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
          <div className="p-10 md:p-14">
            <h2 className="text-3xl font-bold text-primary mb-8 text-center">Book a Consultation</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full bg-secondary border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-shadow" placeholder="Jane" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-secondary border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-shadow" placeholder="Doe" />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-secondary border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-shadow" placeholder="jane@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Company Name</label>
                  <input type="text" className="w-full bg-secondary border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-shadow" placeholder="Acme Corp" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help you?</label>
                <textarea rows="4" className="w-full bg-secondary border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-accent outline-none transition-shadow resize-none" placeholder="Briefly describe your objectives..."></textarea>
              </div>
              <button type="button" className="w-full bg-primary text-white font-bold text-lg py-4 rounded-xl hover:bg-gray-800 transition-colors shadow-md hover:shadow-lg">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
