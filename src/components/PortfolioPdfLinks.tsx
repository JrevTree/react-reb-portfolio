import React from "react";

const PDF_URL = "/John-Rev-Puno-Portfolio.pdf";

const btn = "text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50";

// View opens the PDF in a new tab; Download saves it as a file.
const PortfolioPdfLinks: React.FC = () => (
    <div className="flex flex-row flex-wrap gap-3">
        <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className={btn}>View portfolio (PDF)</a>
        <a href={PDF_URL} download="John-Rev-Puno-Portfolio.pdf" className={btn}>Download PDF</a>
    </div>
);

export default PortfolioPdfLinks;
