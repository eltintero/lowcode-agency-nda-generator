import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image, renderToBuffer as pdfRenderToBuffer } from '@react-pdf/renderer';
import { ClientData, SignatureData } from './types';
import path from 'path';
import fs from 'fs';

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 11,
    fontFamily: 'Helvetica',
    lineHeight: 1.5,
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  paragraph: {
    marginBottom: 8,
    textAlign: 'justify',
  },
  bold: {
    fontFamily: 'Helvetica-Bold',
  },
  listItem: {
    marginLeft: 15,
    marginBottom: 4,
  },
  signatureSection: {
    marginTop: 40,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  signatureBlock: {
    width: '45%',
  },
  signatureLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: '#666',
    marginBottom: 10,
  },
  signatureImage: {
    height: 50,
    marginBottom: 5,
  },
  signatureLine: {
    borderBottom: '1px solid #333',
    marginBottom: 5,
    height: 50,
  },
  signatureName: {
    fontSize: 10,
    marginTop: 5,
  },
  typedSignature: {
    fontSize: 20,
    fontFamily: 'Times-Italic',
    marginBottom: 5,
    height: 50,
  },
  effectiveDate: {
    marginBottom: 10,
  },
  parties: {
    marginBottom: 20,
  },
});

interface NDAPDFProps {
  clientData: ClientData;
  signature: SignatureData;
  jesusSignatureBase64: string;
  effectiveDate: string;
}

export const NDAPDF: React.FC<NDAPDFProps> = ({
  clientData,
  signature,
  jesusSignatureBase64,
  effectiveDate,
}) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <Text style={styles.header}>MUTUAL NON-DISCLOSURE AGREEMENT</Text>

      <View style={styles.effectiveDate}>
        <Text>
          <Text style={styles.bold}>Effective Date:</Text> {effectiveDate}
        </Text>
      </View>

      <View style={styles.parties}>
        <Text style={styles.bold}>Parties:</Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>LowCode Agency, LLC:</Text> 30 N Gould St Ste R, Sheridan, WY 82801
        </Text>
        <Text style={styles.listItem}>
          <Text style={styles.bold}>{clientData.companyName}:</Text> {clientData.address}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Purpose</Text>
        <Text style={styles.paragraph}>
          The Parties wish to explore a potential business relationship regarding a software development project. In doing so, they may share "Confidential Information" (technical, financial, or business data).
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. Confidentiality Obligations</Text>
        <Text style={styles.paragraph}>
          The Party receiving information (the "Recipient") agrees to:
        </Text>
        <Text style={styles.listItem}>• Use the information only to evaluate the potential project.</Text>
        <Text style={styles.listItem}>• Protect it with the same degree of care they use for their own secret data.</Text>
        <Text style={styles.listItem}>• Share it only with employees or agents who "need to know" and are bound by similar secrecy rules.</Text>
        <Text style={styles.paragraph}>
          <Text style={styles.bold}>Marking:</Text> Written info should be marked "Confidential." Oral info should be identified as confidential at the time of disclosure and confirmed in writing within 30 days.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>3. Exclusions</Text>
        <Text style={styles.paragraph}>This Agreement does not apply to information that:</Text>
        <Text style={styles.listItem}>• Is or becomes public through no fault of the Recipient.</Text>
        <Text style={styles.listItem}>• Was already known to the Recipient before disclosure.</Text>
        <Text style={styles.listItem}>• Is rightfully obtained from a third party without restrictions.</Text>
        <Text style={styles.listItem}>• Is independently developed without using the Disclosing Party's info.</Text>
        <Text style={styles.listItem}>• Is required to be disclosed by law (provided the Recipient gives the Discloser prompt notice to contest the order).</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. No Rights or Warranties</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Ownership:</Text> No licenses or ownership rights are granted under this NDA.</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>"As-Is":</Text> Information is provided "as-is." Neither party guarantees the accuracy or completeness of the data provided.</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>No Commitment:</Text> This NDA does not obligate either party to enter into a contract or partnership.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>5. Export Control & Indemnity</Text>
        <Text style={styles.paragraph}>
          Recipient will not export any technical data received from the Discloser without complying with U.S. export laws (ITAR/EAR). Recipient agrees to indemnify the Discloser for any legal costs or fines resulting from a breach of this clause.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>6. Non-Solicitation</Text>
        <Text style={styles.paragraph}>
          For the duration of negotiations and one year following, neither party will actively solicit or hire the other party's employees involved in this project. (General public job postings are exempt).
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>7. Term and Survival</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Agreement Duration:</Text> This Agreement expires one year from the Effective Date.</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Protection Period:</Text> The obligation to keep information secret lasts for three years after the Agreement ends.</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Survival:</Text> Sections 4, 5, and 6 survive any termination.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>8. Remedies & Liability</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Injunctions:</Text> Breach of this NDA may cause irreparable harm; therefore, parties may seek immediate court injunctions.</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Damages:</Text> Neither party is liable for indirect or punitive damages, except in cases of intentional or reckless disclosure.</Text>
        <Text style={styles.listItem}>• <Text style={styles.bold}>Legal Fees:</Text> The prevailing party in any dispute is entitled to recover reasonable attorney's fees.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>9. Governing Law</Text>
        <Text style={styles.paragraph}>
          This Agreement is governed by the laws of Sheridan, Wyoming.
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>10. Entire Agreement</Text>
        <Text style={styles.paragraph}>
          This is the full agreement between the parties and can only be changed in a writing signed by both.
        </Text>
      </View>

      <View style={styles.signatureSection}>
        <View style={styles.signatureBlock}>
          <Text style={styles.signatureLabel}>LowCode Agency, LLC</Text>
          {jesusSignatureBase64 && (
            <Image style={styles.signatureImage} src={jesusSignatureBase64} />
          )}
          <View style={{ borderBottom: '1px solid #333', marginBottom: 5 }} />
          <Text style={styles.signatureName}>Jesus Vargas, Founder & CEO</Text>
        </View>

        <View style={styles.signatureBlock}>
          <Text style={styles.signatureLabel}>{clientData.companyName}</Text>
          {signature.type === 'draw' && signature.dataUrl ? (
            <Image style={styles.signatureImage} src={signature.dataUrl} />
          ) : signature.type === 'type' && signature.typedName ? (
            <Text style={styles.typedSignature}>{signature.typedName}</Text>
          ) : (
            <View style={styles.signatureLine} />
          )}
          <View style={{ borderBottom: '1px solid #333', marginBottom: 5 }} />
          <Text style={styles.signatureName}>{clientData.fullName}, {clientData.jobTitle}</Text>
        </View>
      </View>
    </Page>
  </Document>
);

export function getJesusSignatureBase64(): string {
  try {
    const signaturePath = path.join(process.cwd(), 'public', 'signature.png');
    const signatureBuffer = fs.readFileSync(signaturePath);
    return `data:image/png;base64,${signatureBuffer.toString('base64')}`;
  } catch (error) {
    console.error('Error reading signature file:', error);
    return '';
  }
}

export async function generateNDAPDF(props: NDAPDFProps): Promise<Buffer> {
  const document = <NDAPDF {...props} />;
  return await pdfRenderToBuffer(document as React.ReactElement);
}
