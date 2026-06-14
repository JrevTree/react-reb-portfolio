const Contact: React.FC = () => {
    return (
        <div className="flex flex-col space-y-2">
            <div className="flex items-center gap-3">
                <div className="w-1 h-7 bg-orange-400 rounded-full" />
                <div className="font-bold text-[24px]">CONTACT</div>
            </div>
            <div className="flex flex-row gap-4">
                <a
                    href="mailto:puno.jrev@gmail.com"
                    className="flex items-center gap-3 px-6 py-4 bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group"
                >
                    <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div className="flex flex-col items-start">
                        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Email</div>
                        <div className="text-[14px] font-semibold text-gray-800 group-hover:text-orange-500 transition-colors">puno.jrev@gmail.com</div>
                    </div>
                </a>

                <a
                    href="https://www.linkedin.com/in/john-rev-puno-98066a187/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-6 py-4 bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 group"
                >
                    <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                    </div>
                    <div className="flex flex-col items-start">
                        <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">LinkedIn</div>
                        <div className="text-[14px] font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">John Rev Puno</div>
                    </div>
                </a>
            </div>
        </div>
    );
}

export default Contact;
