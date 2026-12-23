'use client';

import { jsPDF } from 'jspdf';
import * as XLSX from 'xlsx';
import { ProjectSubmission } from '@/lib/submissions';

/**
 * Generate and download a professional PDF for a single project submission
 */
export async function exportOrderToPdf(sub: ProjectSubmission) {
  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const pageWidth = doc.internal.pageSize.getWidth();

    // 1. Header Banner
    doc.setFillColor(15, 15, 22);
    doc.rect(0, 0, pageWidth, 42, 'F');

    // Accent line
    doc.setFillColor(168, 85, 247);
    doc.rect(0, 41, pageWidth, 1.5, 'F');

    // Fast-Code Branding
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont('helvetica', 'bold');
    doc.text('FAST-CODE STUDIO', 16, 18);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(192, 132, 252);
    doc.text('Project Specification & Client Order Report', 16, 26);

    doc.setFontSize(8.5);
    doc.setTextColor(200, 200, 210);
    const parsedDate = new Date(sub.createdAt);
    const dateFormatted = Number.isNaN(parsedDate.getTime())
      ? String(sub.createdAt || '-')
      : parsedDate.toLocaleString('en-GB');
    doc.text(`Order ID: ${sub.id}`, 16, 34);
    doc.text(`Date: ${dateFormatted}`, pageWidth - 16, 34, { align: 'right' });

    // 2. Client & Project Overview Box
    let currentY = 52;

    doc.setFillColor(248, 249, 252);
    doc.roundedRect(14, currentY, pageWidth - 28, 48, 3, 3, 'F');
    doc.setDrawColor(220, 225, 235);
    doc.roundedRect(14, currentY, pageWidth - 28, 48, 3, 3, 'S');

    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text('Client Information', 20, currentY + 9);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);

    doc.text(`Client Name: ${sub.name}`, 20, currentY + 18);
    doc.text(`WhatsApp: ${sub.whatsappNumber}`, 20, currentY + 26);
    doc.text(`Project Name: ${sub.projectName || 'Not specified'}`, 20, currentY + 34);
    doc.text(`Category: ${sub.projectType || 'General'}`, 20, currentY + 42);

    doc.text(`Request Type: ${sub.requestType}`, pageWidth / 2 + 10, currentY + 18);
    doc.text(`Status: ${sub.status || 'New'}`, pageWidth / 2 + 10, currentY + 26);
    const hasVoice = Boolean(sub.voiceAudioBase64 || sub.voiceAudioUrl);
    const hasLogo = Boolean(sub.logoBase64 || sub.logoUrl);
    doc.text(
      `Voice Note: ${hasVoice ? 'Recorded (Available in Portal)' : 'None'}`,
      pageWidth / 2 + 10,
      currentY + 34,
    );
    doc.text(
      `Logo Attached: ${hasLogo ? 'Yes (Rendered Below)' : 'None'}`,
      pageWidth / 2 + 10,
      currentY + 42,
    );

    currentY += 56;

    // 3. Social Media Links
    doc.setFillColor(250, 250, 252);
    doc.roundedRect(14, currentY, pageWidth - 28, 26, 3, 3, 'F');
    doc.setDrawColor(220, 225, 235);
    doc.roundedRect(14, currentY, pageWidth - 28, 26, 3, 3, 'S');

    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text('Social Media Links', 20, currentY + 8);

    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);

    const fb = sub.socialLinks?.facebook || 'Not provided';
    const ig = sub.socialLinks?.instagram || 'Not provided';
    const tg = sub.socialLinks?.telegram || 'Not provided';

    doc.text(`Facebook: ${fb}`, 20, currentY + 16);
    doc.text(`Instagram: ${ig}`, 20, currentY + 22);
    doc.text(`Telegram: ${tg}`, pageWidth / 2 + 10, currentY + 16);

    currentY += 34;

    // 4. Project Description Box
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(14, currentY, pageWidth - 28, 60, 3, 3, 'F');
    doc.setDrawColor(203, 213, 225);
    doc.roundedRect(14, currentY, pageWidth - 28, 60, 3, 3, 'S');

    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.text('Project Scope & Requirements Description', 20, currentY + 8);

    doc.setFontSize(9.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);

    const descText = sub.projectDescription || 'No description entered.';
    const splitDesc = doc.splitTextToSize(descText, pageWidth - 44);
    doc.text(splitDesc, 20, currentY + 16);

    currentY += 68;

    // 5. Logo preview if attached
    if (sub.logoBase64 && sub.logoBase64.startsWith('data:image')) {
      try {
        doc.setFontSize(11);
        doc.setTextColor(15, 23, 42);
        doc.setFont('helvetica', 'bold');
        doc.text('Client Logo Preview:', 20, currentY + 6);

        // Add image (max 38mm x 38mm)
        doc.addImage(sub.logoBase64, 'JPEG', 20, currentY + 10, 36, 36);
        currentY += 50;
      } catch (imgErr) {
        console.warn('Could not render logo in PDF:', imgErr);
      }
    }

    // Footer
    const footerY = doc.internal.pageSize.getHeight() - 12;
    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      'Fast-Code Studio · Confidential Client Order Document · https://fastcode.win',
      pageWidth / 2,
      footerY,
      { align: 'center' },
    );

    // Save
    const cleanName = sub.name.replace(/[^a-zA-Z0-9\u0600-\u06FF_-]/g, '_');
    doc.save(`FastCode_Order_${cleanName}_${sub.id}.pdf`);
    return true;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
}

