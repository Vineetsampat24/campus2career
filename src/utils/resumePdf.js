import { jsPDF } from 'jspdf';

function parseBullets(text) {
  return String(text || '')
    .split('\n')
    .map((line) => line.replace(/^\s*[•\-*]\s*/, '').trim())
    .filter(Boolean);
}

function normalizeUrl(url) {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function downloadResumePdf(form) {
  if (form.template === 'modern') {
    return downloadModernTwoColPdf(form);
  }
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth(); // 612pt
  const pageHeight = doc.internal.pageSize.getHeight(); // 792pt
  const marginX = 42;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 40;
  let y = 44;

  const ensureSpace = (needed = 24) => {
    if (y + needed > bottomLimit) {
      doc.addPage();
      y = 42;
    }
  };

  const drawSectionHeader = (title) => {
    ensureSpace(28);
    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(17, 17, 17);
    doc.text(title, marginX, y);
    y += 4;
    doc.setDrawColor(30, 30, 30);
    doc.setLineWidth(0.75);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 13;
  };

  const p = form.personal || {};

  // 1. Centered Name Header (Classic LaTeX Serif)
  doc.setFont('times', 'normal');
  doc.setFontSize(22);
  doc.setTextColor(15, 15, 15);
  const fullName = (p.fullName || 'Your Name').trim();
  doc.text(fullName.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 16;

  // Contact strip centered with clickable links
  const contactParts = [];
  if (p.phone) contactParts.push({ label: p.phone.trim(), url: '' });
  if (p.email) contactParts.push({ label: p.email.trim(), url: `mailto:${p.email.trim()}`, underline: true });
  if (p.linkedin) contactParts.push({ label: 'LinkedIn', url: normalizeUrl(p.linkedin), underline: true });
  if (p.github) contactParts.push({ label: 'GitHub', url: normalizeUrl(p.github), underline: true });
  if (p.location) contactParts.push({ label: p.location.trim(), url: '' });

  if (contactParts.length > 0) {
    doc.setFont('times', 'normal');
    doc.setFontSize(9.5);
    const sep = '   |   ';
    const totalLine = contactParts.map((c) => c.label).join(sep);
    const totalWidth = doc.getTextWidth(totalLine);
    let cursorX = Math.max(marginX, (pageWidth - totalWidth) / 2);

    contactParts.forEach((part, idx) => {
      const w = doc.getTextWidth(part.label);
      if (part.url) {
        doc.textWithLink(part.label, cursorX, y, { url: part.url });
      } else {
        doc.text(part.label, cursorX, y);
      }
      if (part.underline) {
        doc.setLineWidth(0.4);
        doc.line(cursorX, y + 1.5, cursorX + w, y + 1.5);
      }
      cursorX += w;
      if (idx < contactParts.length - 1) {
        doc.text(sep, cursorX, y);
        cursorX += doc.getTextWidth(sep);
      }
    });
    y += 18;
  } else {
    y += 6;
  }

  // 2. Summary
  if (form.summary && form.summary.trim()) {
    drawSectionHeader('Summary');
    doc.setFont('times', 'normal');
    doc.setFontSize(10);
    const lines = doc.splitTextToSize(form.summary.trim(), contentWidth);
    lines.forEach((line) => {
      ensureSpace(14);
      doc.text(line, marginX, y);
      y += 13;
    });
    y += 6;
  }

  // 3. Skills (Aligned Categories)
  const validSkills = (form.skillGroups || []).filter((g) => g.category || g.items);
  if (validSkills.length > 0) {
    drawSectionHeader('Skills');
    const labelColWidth = 148;
    const valueWidth = contentWidth - labelColWidth;
    validSkills.forEach((sg) => {
      const label = `• ${sg.category ? `${sg.category}:` : 'Skills:'}`;
      const valueLines = doc.splitTextToSize(String(sg.items || ''), valueWidth);
      ensureSpace(Math.max(1, valueLines.length) * 13);
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.text(label, marginX + 4, y);
      doc.setFont('times', 'normal');
      valueLines.forEach((vl, i) => {
        doc.text(vl, marginX + labelColWidth, y + i * 13);
      });
      y += Math.max(1, valueLines.length) * 13 + 2;
    });
    y += 6;
  }

  // 4. Experience (Optional)
  if (Array.isArray(form.experience) && form.experience.length > 0) {
    drawSectionHeader('Experience');
    form.experience.forEach((exp) => {
      ensureSpace(26);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.5);
      const leftText = `${exp.role || 'Role'}${exp.company ? ` — ${exp.company}` : ''}`;
      doc.text(leftText, marginX, y);
      if (exp.period) {
        doc.setFontSize(10);
        doc.text(exp.period, pageWidth - marginX, y, { align: 'right' });
      }
      y += 13;

      const bullets = parseBullets(exp.bullets);
      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      bullets.forEach((b) => {
        const wrapped = doc.splitTextToSize(b, contentWidth - 20);
        ensureSpace(wrapped.length * 13);
        doc.text('•', marginX + 8, y);
        wrapped.forEach((wl) => {
          doc.text(wl, marginX + 20, y);
          y += 13;
        });
      });
      y += 4;
    });
    y += 4;
  }

  // 5. Projects
  if (Array.isArray(form.projects) && form.projects.length > 0) {
    drawSectionHeader('Projects');
    form.projects.forEach((pr) => {
      ensureSpace(32);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.5);
      doc.text(pr.name || 'Project Title', marginX, y);
      if (pr.date) {
        doc.setFontSize(10);
        doc.text(pr.date, pageWidth - marginX, y, { align: 'right' });
      }
      y += 12;

      if (pr.tech) {
        doc.setFont('times', 'italic');
        doc.setFontSize(9.8);
        doc.text(pr.tech, marginX, y);
        y += 12;
      }

      const bullets = parseBullets(pr.description);
      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      bullets.forEach((b) => {
        const wrapped = doc.splitTextToSize(b, contentWidth - 20);
        ensureSpace(wrapped.length * 13);
        doc.text('•', marginX + 8, y);
        wrapped.forEach((wl) => {
          doc.text(wl, marginX + 20, y);
          y += 13;
        });
      });
      y += 5;
    });
    y += 3;
  }

  // 6. Education
  if (Array.isArray(form.education) && form.education.length > 0) {
    drawSectionHeader('Education');
    form.education.forEach((ed) => {
      ensureSpace(28);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.5);
      doc.text(ed.institution || 'Institution', marginX, y);
      if (ed.year) {
        doc.setFontSize(10);
        doc.text(ed.year, pageWidth - marginX, y, { align: 'right' });
      }
      y += 12;

      doc.setFont('times', 'italic');
      doc.setFontSize(10);
      if (ed.degree) doc.text(ed.degree, marginX, y);
      if (ed.location) doc.text(ed.location, pageWidth - marginX, y, { align: 'right' });
      y += 16;
    });
    y += 2;
  }

  // 7. Certifications
  if (Array.isArray(form.certifications) && form.certifications.length > 0) {
    drawSectionHeader('Certifications');
    form.certifications.forEach((cert) => {
      ensureSpace(26);
      doc.setFont('times', 'bold');
      doc.setFontSize(10.5);
      doc.text(cert.title || 'Certification', marginX, y);
      if (cert.date) {
        doc.setFontSize(10);
        doc.text(cert.date, pageWidth - marginX, y, { align: 'right' });
      }
      y += 13;

      const bullets = parseBullets(cert.description);
      doc.setFont('times', 'normal');
      doc.setFontSize(10);
      bullets.forEach((b) => {
        const wrapped = doc.splitTextToSize(b, contentWidth - 20);
        ensureSpace(wrapped.length * 13);
        doc.text('•', marginX + 8, y);
        wrapped.forEach((wl) => {
          doc.text(wl, marginX + 20, y);
          y += 13;
        });
      });
      y += 4;
    });
  }

  // 8. Languages & Additional Information (Classic Serif)
  const langs = (form.languages || []).filter((l) => l.name);
  const extras = (form.additionalInfo || []).filter((i) => i.title || i.detail);
  if (langs.length > 0 || extras.length > 0) {
    drawSectionHeader('Additional Information');
    const labelColWidth = 148;
    const valueWidth = contentWidth - labelColWidth;
    if (langs.length > 0) {
      const langStr = langs.map((l) => `${l.name}${l.level ? ` (${l.level})` : ''}`).join(', ');
      const vLines = doc.splitTextToSize(langStr, valueWidth);
      ensureSpace(Math.max(1, vLines.length) * 13);
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.text('• Languages:', marginX + 4, y);
      doc.setFont('times', 'normal');
      vLines.forEach((vl, i) => doc.text(vl, marginX + labelColWidth, y + i * 13));
      y += Math.max(1, vLines.length) * 13 + 2;
    }
    extras.forEach((info) => {
      const vLines = doc.splitTextToSize(String(info.detail || ''), valueWidth);
      ensureSpace(Math.max(1, vLines.length) * 13);
      doc.setFont('times', 'bold');
      doc.setFontSize(10);
      doc.text(`• ${info.title || 'Details'}:`, marginX + 4, y);
      doc.setFont('times', 'normal');
      vLines.forEach((vl, i) => doc.text(vl, marginX + labelColWidth, y + i * 13));
      y += Math.max(1, vLines.length) * 13 + 2;
    });
  }

  const rawFileName = (form.pdfName || 'resume')
    .trim()
    .replace(/\.pdf$/i, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  doc.save(`${rawFileName || 'resume'}.pdf`);
}

