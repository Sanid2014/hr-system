import { Injectable } from '@nestjs/common';
import pdfParse from 'pdf-parse';

@Injectable()
export class AiExtractorService {
  private extractFromText(text: string) {
    const getValue = (pattern: RegExp, index = 1) => text.match(pattern)?.[index]?.trim() || null;

    return {
      name: getValue(/Name\s*:\s*(.+)/i),
      salary: getValue(/Salary\s*:\s*([\d,.]+)/i),
      contractStartDate: getValue(/(?:Start Date|Contract Start)\s*:\s*([\w\-\/,. ]+)/i),
      jobTitle: getValue(/(?:Job Title|Position)\s*:\s*(.+)/i)
    };
  }

  async extractContractDetails(input: { text?: string; base64Pdf?: string }) {
    let text = input.text || '';

    if (!text && input.base64Pdf) {
      const pdfBuffer = Buffer.from(input.base64Pdf, 'base64');
      const parsed = await pdfParse(pdfBuffer);
      text = parsed.text;
    }

    return this.extractFromText(text);
  }
}
