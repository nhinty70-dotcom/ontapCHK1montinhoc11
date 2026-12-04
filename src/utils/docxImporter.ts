import { unzipSync, strFromU8 } from 'fflate';
import {
  DEFAULT_ESSAY_QUESTIONS,
  DEFAULT_MCQ_QUESTIONS,
  LESSONS,
  OFFICIAL_ANSWER_KEY,
} from '../data/questions';
import { McqOption, McqQuestion, OptionLetter } from '../types/quiz';

function inferLessonId(text: string, fallbackIndex: number): string {
  const lower = text.toLowerCase();
  if (lower.includes('gimp') || lower.includes('chỉnh sửa ảnh') || lower.includes('bitmap') || lower.includes('pixel') || lower.includes('crop')) {
    if (lower.includes('màu') || lower.includes('vùng chọn') || lower.includes('fuzzy') || lower.includes('brightness') || lower.includes('hue')) {
      return 'bai-26';
    }
    return 'bai-25';
  }
  if (lower.includes('lừa đảo') || lower.includes('giao tiếp an toàn') || lower.includes('ứng xử')) {
    return 'bai-9';
  }
  if (lower.includes('thư điện tử') || lower.includes('email') || lower.includes('bcc') || lower.includes('mạng xã hội')) {
    return 'bai-8';
  }
  if (lower.includes('tìm kiếm') || lower.includes('site:') || lower.includes('ngoặc kép')) {
    return 'bai-7';
  }
  if (lower.includes('đám mây') || lower.includes('google drive') || lower.includes('chia sẻ tệp')) {
    return 'bai-6';
  }
  if (lower.includes('driver') || lower.includes('hdmi') || lower.includes('bluetooth') || lower.includes('thiết bị số')) {
    return 'bai-5';
  }
  if (lower.includes('cpu') || lower.includes('ram') || lower.includes('rom') || lower.includes('alu') || lower.includes('bên trong máy tính')) {
    return 'bai-4';
  }
  if (lower.includes('nguồn mở') || lower.includes('libreoffice') || lower.includes('chạy trên internet')) {
    return 'bai-3';
  }
  if (lower.includes('file explorer') || lower.includes('this pc') || lower.includes('thư mục')) {
    return 'bai-2';
  }
  if (lower.includes('hệ điều hành')) {
    return 'bai-1';
  }
  return DEFAULT_MCQ_QUESTIONS[fallbackIndex]?.lessonId || LESSONS[0].id;
}

export async function parseDocxToQuestionBank(file: File): Promise<{
  mcqs: McqQuestion[];
  parsedCount: number;
  fileName: string;
}> {
  const buffer = new Uint8Array(await file.arrayBuffer());
  const files = unzipSync(buffer);
  const docXml = files['word/document.xml'];
  if (!docXml) {
    throw new Error('Không tìm thấy nội dung văn bản trong tệp .docx.');
  }

  const xmlStr = strFromU8(docXml);
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlStr, 'application/xml');
  const paragraphs = Array.from(xmlDoc.getElementsByTagName('w:p'));

  const lines = paragraphs
    .map((p) => {
      const texts = Array.from(p.getElementsByTagName('w:t')).map((t) => t.textContent || '');
      return texts.join('').replace(/\s+/g, ' ').trim();
    })
    .filter(Boolean);

  const parsedMcqs: McqQuestion[] = [];
  let currentId: number | null = null;
  let currentPrompt = '';
  let currentOptions: Partial<Record<OptionLetter, string>> = {};

  const flushCurrent = () => {
    if (currentId !== null && currentPrompt) {
      const letters: OptionLetter[] = ['A', 'B', 'C', 'D'];
      const hasAll = letters.every((l) => Boolean(currentOptions[l]));
      if (hasAll) {
        const options: McqOption[] = letters.map((l) => ({
          id: l,
          text: currentOptions[l] as string,
        }));
        const correct = OFFICIAL_ANSWER_KEY[currentId] ?? 'A';
        const fallback = DEFAULT_MCQ_QUESTIONS.find((q) => q.id === currentId);
        parsedMcqs.push({
          id: currentId,
          lessonId: inferLessonId(currentPrompt + ' ' + options.map((o) => o.text).join(' '), currentId - 1),
          question: currentPrompt,
          options,
          correctAnswer: correct,
          explanation:
            fallback?.explanation ||
            `Đáp án đúng là ${correct}. Xem lại kiến thức trọng tâm trong ${
              LESSONS.find((l) => l.id === inferLessonId(currentPrompt, currentId! - 1))?.code ?? 'đề cương'
            }.`,
        });
      }
    }
  };

  for (const line of lines) {
    const qMatch = line.match(/^(?:Câu|CÂU)\s*(\d+)\s*[:.]\s*(.+)$/);
    if (qMatch) {
      flushCurrent();
      const num = parseInt(qMatch[1], 10);
      if (num >= 1 && num <= 35) {
        currentId = num;
        currentPrompt = qMatch[2].trim();
        currentOptions = {};
        // Check if inline options exist on the same line
        const inlineOpts = currentPrompt.split(/(?=\b[A-D]\s*[.)]\s*)/);
        if (inlineOpts.length > 1) {
          currentPrompt = inlineOpts[0].trim();
          for (let i = 1; i < inlineOpts.length; i++) {
            const optMatch = inlineOpts[i].match(/^([A-D])\s*[.)]\s*(.+)$/);
            if (optMatch) {
              currentOptions[optMatch[1] as OptionLetter] = optMatch[2].trim();
            }
          }
        }
      } else {
        currentId = null;
      }
      continue;
    }

    if (currentId !== null) {
      const segments = line.split(/(?=\b[A-D]\s*[.)]\s*)/);
      let matchedOption = false;
      for (const seg of segments) {
        const optMatch = seg.trim().match(/^([A-D])\s*[.)]\s*(.+)$/);
        if (optMatch) {
          currentOptions[optMatch[1] as OptionLetter] = optMatch[2].trim();
          matchedOption = true;
        }
      }
      if (!matchedOption && Object.keys(currentOptions).length === 0) {
        currentPrompt = `${currentPrompt} ${line}`.trim();
      }
    }
  }
  flushCurrent();

  if (parsedMcqs.length < 5) {
    throw new Error(
      `Chỉ trích xuất được ${parsedMcqs.length} câu hỏi hợp lệ. Vui lòng kiểm tra định dạng "Câu 1: ... A. ... B. ... C. ... D. ...".`
    );
  }

  // Merge with defaults if fewer than 35 extracted
  const mergedMap = new Map<number, McqQuestion>();
  for (const q of DEFAULT_MCQ_QUESTIONS) mergedMap.set(q.id, q);
  for (const q of parsedMcqs) mergedMap.set(q.id, q);

  return {
    mcqs: Array.from(mergedMap.values()).sort((a, b) => a.id - b.id),
    parsedCount: parsedMcqs.length,
    fileName: file.name,
  };
}

export { DEFAULT_ESSAY_QUESTIONS };
