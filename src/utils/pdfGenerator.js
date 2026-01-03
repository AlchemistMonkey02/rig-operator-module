import jsPDF from 'jspdf';
import 'jspdf-autotable';

export const generateLicensePDF = (licenseData) => {
    const doc = new jsPDF();

    // Header - RSGWA Logo & Title
    doc.setFontSize(22);
    doc.setTextColor(44, 62, 80); // Dark Blue
    doc.text("RAJASTHAN STATE GROUND WATER AUTHORITY", 105, 20, null, null, "center");

    doc.setFontSize(14);
    doc.setTextColor(100);
    doc.text("(Government of Rajasthan)", 105, 28, null, null, "center");

    doc.setLineWidth(0.5);
    doc.line(20, 35, 190, 35);

    // License Title
    doc.setFontSize(18);
    doc.setTextColor(0);
    doc.text("CERTIFICATE OF RIG REGISTRATION", 105, 50, null, null, "center");

    // License Number Box
    doc.setDrawColor(0);
    doc.setFillColor(240, 240, 240);
    doc.rect(50, 60, 110, 15, 'FD');
    doc.setFontSize(12);
    doc.text(`LICENSE NO: ${licenseData.licenseNo}`, 105, 70, null, null, "center");

    // Main Content
    doc.setFontSize(11);
    doc.text("This is to certify that the Drilling Rig described below has been registered", 20, 90);
    doc.text("under the Rajasthan Ground Water Authority Regulations.", 20, 96);

    // Table Data
    doc.autoTable({
        startY: 105,
        theme: 'grid',
        headStyles: { fillColor: [41, 128, 185], textColor: 255 },
        body: [
            ['Owner / Firm Name', licenseData.ownerName],
            ['Address', licenseData.address],
            ['Rig Type', licenseData.rigType],
            ['Vehicle Registration No.', licenseData.vehicleNo],
            ['Chassis Number', licenseData.chassisNo],
            ['Engine Number', licenseData.engineNo],
            ['Drilling Capacity', `${licenseData.capacity} Meters`],
            ['Authorized Jurisdiction', licenseData.jurisdiction],
        ],
        columnStyles: {
            0: { fontStyle: 'bold', cellWidth: 70 },
        }
    });

    // Validity Section
    const finalY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(12);
    doc.text(`Valid From: ${licenseData.validFrom}`, 20, finalY);
    doc.text(`Valid Until: ${licenseData.validUntil}`, 120, finalY);

    // Terms
    doc.setFontSize(9);
    doc.setTextColor(100);
    const termsY = finalY + 15;
    doc.text("Terms & Conditions:", 20, termsY);
    doc.text("1. This license must be displayed on the rig at all times.", 20, termsY + 6);
    doc.text("2. The rig shall not drill in notified 'Dark Zones' without specific NOC.", 20, termsY + 11);
    doc.text("3. GPS device must remain active during all operations.", 20, termsY + 16);

    // Footer / Signature
    // In a real app, you might add an image of a digital signature here
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text("Authorized Signatory", 160, 260, null, null, "center");
    doc.text("RSGWA, Jaipur", 160, 266, null, null, "center");
    doc.text("(Digitally Signed)", 160, 272, null, null, "center");

    // QR Code Placeholder text (Actual QR would be an image)
    doc.setDrawColor(0);
    doc.rect(20, 240, 35, 35);
    doc.setFontSize(8);
    doc.text("Scan to Verify", 25, 260);

    // Save
    doc.save(`Rig_License_${licenseData.licenseNo}.pdf`);
};