/**
 * Generate and download an Excel spreadsheet of all submissions using SheetJS (xlsx)
 */
export function exportAllToExcel(submissions: ProjectSubmission[]) {
  try {
    const dataRows = submissions.map((s, index) => {
      const parsedDate = new Date(s.createdAt);
      const createdAtDisplay = Number.isNaN(parsedDate.getTime())
        ? '-'
        : parsedDate.toLocaleString('ar-SY');
      return {
        '#': index + 1,
        'المعرف (ID)': s.id,
        'تاريخ التقديم': createdAtDisplay,
        'اسم العميل': s.name,
        'رقم الواتساب': s.whatsappNumber,
        'نوع المشروع': s.projectType || 'عام',
        'اسم المشروع': s.projectName || 'غير محدد',
        'نوع الطلب': s.requestType,
        'فيسبوك': s.socialLinks?.facebook || '-',
        'إنستغرام': s.socialLinks?.instagram || '-',
        'تليغرام': s.socialLinks?.telegram || '-',
        'وصف المشروع والمتطلبات': s.projectDescription || '-',
        'تسجيل صوتي': s.voiceAudioUrl || (s.voiceAudioBase64 ? 'نعم (متاح)' : 'لا'),
        'مدة الصوت (ثانية)': s.voiceDurationSeconds ? `${s.voiceDurationSeconds}s` : '-',
        'صورة اللوجو': s.logoUrl || (s.logoBase64 ? 'نعم (مرفق)' : 'لا'),
        'اسم ملف اللوجو': s.logoFileName || '-',
        'الحالة': s.status || 'جديد',
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataRows);

    // Auto-fit column widths
    const columnWidths = [
      { wch: 4 }, // #
      { wch: 18 }, // ID
      { wch: 22 }, // Date
      { wch: 22 }, // Name
      { wch: 18 }, // WhatsApp
      { wch: 18 }, // Project Type
      { wch: 22 }, // Project Name
      { wch: 18 }, // Request Type
      { wch: 20 }, // Facebook
      { wch: 20 }, // Instagram
      { wch: 18 }, // Telegram
      { wch: 40 }, // Description
      { wch: 12 }, // Voice
      { wch: 14 }, // Duration
      { wch: 12 }, // Logo
      { wch: 18 }, // Logo file
      { wch: 12 }, // Status
    ];
    worksheet['!cols'] = columnWidths;

    // Enable RTL on sheet
    if (!worksheet['!views']) worksheet['!views'] = [];
    worksheet['!views'].push({ RTL: true });

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'طلبات العملاء');

    const dateStr = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `FastCode_طلبات_المشاريع_${dateStr}.xlsx`);
    return true;
  } catch (error) {
    console.error('Error generating Excel file:', error);
    throw error;
  }
}

/**
 * Helper to upload/save to Google Drive or share file
 */
export async function saveToGoogleDrive(
  type: 'pdf' | 'excel',
  sub?: ProjectSubmission,
  allSubmissions?: ProjectSubmission[],
) {
  try {
    // If Web Share API supports file sharing
    if (type === 'excel' && allSubmissions) {
      exportAllToExcel(allSubmissions);
    } else if (type === 'pdf' && sub) {
      await exportOrderToPdf(sub);
    }

    // Direct Google Drive Link for backup upload
    const googleDriveUrl = 'https://drive.google.com/drive/u/0/my-drive';
    window.open(googleDriveUrl, '_blank', 'noopener,noreferrer');
    return true;
  } catch (err) {
    console.error('Error in saveToGoogleDrive:', err);
    window.open('https://drive.google.com/drive/u/0/my-drive', '_blank');
    return false;
  }
}
