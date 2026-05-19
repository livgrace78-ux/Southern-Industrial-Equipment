import { ArrowRight, FileText, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function RequestQuote() {
  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-display font-bold text-industrial-navy tracking-tight mb-4">Request a Quote</h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Provide details about your industrial equipment requirements, and our engineering team will get back to you with a comprehensive proposal.</p>
          </div>

          <div className="bg-white p-8 md:p-12 shadow-xl border border-slate-100 rounded-sm">
            <form className="space-y-8">
              
              {/* Core Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Name *</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Last Name *</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Company Name *</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Location / State *</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" required />
                </div>
              </div>

              <hr className="border-slate-200" />

              {/* Project Details */}
              <div>
                <h3 className="text-xl font-display font-semibold text-industrial-navy mb-4">Equipment Requirements</h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Primary Equipment Category</label>
                    <select className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all">
                      <option>Select Category...</option>
                      <option>Air Rings</option>
                      <option>Gravimetric Blenders</option>
                      <option>Recycling Systems</option>
                      <option>Extrusion Pumps</option>
                      <option>Wire & Cable Systems</option>
                      <option>Other / Multiple Systems</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Project Timeline</label>
                    <select className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all">
                      <option>Immediate (ASAP)</option>
                      <option>1-3 Months</option>
                      <option>3-6 Months</option>
                      <option>Planning / Budgeting Phase</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Technical Specifications & Application Details</label>
                    <textarea rows={5} className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue focus:border-electric-blue outline-none transition-all" placeholder="Please describe your process, current equipment, materials processed, throughput requirements, and any specific challenges..."></textarea>
                  </div>

                  {/* File Upload Placeholder */}
                  <div className="border-2 border-dashed border-slate-300 rounded-sm p-8 text-center bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                    <FileText className="mx-auto h-8 w-8 text-slate-400 mb-3" />
                    <p className="text-sm text-slate-600 font-medium mb-1">Click to upload specifications or requirements documents</p>
                    <p className="text-xs text-slate-500">PDF, DOCX, or Excel formats (Max 10MB)</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div className="text-sm text-slate-500 flex items-center hidden sm:flex">
                  <CheckCircle className="h-4 w-4 mr-2 text-green-600" /> Secure Submission
                </div>
                <button type="button" className="w-full sm:w-auto bg-electric-blue hover:bg-electric-blue-hover text-white px-10 py-4 rounded-sm font-medium text-lg transition-all shadow-lg flex justify-center items-center">
                  Submit Quote Request <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </div>

            </form>
          </div>

          <div className="mt-8 text-center">
            <p className="text-slate-500 text-sm">Need immediate assistance? Call our engineering team at <a href="tel:2818448260" className="text-industrial-navy font-semibold hover:text-electric-blue">(281) 844-8260</a></p>
          </div>

        </div>
      </div>
    </div>
  );
}
