import * as pdfjsLib from 'pdfjs-dist';

// В Vite 5+ мы можем импортировать worker как URL
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export const getPdfInfo = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    return { totalPages: pdf.numPages };
};

export const extractTextFromPdf = async (file, startPage = 1, endPage = null) => {
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
  const totalPages = pdf.numPages;
  
  const finalEndPage = endPage ? Math.min(endPage, totalPages) : totalPages;
  const finalStartPage = Math.max(1, startPage);
  
  // Проверка на слишком большой объем страниц (ограничение в 50 за один раз для оптимизации)
  if (finalEndPage - finalStartPage > 50) {
     throw new Error("⚠️ Слишком много страниц для разовой загрузки. Выберите кусок меньше (до 50 стр.), чтобы браузер не завис.");
  }

  let fullText = "";

  for (let i = finalStartPage; i <= finalEndPage; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map(item => item.str).join(" ");
    fullText += pageText + "\n\n";
  }

  return { text: fullText, totalPages };
};
