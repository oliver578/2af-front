import moment from "moment";

export const localDate = (date) => {
  return date ? moment(date).format("DD-MMM-YYYY") : "";
};

export const localShortDate = (date) => {
  return date ? moment(date).format("DD/MM/YY") : "";
};

export const localExtraShortDate = (date) => {
  return date ? moment(date).format("DD/MM") : "";
};

export const downloadFileByUrl = async (url, name) => {
  try {
    if (url) {
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", name);
      document.body.appendChild(link);
      link.click();

      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    }
  } catch (error) {
    console.error("Erreur lors du téléchargement du fichier:", error);
  }
};

export const downloadFileByPdfBuffer = (buffer, name = "Pièce d'identité.pdf") => {
  if (!buffer) {
    console.error("Aucun fichier à télécharger");
    return;
  }
  const blob = new Blob([buffer], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  URL.revokeObjectURL(url);
};