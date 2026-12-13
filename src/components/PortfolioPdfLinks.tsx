import React from "react";

// The PDF lives on Google Drive (shared: anyone with the link), so updating the file there updates the site.
// PDF Portfolio, PDF Portfolio link
const DRIVE_FILE_ID = "1RuzPU5DufuYQkcyyfrWikpyrC_0aq05n";
const VIEW_URL = `https://drive.google.com/file/d/${DRIVE_FILE_ID}/view?usp=sharing`;
const DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${DRIVE_FILE_ID}`;

const btn = "inline-flex items-center gap-2 text-[13px] font-semibold px-4 py-2 rounded-lg border border-orange-400 !text-orange-600 hover:bg-orange-50";
const icon = "w-4 h-4 shrink-0";

const FileIcon = () => (
    <svg className={icon} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
    </svg>
);

const DownloadIcon = () => (
    <svg className={icon} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v12M7 10l5 5 5-5M4 21h16" />
    </svg>
);

// View opens the Drive viewer in a new tab; Download uses Drive's direct-download link.
const PortfolioPdfLinks: React.FC = () => (
    <div className="flex flex-row flex-wrap justify-center md:justify-start gap-3">
        <a href={VIEW_URL} target="_blank" rel="noopener noreferrer" className={btn}><FileIcon />View portfolio (PDF)</a>
        <a href={DOWNLOAD_URL} className={btn}><DownloadIcon />Download PDF</a>
    </div>
);

export default PortfolioPdfLinks;
