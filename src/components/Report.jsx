import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Box, 
  Server, 
  Database, 
  Globe, 
  Code, 
  Terminal, 
  Play, 
  Pause, 
  CheckCircle, 
  Download, 
  FileCode, 
  Layers, 
  Cpu, 
  Wifi,
  HardDrive
} from 'lucide-react';

// --- Reusable Components ---

const SectionHeader = ({ icon: Icon, title, subtitle }) => (
  <div className="flex items-center gap-4 mb-6 border-b border-slate-100 pb-4">
    <div className="p-3 bg-blue-50 rounded-2xl text-blue-600">
      <Icon size={28} strokeWidth={1.5} />
    </div>
    <div>
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      {subtitle && <p className="text-slate-500 text-sm mt-1">{subtitle}</p>}
    </div>
  </div>
);

const CodeBlock = ({ filename, language, code }) => (
  <div className="rounded-xl overflow-hidden border border-slate-200 bg-[#1e1e1e] text-white shadow-lg my-6 dir-ltr text-left">
    <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-white/10">
      <div className="flex items-center gap-2">
        <FileCode size={16} className="text-blue-400" />
        <span className="text-xs font-mono text-slate-300">{filename}</span>
      </div>
      <span className="text-xs text-slate-500 uppercase">{language}</span>
    </div>
    <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed">
      <code>{code}</code>
    </pre>
  </div>
);

const ArchitectureNode = ({ icon: Icon, label, sublabel, color = "blue" }) => {
  const colors = {
    blue: "bg-blue-50 border-blue-200 text-blue-600",
    green: "bg-emerald-50 border-emerald-200 text-emerald-600",
    purple: "bg-purple-50 border-purple-200 text-purple-600",
    orange: "bg-orange-50 border-orange-200 text-orange-600",
  };

  return (
    <div className={`flex flex-col items-center p-4 rounded-2xl border-2 border-dashed ${colors[color]} min-w-[120px]`}>
      <Icon size={32} className="mb-2" strokeWidth={1.5} />
      <span className="font-bold text-sm text-slate-700">{label}</span>
      <span className="text-xs text-slate-500">{sublabel}</span>
    </div>
  );
};

