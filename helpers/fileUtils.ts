import { PdfReader } from 'pdfreader';

// Parse the PDF buffer and extract all text content as a single string
export function extractPdfText(buffer: Buffer): Promise<string> {
    return new Promise((resolve, reject) => {
        let text = '';
        new PdfReader().parseBuffer(buffer, (err, item) => {
            if (err) return reject(err);  // reject promise on parsing error
            if (!item) return resolve(text); // finished parsing
            if (item.text) text += item.text;
        });
    });
}

export function removeSpaces(str: string) {
    return str.replace(/\s+/g, '').toLowerCase();
}
