import React, { useState, useRef } from 'react';
import { useAppContext } from '../../context/AppContext';
import { format, parseISO } from 'date-fns';
import { Download, Share2, Copy, Image, FileText, Calendar, Printer } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import toast from 'react-hot-toast';
import './ExportView.css';

const ExportView = () => {
  const { schedule, weekendDates, theme, savedPlans, loadPlan } = useAppContext();
  const [isExporting, setIsExporting] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('image');
  const scheduleRef = useRef(null);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      return format(parseISO(dateString), 'EEEE, MMMM do, yyyy');
    } catch {
      return dateString;
    }
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;
    
    if (hours === 0) return `${minutes}m`;
    if (remainingMinutes === 0) return `${hours}h`;
    return `${hours}h ${remainingMinutes}m`;
  };

  const getTotalActivities = () => {
    return schedule.saturday.length + schedule.sunday.length;
  };

  const getTotalDuration = () => {
    const satDuration = schedule.saturday.reduce((total, activity) => total + (activity.duration || 0), 0);
    const sunDuration = schedule.sunday.reduce((total, activity) => total + (activity.duration || 0), 0);
    return satDuration + sunDuration;
  };

  const generateTextContent = () => {
    const content = [];
    content.push('🌟 WEEKEND PLANNER 🌟');
    content.push('');
    content.push(`📅 ${formatDate(weekendDates.saturday)} - ${formatDate(weekendDates.sunday)}`);
    content.push(`🎯 ${getTotalActivities()} activities planned`);
    content.push(`⏱️ ${formatDuration(getTotalDuration())} total duration`);
    content.push('');
    
    // Saturday
    content.push('🗓️ SATURDAY');
    content.push('─'.repeat(20));
    if (schedule.saturday.length === 0) {
      content.push('No activities planned');
    } else {
      schedule.saturday.forEach((activity, index) => {
        content.push(`${index + 1}. ${activity.scheduledTime} - ${activity.title}`);
        content.push(`   Duration: ${formatDuration(activity.duration)}`);
        content.push(`   ${activity.description}`);
        content.push('');
      });
    }
    
    // Sunday
    content.push('🗓️ SUNDAY');
    content.push('─'.repeat(20));
    if (schedule.sunday.length === 0) {
      content.push('No activities planned');
    } else {
      schedule.sunday.forEach((activity, index) => {
        content.push(`${index + 1}. ${activity.scheduledTime} - ${activity.title}`);
        content.push(`   Duration: ${formatDuration(activity.duration)}`);
        content.push(`   ${activity.description}`);
        content.push('');
      });
    }
    
    content.push('');
    content.push('Created with Weekendly 💜');
    
    return content.join('\n');
  };

  const exportAsImage = async () => {
    if (!scheduleRef.current) return;
    
    try {
      setIsExporting(true);
      const canvas = await html2canvas(scheduleRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = `weekend-plan-${format(new Date(), 'yyyy-MM-dd')}.png`;
      link.href = canvas.toDataURL();
      link.click();
      
      toast.success('Weekend plan exported as image!', { icon: '📸' });
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export image');
    } finally {
      setIsExporting(false);
    }
  };

  const exportAsPDF = async () => {
    if (!scheduleRef.current) return;
    
    try {
      setIsExporting(true);
      const canvas = await html2canvas(scheduleRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        logging: false,
        useCORS: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF();
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`weekend-plan-${format(new Date(), 'yyyy-MM-dd')}.pdf`);
      toast.success('Weekend plan exported as PDF!', { icon: '📄' });
    } catch (error) {
      console.error('Export failed:', error);
      toast.error('Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const exportAsText = () => {
    const content = generateTextContent();
    const blob = new Blob([content], { type: 'text/plain' });
    const link = document.createElement('a');
    link.download = `weekend-plan-${format(new Date(), 'yyyy-MM-dd')}.txt`;
    link.href = URL.createObjectURL(blob);
    link.click();
    
    toast.success('Weekend plan exported as text!', { icon: '📝' });
  };

  const copyToClipboard = async () => {
    const content = generateTextContent();
    try {
      await navigator.clipboard.writeText(content);
      toast.success('Weekend plan copied to clipboard!', { icon: '📋' });
    } catch (error) {
      toast.error('Failed to copy to clipboard');
    }
  };

  const shareWebAPI = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Weekend Plan',
          text: generateTextContent(),
          url: window.location.href
        });
        toast.success('Weekend plan shared!', { icon: '🎉' });
      } catch (error) {
        if (error.name !== 'AbortError') {
          toast.error('Failed to share');
        }
      }
    } else {
      copyToClipboard();
    }
  };

  const printSchedule = () => {
    window.print();
    toast.success('Print dialog opened!', { icon: '🖨️' });
  };

  const handleExport = () => {
    switch (selectedFormat) {
      case 'image':
        exportAsImage();
        break;
      case 'pdf':
        exportAsPDF();
        break;
      case 'text':
        exportAsText();
        break;
      default:
        exportAsImage();
    }
  };

  const isScheduleEmpty = getTotalActivities() === 0;

  return (
    <div className="export-view">
      <div className="export-header">
        <div className="export-title">
          <Share2 className="export-icon" />
          <div>
            <h2>Share Your Weekend Plan</h2>
            <p>Export and share your perfect weekend schedule</p>
          </div>
        </div>
      </div>

      {isScheduleEmpty ? (
        <div className="empty-export">
          <div className="empty-icon">📤</div>
          <h3>No weekend plan to export</h3>
          <p>Create your weekend schedule first, then come back to share it!</p>
        </div>
      ) : (
        <div className="export-content">
          {/* Export Options */}
          <div className="export-options">
            <h3>Export Options</h3>
            
            <div className="format-selector">
              <label>
                <input
                  type="radio"
                  value="image"
                  checked={selectedFormat === 'image'}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                />
                <span className="format-option">
                  <Image size={20} />
                  <div>
                    <strong>Image (PNG)</strong>
                    <p>Perfect for social media sharing</p>
                  </div>
                </span>
              </label>
              
              <label>
                <input
                  type="radio"
                  value="pdf"
                  checked={selectedFormat === 'pdf'}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                />
                <span className="format-option">
                  <FileText size={20} />
                  <div>
                    <strong>PDF Document</strong>
                    <p>Professional format for printing</p>
                  </div>
                </span>
              </label>
              
              <label>
                <input
                  type="radio"
                  value="text"
                  checked={selectedFormat === 'text'}
                  onChange={(e) => setSelectedFormat(e.target.value)}
                />
                <span className="format-option">
                  <Calendar size={20} />
                  <div>
                    <strong>Text File</strong>
                    <p>Simple text format</p>
                  </div>
                </span>
              </label>
            </div>
            
            <div className="action-buttons">
              <button
                onClick={handleExport}
                disabled={isExporting}
                className="export-btn primary"
              >
                <Download size={16} />
                {isExporting ? 'Exporting...' : `Export as ${selectedFormat.toUpperCase()}`}
              </button>
              
              <button
                onClick={copyToClipboard}
                className="export-btn secondary"
              >
                <Copy size={16} />
                Copy to Clipboard
              </button>
              
              <button
                onClick={shareWebAPI}
                className="export-btn secondary"
              >
                <Share2 size={16} />
                Share
              </button>
              
              <button
                onClick={printSchedule}
                className="export-btn secondary"
              >
                <Printer size={16} />
                Print
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="export-preview">
            <h3>Preview</h3>
            
            <div ref={scheduleRef} className="schedule-preview">
              <div className="preview-header">
                <h1>🌟 Weekend Plan</h1>
                <div className="preview-dates">
                  <p>{formatDate(weekendDates.saturday)} - {formatDate(weekendDates.sunday)}</p>
                </div>
                <div className="preview-stats">
                  <span>{getTotalActivities()} activities</span>
                  <span>•</span>
                  <span>{formatDuration(getTotalDuration())} total</span>
                </div>
              </div>
              
              <div className="preview-schedule">
                <div className="preview-day">
                  <h2>Saturday</h2>
                  <div className="day-activities">
                    {schedule.saturday.length === 0 ? (
                      <p className="no-activities">No activities planned</p>
                    ) : (
                      schedule.saturday.map((activity, index) => (
                        <div key={activity.id} className="preview-activity">
                          <div className="activity-time">{activity.scheduledTime}</div>
                          <div className="activity-details">
                            <h4>{activity.title}</h4>
                            <p>{activity.description}</p>
                            <span className="duration">{formatDuration(activity.duration)}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
                
                <div className="preview-day">
                  <h2>Sunday</h2>
                  <div className="day-activities">
                    {schedule.sunday.length === 0 ? (
                      <p className="no-activities">No activities planned</p>
                    ) : (
                      schedule.sunday.map((activity, index) => (
                        <div key={activity.id} className="preview-activity">
                          <div className="activity-time">{activity.scheduledTime}</div>
                          <div className="activity-details">
                            <h4>{activity.title}</h4>
                            <p>{activity.description}</p>
                            <span className="duration">{formatDuration(activity.duration)}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
              
              <div className="preview-footer">
                <p>Created with ❤️ using Weekendly</p>
              </div>
            </div>
          </div>

          {/* Saved Plans */}
          {savedPlans.length > 0 && (
            <div className="saved-plans-section">
              <h3>Export Saved Plans</h3>
              <div className="saved-plans-grid">
                {savedPlans.map(plan => (
                  <div key={plan.id} className="saved-plan-card">
                    <div className="plan-info">
                      <h4>{plan.name}</h4>
                      <p>{format(new Date(plan.createdAt), 'MMM d, yyyy')}</p>
                      <span>{plan.schedule.saturday.length + plan.schedule.sunday.length} activities</span>
                    </div>
                    <button
                      onClick={() => {
                        loadPlan(plan);
                        toast.success(`Loaded "${plan.name}" for export`, { icon: '📋' });
                      }}
                      className="load-plan-btn"
                    >
                      Load & Export
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ExportView;
