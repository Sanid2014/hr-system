import { Injectable } from '@nestjs/common';

@Injectable()
export class AiExtractorService {
  extractContractDetails(text: string) {
    const getValue = (pattern: RegExp) => text.match(pattern)?.[1]?.trim() || null;
    return {
      name: getValue(/Name\s*:\s*(.+)/i),
      salary: getValue(/Salary\s*:\s*([\d,.]+)/i),
      contractStartDate: getValue(/(Start Date|Contract Start)\s*:\s*([\w\-\/,. ]+)/i),
      jobTitle: getValue(/(Job Title|Position)\s*:\s*(.+)/i)
    };
  }
}