// --- Mock Download Manager UI ---
const MockDownloadManager = () => {
  const [downloads, setDownloads] = useState([
    { id: 1, name: 'ubuntu-22.04-desktop.iso', size: '3.4 GB', progress: 100, status: 'completed', speed: '0 MB/s' },
    { id: 2, name: 'docker-desktop-installer.exe', size: '580 MB', progress: 45, status: 'downloading', speed: '12.5 MB/s' },
    { id: 3, name: 'project-assets.zip', size: '1.2 GB', progress: 12, status: 'paused', speed: '0 MB/s' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDownloads(prev => prev.map(d => {
        if (d.status === 'downloading') {
          const newProgress = d.progress + 1;
          return newProgress >= 100 
            ? { ...d, progress: 100, status: 'completed', speed: '0 MB/s' } 
            : { ...d, progress: newProgress };
        }
        return d;
      }));
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden dir-ltr">
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
          <div className="w-3 h-3 rounded-full bg-green-400"></div>
        </div>
        <span className="text-xs font-bold text-slate-500">Download Manager Dashboard</span>
      </div>
      <div className="p-4 space-y-3">
        {downloads.map(file => (
          <div key={file.id} className="bg-slate-50 rounded-lg p-3 border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${
                  file.status === 'completed' ? 'bg-green-100 text-green-600' :
                  file.status === 'paused' ? 'bg-amber-100 text-amber-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {file.status === 'completed' ? <CheckCircle size={16} /> : 
                   file.status === 'paused' ? <Pause size={16} /> : 
                   <Download size={16} />}
                </div>
                <div>
                  <div className="font-bold text-slate-700 text-sm">{file.name}</div>
                  <div className="text-xs text-slate-400">{file.size} • {file.status}</div>
                </div>
              </div>
              <span className="text-xs font-mono text-slate-500">{file.speed}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  file.status === 'completed' ? 'bg-green-500' :
                  file.status === 'paused' ? 'bg-amber-400' :
                  'bg-blue-500 animate-pulse'
                }`}
                style={{ width: `${file.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Report = () => {
  return (
    <div className="min-h-screen bg-slate-100 py-12 print:bg-white print:py-0 print:h-auto font-sans dir-rtl">
      
      {/* Floating Download Button */}
      <button 
        onClick={() => window.print()}
        className="fixed bottom-8 right-8 z-50 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-full shadow-2xl transition-all hover:scale-105 flex items-center gap-3 print:hidden group"
      >
        <Download className="group-hover:animate-bounce" />
        <span>دانلود گزارش (PDF)</span>
      </button>

      {/* Document Container */}
      <div className="max-w-[210mm] mx-auto bg-white min-h-[297mm] shadow-2xl print:shadow-none print:w-full print:max-w-none rounded-none md:rounded-3xl overflow-hidden">
        <div className="p-8 md:p-12 space-y-12 print:p-0">
          
          {/* Header Section */}
          <header className="relative bg-[#0F172A] text-white rounded-3xl p-8 overflow-hidden print:bg-white print:text-black print:border-b-2 print:border-black print:rounded-none mb-12">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500 rounded-full blur-[100px] opacity-20 print:hidden"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500 rounded-full blur-[100px] opacity-20 print:hidden"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="text-right w-full">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold mb-4 print:text-black print:border-black">
                  <Terminal size={12} />
                  <span>تمرین اختیاری - نمره اضافه</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-black tracking-tight mb-2 print:text-black">
                  طراحی و پیاده‌سازی<br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 print:text-black">
                    دانلود منیجر داکرایز شده
                  </span>
                </h1>
                <p className="text-slate-400 text-sm max-w-lg leading-relaxed print:text-slate-600">
                  پیاده‌سازی یک سیستم مدیریت دانلود مقیاس‌پذیر با معماری میکروسرویس و استفاده از تکنولوژی کانتینرایزیشن Docker
                </p>
              </div>

              <div className="flex flex-col items-end border-r-2 border-white/10 pr-6 print:border-black">
                <span className="text-2xl font-bold mb-1">کیانوش صفرزاده</span>
                <span className="text-slate-400 text-sm mb-2 print:text-slate-600">دانشجوی مهندسی کامپیوتر</span>
                <span className="font-mono text-slate-300 tracking-wider bg-white/5 px-2 py-1 rounded print:text-black print:bg-transparent print:p-0">991152131</span>
              </div>
            </div>
          </header>

          <main className="space-y-12">

            {/* Introduction */}
            <section className="break-inside-avoid">
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex gap-4">
                <div className="bg-white p-3 rounded-xl h-fit shadow-sm text-blue-600">
                  <Container size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-blue-900 text-lg mb-2">صورت مسئله</h3>
                  <p className="text-slate-700 leading-relaxed text-justify text-sm">
                    هدف این پروژه، ساخت یک اپلیکیشن مدیریت دانلود (Download Manager) مدرن است که در محیط ایزوله شده داکر (Dockerized Environment) اجرا شود. این سیستم شامل یک فرانت‌اند تعاملی، یک بک‌اند برای مدیریت صف دانلودها و استریم داده‌ها، و یک والیوم مشترک برای ذخیره‌سازی فایل‌ها می‌باشد.
                  </p>
                </div>
              </div>
            </section>

            {/* Architecture Diagram */}
            <section className="break-inside-avoid">
              <SectionHeader 
                icon={Layers} 
                title="معماری سیستم" 
                subtitle="طراحی میکروسرویس با داکر کامپوز"
              />
              
              <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 dir-ltr">
                <ArchitectureNode icon={Globe} label="Client" sublabel="Browser" color="blue" />
                <div className="hidden md:flex flex-col items-center text-slate-400">
                  <span className="text-xs mb-1">HTTP/80</span>
                  <div className="w-16 h-0.5 bg-slate-300"></div>
                </div>
                
                <div className="p-6 border-2 border-dashed border-slate-300 rounded-3xl bg-white relative">
                  <div className="absolute -top-3 left-4 bg-slate-100 px-2 text-xs font-bold text-slate-500">Docker Network</div>
                  <div className="flex flex-col md:flex-row gap-6">
                    <ArchitectureNode icon={Box} label="Frontend" sublabel="React + Nginx" color="purple" />
                    <ArchitectureNode icon={Server} label="Backend API" sublabel="Node.js / Python" color="green" />
                  </div>
                </div>

                <div className="hidden md:flex flex-col items-center text-slate-400">
                  <span className="text-xs mb-1">Volume</span>
                  <div className="w-16 h-0.5 bg-slate-300"></div>
                </div>
                <ArchitectureNode icon={Database} label="Storage" sublabel="/downloads" color="orange" />
              </div>
            </section>

            {/* Docker Configuration */}
            <section className="break-inside-avoid">
              <SectionHeader 
                icon={Container} 
                title="پیکربندی داکر" 
                subtitle="Docker Configuration"
              />
              <p className="text-slate-600 mb-4">
                برای اجرای این سرویس، از یک فایل <code className="bg-slate-100 px-1 rounded font-mono text-sm">docker-compose.yml</code> برای ارکستراسیون سرویس‌ها استفاده شده است.
              </p>
              
              <CodeBlock 
                filename="docker-compose.yml"
                language="YAML"
                code={`version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    volumes:
      - downloads_data:/app/downloads
    networks:
      - app_network

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend
    networks:
      - app_network

volumes:
  downloads_data:

networks:
  app_network:
    driver: bridge`}
              />
            </section>

            {/* Backend Logic */}
            <section className="break-inside-avoid">
              <SectionHeader 
                icon={Cpu} 
                title="هسته دانلود منیجر" 
                subtitle="Backend Implementation (Python)"
              />
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <p className="text-slate-600 mb-4 text-justify">
                    بخش بک‌اند وظیفه دریافت درخواست دانلود، مدیریت کانکشن‌ها و ذخیره فایل روی دیسک را بر عهده دارد. از کتابخانه <code className="bg-slate-100 px-1 rounded font-mono text-sm text-red-500">requests</code> با قابلیت <code className="bg-slate-100 px-1 rounded font-mono text-sm">stream=True</code> برای دانلود فایل‌های حجیم استفاده شده است تا رم سرور اشغال نشود.
                  </p>
                  <ul className="space-y-3 mt-6">
                    <li className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle size={16} className="text-green-500" />
                      <span>پشتیبانی از دانلودهای چندگانه (Multi-thread)</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle size={16} className="text-green-500" />
                      <span>نمایش لحظه‌ای وضعیت پیشرفت</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm text-slate-700">
                      <CheckCircle size={16} className="text-green-500" />
                      <span>ذخیره‌سازی پایدار در Docker Volume</span>
                    </li>
                  </ul>
                </div>
                <div className="-mt-8">
                  <CodeBlock 
                    filename="downloader.py"
                    language="PYTHON"
                    code={`def download_file(url, filename):
    response = requests.get(url, stream=True)
    total_size = int(response.headers.get('content-length', 0))
    
    with open(f"/app/downloads/{filename}", 'wb') as file:
        for data in response.iter_content(chunk_size=1024):
            file.write(data)
            update_progress(len(data))
            
    return {"status": "completed", "path": filename}`}
                  />
                </div>
              </div>
            </section>

            {/* Live Demo / Result */}
            <section className="break-inside-avoid">
              <SectionHeader 
                icon={Play} 
                title="نمایش عملکرد" 
                subtitle="Live Interface Demo"
              />
              <div className="bg-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="relative z-10 grid md:grid-cols-3 gap-8 items-center">
                  <div className="md:col-span-1 text-white">
                    <h4 className="text-xl font-bold mb-2">رابط کاربری مدرن</h4>
                    <p className="text-slate-400 text-sm mb-6">
                      طراحی شده با React و Tailwind CSS. این رابط کاربری وضعیت لحظه‌ای دانلودها را از طریق WebSocket از کانتینر بک‌اند دریافت می‌کند.
                    </p>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <MockDownloadManager />
                  </div>
                </div>
              </div>
            </section>

          </main>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm print:hidden">
            <p>Cloud Computing Course - Winter 2026</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Report;