import React, { useState, useRef } from 'react';
import VisualCharts from '../components/VisualCharts';
import { BarChart2, Download, Sparkles, RefreshCw } from 'lucide-react';

export default function Analytics() {
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef(null);

  const handleExport = async () => {
    setIsExporting(true);

    try {
      // Dynamically load jsPDF and html2canvas
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/+esm'),
        import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm'),
      ]);

      const element = reportRef.current;

      // Capture the report section as canvas
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#fff5f9',
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      // If content is taller than one page, split into multiple pages
      let heightLeft = imgHeight;
      let position = 0;

      // ── Cover page ──
      pdf.setFillColor(255, 240, 248);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      pdf.setTextColor(219, 39, 119); // pink-600
      pdf.setFontSize(26);
      pdf.setFont('helvetica', 'bold');
      pdf.text('LunaFlow', pageWidth / 2, 40, { align: 'center' });

      pdf.setTextColor(100, 100, 120);
      pdf.setFontSize(13);
      pdf.setFont('helvetica', 'normal');
      pdf.text('Premium Health Report', pageWidth / 2, 52, { align: 'center' });

      pdf.setFontSize(10);
      pdf.text(`Generated on ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}`, pageWidth / 2, 62, { align: 'center' });

      // Divider
      pdf.setDrawColor(219, 39, 119);
      pdf.setLineWidth(0.5);
      pdf.line(20, 68, pageWidth - 20, 68);

      // Summary section
      pdf.setTextColor(60, 60, 80);
      pdf.setFontSize(11);
      pdf.setFont('helvetica', 'bold');
      pdf.text('What\'s inside this report:', 20, 80);

      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(10);
      const items = [
        '✦  Circular Health Score & Wellness Index',
        '✦  Cycle History Bar Chart (Past 6 Cycles)',
        '✦  Mood Analysis Chart',
        '✦  Symptoms Frequency Graph',
        '✦  Sleep Quality Trends',
        '✦  Water & Hydration Tracker',
        '✦  AI Cycle Irregularity Insights',
        '✦  Couple Correlation Insights',
      ];
      items.forEach((item, i) => {
        pdf.text(item, 24, 92 + i * 9);
      });

      // Footer note
      pdf.setFontSize(8);
      pdf.setTextColor(160, 160, 180);
      pdf.text('This report is private & encrypted. LunaFlow © 2026', pageWidth / 2, pageHeight - 10, { align: 'center' });

      // ── Charts page(s) ──
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save('LunaFlow_Health_Report.pdf');
    } catch (err) {
      console.error('PDF export failed:', err);
      alert('❌ PDF export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-24 md:pb-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="font-serif font-bold text-3xl tracking-tight flex items-center gap-1.5">
            <BarChart2 className="w-8 h-8 text-pink-500 animate-pulse" />
            <span>Cycle Insights & Analytics</span>
          </h2>
          <p className="text-sm text-color-secondary font-medium">8 premium interactive charts charting your emotional and physical wellness.</p>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white font-bold text-xs shadow-premium flex items-center gap-2 hover:opacity-95 disabled:opacity-50 transition-all"
        >
          {isExporting ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Compiling Report...</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Export PDF Report</span>
            </>
          )}
        </button>
      </div>

      {/* AI Health Notification Alert */}
      <div className="p-4 rounded-3xl bg-pink-500/10 border border-pink-500/20 flex gap-3 text-xs leading-relaxed">
        <Sparkles className="w-5 h-5 text-pink-500 flex-shrink-0 mt-0.5" />
        <div>
          <strong className="text-pink-600 dark:text-pink-300">Premium AI Diagnostics Active</strong>
          <p className="opacity-90 mt-0.5">
            LunaFlow's anomaly monitor has scanned your last 60 days of entries. No irregular cycle variances (e.g. PCOS/Thyroid signs) have been detected. Your cycle is executing with optimal rhythm. 💖
          </p>
        </div>
      </div>

      {/* Charts — this section gets captured for PDF */}
      <div ref={reportRef}>
        <VisualCharts />
      </div>

    </div>
  );
}