function downloadModernTwoColPdf(form) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' });
  const pageWidth = doc.internal.pageSize.getWidth(); // 612
  const pageHeight = doc.internal.pageSize.getHeight(); // 792
  const marginX = 36;
  const p = form.personal || {};

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(17, 24, 39);
  doc.text(String(p.fullName || 'YOUR NAME').toUpperCase(), marginX, 48);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(2, 132, 199);
  doc.text(String(p.headline || 'Target Role'), marginX, 64);

  const contacts = [p.phone, p.email, p.linkedin ? 'LinkedIn' : '', p.github ? 'GitHub' : '', p.location].filter(Boolean);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(75, 85, 99);
  if (contacts.length > 0) {
    doc.text(contacts.join('  •  '), marginX, 79, { maxWidth: 420 });
  }

  // Optional Photo or Monogram Circle on top right
  if (p.showAvatar !== false) {
    const cx = pageWidth - marginX - 24;
    const cy = 58;
    if (p.photo && p.photo.startsWith('data:image/')) {
      try {
        const imgType = p.photo.includes('image/png') ? 'PNG' : 'JPEG';
        doc.addImage(p.photo, imgType, cx - 24, cy - 24, 48, 48);
      } catch {
        // Fallback to initials circle if unsupported image encoding
        doc.setFillColor(14, 165, 233);
        doc.circle(cx, cy, 24, 'F');
      }
    } else {
      doc.setFillColor(14, 165, 233);
      doc.circle(cx, cy, 24, 'F');
      const initials = (p.fullName || 'YN')
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(255, 255, 255);
      doc.text(initials, cx, cy + 5, { align: 'center' });
    }
  }

  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.8);
  doc.line(marginX, 94, pageWidth - marginX, 94);

  const leftX = marginX;
  const leftW = 315;
  const rightX = marginX + leftW + 22;
  const rightW = pageWidth - marginX - rightX;

  let leftY = 114;
  let rightY = 114;

  const drawColHeader = (title, x, yPos, w) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(17, 24, 39);
    doc.text(title.toUpperCase(), x, yPos);
    doc.setDrawColor(17, 24, 39);
    doc.setLineWidth(1.2);
    doc.line(x, yPos + 3.5, x + w, yPos + 3.5);
    return yPos + 16;
  };

  // Left Column: Summary, Experience, Projects, Education
  if (form.summary && form.summary.trim()) {
    leftY = drawColHeader('Summary', leftX, leftY, leftW);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(55, 65, 81);
    const lines = doc.splitTextToSize(form.summary.trim(), leftW);
    lines.forEach((l) => {
      if (leftY > pageHeight - 36) return;
      doc.text(l, leftX, leftY);
      leftY += 12;
    });
    leftY += 10;
  }

  if (Array.isArray(form.experience) && form.experience.length > 0) {
    leftY = drawColHeader('Experience', leftX, leftY, leftW);
    form.experience.forEach((exp) => {
      if (leftY > pageHeight - 40) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(17, 24, 39);
      doc.text(exp.role || 'Role', leftX, leftY);
      if (exp.period) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(107, 114, 128);
        doc.text(exp.period, leftX + leftW, leftY, { align: 'right' });
      }
      leftY += 11;
      if (exp.company) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(2, 132, 199);
        doc.text(exp.company, leftX, leftY);
        leftY += 11;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(55, 65, 81);
      parseBullets(exp.bullets).forEach((b) => {
        const wLines = doc.splitTextToSize(`• ${b}`, leftW - 6);
        wLines.forEach((wl) => {
          if (leftY > pageHeight - 36) return;
          doc.text(wl, leftX + 4, leftY);
          leftY += 11;
        });
      });
      leftY += 6;
    });
    leftY += 6;
  }

  if (Array.isArray(form.projects) && form.projects.length > 0) {
    leftY = drawColHeader('Projects', leftX, leftY, leftW);
    form.projects.forEach((pr) => {
      if (leftY > pageHeight - 40) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(17, 24, 39);
      doc.text(pr.name || 'Project', leftX, leftY);
      if (pr.date) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(107, 114, 128);
        doc.text(pr.date, leftX + leftW, leftY, { align: 'right' });
      }
      leftY += 11;
      if (pr.tech) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(2, 132, 199);
        doc.text(pr.tech, leftX, leftY, { maxWidth: leftW });
        leftY += 11;
      }
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(55, 65, 81);
      parseBullets(pr.description).forEach((b) => {
        const wLines = doc.splitTextToSize(`• ${b}`, leftW - 6);
        wLines.forEach((wl) => {
          if (leftY > pageHeight - 36) return;
          doc.text(wl, leftX + 4, leftY);
          leftY += 11;
        });
      });
      leftY += 6;
    });
    leftY += 6;
  }

  if (Array.isArray(form.education) && form.education.length > 0) {
    leftY = drawColHeader('Education', leftX, leftY, leftW);
    form.education.forEach((ed) => {
      if (leftY > pageHeight - 36) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(17, 24, 39);
      doc.text(ed.degree || 'Degree', leftX, leftY, { maxWidth: leftW });
      leftY += 11;
      if (ed.institution) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.5);
        doc.setTextColor(2, 132, 199);
        doc.text(ed.institution, leftX, leftY, { maxWidth: leftW });
        leftY += 11;
      }
      const meta = [ed.year, ed.location].filter(Boolean).join(' • ');
      if (meta) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(107, 114, 128);
        doc.text(meta, leftX, leftY);
        leftY += 14;
      }
    });
  }

  if (Array.isArray(form.additionalInfo) && form.additionalInfo.length > 0) {
    leftY += 6;
    leftY = drawColHeader('Additional Information', leftX, leftY, leftW);
    form.additionalInfo.forEach((info) => {
      if (leftY > pageHeight - 34) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(17, 24, 39);
      doc.text(info.title || 'Details', leftX, leftY);
      leftY += 10.5;
      if (info.detail) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(75, 85, 99);
        const dLines = doc.splitTextToSize(info.detail, leftW);
        dLines.forEach((dl) => {
          doc.text(dl, leftX, leftY);
          leftY += 10;
        });
      }
      leftY += 4;
    });
  }

  // Right Column: Categorized Skills & Certifications
  const validSkills = (form.skillGroups || []).filter((g) => g.category || g.items);
  if (validSkills.length > 0) {
    rightY = drawColHeader('Skills', rightX, rightY, rightW);
    validSkills.forEach((sg) => {
      if (rightY > pageHeight - 36) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(2, 132, 199);
      doc.text(sg.category || 'Skills', rightX, rightY);
      rightY += 11;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(31, 41, 55);
      const itemLines = doc.splitTextToSize(String(sg.items || ''), rightW);
      itemLines.forEach((il) => {
        if (rightY > pageHeight - 36) return;
        doc.text(il, rightX, rightY);
        rightY += 11;
      });
      rightY += 5;
    });
    rightY += 8;
  }

  if (Array.isArray(form.certifications) && form.certifications.length > 0) {
    rightY = drawColHeader('Certifications', rightX, rightY, rightW);
    form.certifications.forEach((cert) => {
      if (rightY > pageHeight - 36) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(17, 24, 39);
      const tLines = doc.splitTextToSize(cert.title || 'Certification', rightW);
      tLines.forEach((tl) => {
        doc.text(tl, rightX, rightY);
        rightY += 10.5;
      });
      if (cert.date) {
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(2, 132, 199);
        doc.text(cert.date, rightX, rightY);
        rightY += 10.5;
      }
      const desc = parseBullets(cert.description).join(' ');
      if (desc) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(75, 85, 99);
        const dLines = doc.splitTextToSize(desc, rightW);
        dLines.forEach((dl) => {
          if (rightY > pageHeight - 36) return;
          doc.text(dl, rightX, rightY);
          rightY += 10;
        });
      }
      rightY += 6;
    });
  }

  if (Array.isArray(form.languages) && form.languages.length > 0) {
    rightY += 6;
    rightY = drawColHeader('Languages', rightX, rightY, rightW);
    form.languages.forEach((lang) => {
      if (rightY > pageHeight - 30) return;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(17, 24, 39);
      doc.text(lang.name || '', rightX, rightY);
      const score = Number(lang.score || 3);
      for (let d = 1; d <= 5; d++) {
        if (d <= score) doc.setFillColor(14, 165, 233);
        else doc.setFillColor(209, 213, 219);
        doc.circle(rightX + rightW - (5 - d) * 10 - 4, rightY - 2, 3, 'F');
      }
      rightY += 10;
      if (lang.level) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(7.5);
        doc.setTextColor(107, 114, 128);
        doc.text(lang.level, rightX, rightY);
      }
      rightY += 12;
    });
  }

  const rawFileName = (form.pdfName || 'resume')
    .trim()
    .replace(/\.pdf$/i, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '');
  doc.save(`${rawFileName || 'resume'}.pdf`);
}
