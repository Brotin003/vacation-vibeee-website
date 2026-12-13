import React, { useState, useRef } from 'react';
import html2pdf from 'html2pdf.js';

const ItineraryBuilder = () => {
  const [isPreview, setIsPreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const pdfRef = useRef();

  const [formData, setFormData] = useState({
    clientName: '',
    tripTitle: 'DARJEELING, GANGTOK & PELLING',
    tripSubTitle: '2N DARJEELING • 2N GANGTOK • 2N PELLING',
    duration: '6 Nights / 7 Days',
    guests: '2 Adults',
    travelDate: '',
    totalCost: '',
    consultant: 'Milind Dutta',
    consultantPhone: '+91 98009 51414',
    days: [
      { dayTitle: '', vehicle: 'SEDAN', meals: 'BREAKFAST INCLUDED', description: '' }
    ]
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDayChange = (index, field, value) => {
    const newDays = [...formData.days];
    newDays[index][field] = value;
    setFormData({ ...formData, days: newDays });
  };

  const addDay = () => {
    setFormData({
      ...formData,
      days: [...formData.days, { dayTitle: '', vehicle: 'SEDAN', meals: 'BREAKFAST INCLUDED', description: '' }]
    });
  };

  const generatePDF = () => {
    setIsGenerating(true);
    const element = pdfRef.current;
    
    const opt = {
      margin:       0, 
      filename:     `${formData.clientName || 'Client'}_Vacation_Vibeee_Itinerary.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true }, 
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] } 
    };

    html2pdf().set(opt).from(element).save()
      .then(() => {
        setIsGenerating(false);
      })
      .catch((error) => {
        console.error("PDF Error:", error);
        alert("Something went wrong. Please check the console.");
        setIsGenerating(false);
      });
  };

  // ---------------------------------------------------------
  // EDIT MODE (THE ADMIN FORM)
  // ---------------------------------------------------------
  if (!isPreview) {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6 bg-slate-50 min-h-screen">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-3xl font-black text-slate-900">Create Custom Itinerary</h2>
            <p className="text-gray-500">Fill this out to generate a PDF for your client.</p>
          </div>
          <button 
            onClick={() => setIsPreview(true)} 
            className="bg-orange-500 text-white px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition shadow-lg w-full md:w-auto"
          >
            Preview Template
          </button>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
          <h3 className="font-bold text-lg border-b pb-2">1. Client Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="clientName" placeholder="Client Name (e.g. Mr. Ravi)" value={formData.clientName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl" />
            <input type="text" name="guests" placeholder="Guests (e.g. 2 Adults + 1 Kid)" value={formData.guests} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl" />
            <input type="text" name="travelDate" placeholder="Travel Date (e.g. 2nd Week, Aug 2026)" value={formData.travelDate} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl" />
            <input type="text" name="duration" placeholder="Duration (e.g. 6 Nights / 7 Days)" value={formData.duration} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl" />
          </div>

          <h3 className="font-bold text-lg border-b pb-2 mt-8">2. Trip Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="tripTitle" placeholder="Trip Title (e.g. SIKKIM DELIGHT)" value={formData.tripTitle} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl" />
            <input type="text" name="tripSubTitle" placeholder="Sub Title (e.g. 2N GANGTOK • 2N PELLING)" value={formData.tripSubTitle} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl" />
            <input type="text" name="totalCost" placeholder="Total Cost (e.g. 42,500)" value={formData.totalCost} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl md:col-span-2" />
          </div>

          <h3 className="font-bold text-lg border-b pb-2 mt-8">3. Day-by-Day Itinerary</h3>
          {formData.days.map((day, index) => (
            <div key={index} className="bg-slate-50 p-4 rounded-xl border border-gray-200 space-y-3">
              <div className="font-bold text-gray-500 uppercase text-xs">Day {index + 1}</div>
              <input type="text" placeholder="Title (e.g. TRANSFER TO DARJEELING)" value={day.dayTitle} onChange={(e) => handleDayChange(index, 'dayTitle', e.target.value)} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg" />
              <div className="flex flex-col md:flex-row gap-4">
                <input type="text" placeholder="Vehicle (e.g. SEDAN)" value={day.vehicle} onChange={(e) => handleDayChange(index, 'vehicle', e.target.value)} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm" />
                <input type="text" placeholder="Meals (e.g. BREAKFAST INCLUDED)" value={day.meals} onChange={(e) => handleDayChange(index, 'meals', e.target.value)} className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm" />
              </div>
              <textarea placeholder="Day description..." value={day.description} onChange={(e) => handleDayChange(index, 'description', e.target.value)} rows="3" className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm"></textarea>
            </div>
          ))}
          
          <button onClick={addDay} className="text-blue-600 font-bold bg-blue-50 px-4 py-2 rounded-lg hover:bg-blue-100 w-full md:w-auto">
            + Add Another Day
          </button>

          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
            <button onClick={() => setIsPreview(true)} className="bg-orange-500 text-white px-8 py-4 rounded-xl font-black text-lg hover:bg-orange-600 transition shadow-lg w-full md:w-auto">
              Preview Template ➔
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------
  // PREVIEW & PRINT MODE (THE PDF TEMPLATE)
  // Strictly using inline hex colors to prevent oklch crashes
  // ---------------------------------------------------------
  return (
    <div className="bg-gray-800 min-h-screen pt-32 pb-10 px-4">
      
      <div className="max-w-[794px] mx-auto mb-6 flex flex-col sm:flex-row justify-between gap-4 sticky top-24 z-40">
        <button onClick={() => setIsPreview(false)} className="bg-white text-slate-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-100 shadow-xl">
          ← Edit Details
        </button>
        <button onClick={generatePDF} disabled={isGenerating} className={`px-8 py-3 rounded-lg font-black shadow-2xl transition text-white border-2 border-transparent ${isGenerating ? 'bg-orange-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600 hover:border-white'}`}>
          {isGenerating ? 'Generating PDF...' : '⬇ Download PDF File'}
        </button>
      </div>

      <div ref={pdfRef} style={{ backgroundColor: '#ffffff', color: '#1e293b' }} className="max-w-[794px] mx-auto font-sans">
        
        <div style={{ backgroundColor: '#0b132b', color: '#ffffff' }} className="text-center py-10 px-6 break-inside-avoid">
          <h1 style={{ color: '#fb923c' }} className="text-4xl font-black tracking-widest mb-2">CUSTOMIZED ITINERARY</h1>
          <p className="text-lg">Prepared for <span className="font-bold text-xl">{formData.clientName || 'Valued Client'}</span></p>
          <p style={{ color: '#d1d5db' }} className="text-sm italic mt-1">Thank you for considering Vacation Vibeee for your trip.</p>
        </div>

        <div style={{ backgroundColor: '#f97316', color: '#ffffff' }} className="text-center py-4 break-inside-avoid">
          <h2 className="text-2xl font-black uppercase">{formData.tripTitle}</h2>
          <p className="font-medium tracking-widest text-sm mt-1 uppercase">{formData.tripSubTitle}</p>
        </div>

        <div className="p-8 break-inside-avoid">
          <h3 style={{ color: '#0b132b', borderColor: '#f97316' }} className="text-xl font-black border-b-2 inline-block mb-6 uppercase">Trip Overview</h3>
          <div className="grid grid-cols-2 gap-y-6 gap-x-12">
            <div>
              <p style={{ color: '#9ca3af' }} className="text-xs font-bold uppercase tracking-wider">Duration</p>
              <p className="font-bold text-lg">{formData.duration}</p>
            </div>
            <div>
              <p style={{ color: '#9ca3af' }} className="text-xs font-bold uppercase tracking-wider">Travel Date</p>
              <p className="font-bold text-lg">{formData.travelDate}</p>
            </div>
            <div>
              <p style={{ color: '#9ca3af' }} className="text-xs font-bold uppercase tracking-wider">Guests</p>
              <p className="font-bold text-lg">{formData.guests}</p>
            </div>
            <div>
              <p style={{ color: '#9ca3af' }} className="text-xs font-bold uppercase tracking-wider">Your Travel Consultant</p>
              <p className="font-bold text-lg">{formData.consultant}</p>
              <p style={{ color: '#4b5563' }} className="text-sm">{formData.consultantPhone}</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#f1f5f9', borderColor: '#e5e7eb' }} className="p-8 text-center border-y break-inside-avoid">
          <p style={{ color: '#6b7280' }} className="text-sm font-bold uppercase tracking-widest mb-2">Total Package Cost</p>
          <h2 style={{ color: '#0b132b' }} className="text-5xl font-black">₹{formData.totalCost || '0'}</h2>
          <p style={{ color: '#6b7280' }} className="text-sm mt-2">Inclusive of stays, transfers & sightseeing as listed below</p>
        </div>

        <div className="p-8">
          <h3 style={{ color: '#0b132b', borderColor: '#f97316' }} className="text-xl font-black border-b-2 inline-block mb-8 uppercase break-inside-avoid">Day Wise Itinerary</h3>
          
          {formData.days.map((day, index) => (
            <div key={index} className="flex gap-6 mb-8 relative break-inside-avoid">
              <div style={{ backgroundColor: '#0b132b', color: '#ffffff' }} className="w-16 h-16 flex flex-col items-center justify-center rounded-lg flex-shrink-0 z-10">
                <span className="text-xs uppercase font-bold">Day</span>
                <span className="text-2xl font-black leading-none">{index + 1}</span>
              </div>
              {index !== formData.days.length - 1 && (
                <div style={{ backgroundColor: '#e5e7eb' }} className="absolute left-8 top-16 bottom-[-2rem] w-0.5"></div>
              )}
              <div>
                <h4 style={{ color: '#0f172a' }} className="text-lg font-bold mb-2 uppercase">{day.dayTitle}</h4>
                <div className="flex gap-3 mb-3 flex-wrap">
                  {day.vehicle && <span style={{ backgroundColor: '#eff6ff', color: '#2563eb' }} className="text-xs font-bold px-2 py-1 rounded uppercase">VEHICLE: {day.vehicle}</span>}
                  {day.meals && <span style={{ backgroundColor: '#f3f4f6', color: '#4b5563' }} className="text-xs font-bold px-2 py-1 rounded uppercase">{day.meals}</span>}
                </div>
                <p style={{ color: '#4b5563' }} className="text-sm leading-relaxed">{day.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: '#0b132b', color: '#ffffff' }} className="text-center py-6 px-6 mt-10 break-inside-avoid">
          <h3 style={{ color: '#fb923c' }} className="text-xl font-black uppercase tracking-widest mb-2">Let's plan your next ADVENTURE TOGETHER!</h3>
          <p className="text-sm opacity-80">+91 9800951414 • team@vacationvibeee.com • www.vacationvibeee.com</p>
        </div>
      </div>
    </div>
  );
};

export default ItineraryBuilder;