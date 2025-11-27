import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SECTIONS } from '../constants';
import pptxgen from 'pptxgenjs';

const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isGenerating, setIsGenerating] = useState(false);

  // Simple scroll spy using the main container instead of window if scrolling is handled there
  useEffect(() => {
    const handleScroll = () => {
      // Logic adjusted for potential container scroll or window scroll
      // Since we moved to body scrolling in App.tsx via div, we attach listener to window still if height is body
      // but if we use a specific div container, we might need that ref. 
      // For now, let's assume standard window scroll or mapped structure.
      const sections = document.querySelectorAll('section');
      let current = '';
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top >= -200 && rect.top <= window.innerHeight / 2) {
          current = section.getAttribute('id') || '';
        }
      });
      if (current) setActiveSection(current);
    };
    
    // We attach to the scroll container or window. 
    // App.tsx has "h-screen overflow-y-scroll" on the div, so we should attach to that div. 
    // However, cleanly selecting it here without context is tricky. 
    // Let's attach to window "capture" phase or just rely on manual click for now for simplicity, 
    // or assume user scrolls the body.
    // If App.tsx has h-screen, the window doesn't scroll, the DIV does.
    // Let's find the scrolling container.
    const container = document.querySelector('div.h-screen.overflow-y-scroll');
    if (container) {
        container.addEventListener('scroll', handleScroll);
    } else {
        window.addEventListener('scroll', handleScroll);
    }

    return () => {
         if (container) container.removeEventListener('scroll', handleScroll);
         window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleExportPPT = async () => {
    setIsGenerating(true);
    try {
        const pres = new pptxgen();
        pres.layout = 'LAYOUT_16x9';

        // 1. Title Slide
        const slide1 = pres.addSlide();
        slide1.background = { color: 'FAFAF9' };
        slide1.addText("课程与教学论", { x: 1, y: 2, w: '80%', fontSize: 24, align: 'center', color: 'D32F2F' });
        slide1.addText("“苹果树” 主题学习", { x: 1, y: 3, w: '80%', fontSize: 48, align: 'center', bold: true, color: '1C1917' });
        slide1.addText("知识生长与传承的具象化演绎", { x: 1, y: 4.5, w: '80%', fontSize: 18, align: 'center', color: '57534E' });

        // 2. Loop Sections
        SECTIONS.forEach((section) => {
            const slide = pres.addSlide();
            slide.background = { color: 'FAFAF9' };

            // Title
            slide.addText(section.title, { x: 0.5, y: 0.5, fontSize: 28, bold: true, color: '1C1917' });
            if (section.subtitle) {
                slide.addText(section.subtitle, { x: 0.5, y: 1.0, fontSize: 16, italic: true, color: 'D32F2F' });
            }

            // Layout Logic
            // If QRCode (last section), center everything
            if (section.imageType === 'qrcode') {
                slide.background = { color: '1C1917' }; // Dark theme for end slide
                slide.addText(section.title, { x: 1, y: 1, w: '80%', align: 'center', fontSize: 32, bold: true, color: 'FFFFFF' });
                slide.addText(section.subtitle || '', { x: 1, y: 1.8, w: '80%', align: 'center', fontSize: 20, color: 'D6D3D1' });
                // Note: Adding images from URL might be blocked by CORS in some browsers.
                // We will add text instructions instead to be safe, or try the QR placeholder.
                slide.addText("请扫描屏幕上的二维码", { x: 1, y: 3, w: '80%', align: 'center', fontSize: 14, color: 'A8A29E' });
                return;
            }

            // Standard Layout (Text Left/Right, Image Left/Right)
            const isRight = section.alignment === 'right';
            const isCenter = section.alignment === 'center';

            if (isCenter) {
                // Center layout: Text on top, cards/points below
                let currentY = 1.5;
                section.content.forEach(p => {
                     slide.addText(p, { x: 1, y: currentY, w: '80%', fontSize: 12, color: '57534E', align: 'center' });
                     currentY += 0.5;
                });
                
                // Add points in a grid-like text way
                if (section.points) {
                    currentY += 0.5;
                    section.points.forEach((pt, idx) => {
                         slide.addText(`• ${pt.title}: ${pt.desc}`, { 
                             x: 1, y: currentY, w: '80%', fontSize: 11, color: '1C1917' 
                         });
                         currentY += 0.4;
                    });
                }

            } else {
                // Split Layout
                const txtX = isRight ? 0.5 : 5.0; // If Image Right, Text is Left (0.5)
                const imgX = isRight ? 5.5 : 0.5;

                // Text Content
                let textY = 1.5;
                section.content.forEach(p => {
                    slide.addText(p, { x: txtX, y: textY, w: 4.5, fontSize: 12, color: '57534E' });
                    textY += 0.6;
                });

                if (section.points) {
                    textY += 0.2;
                    section.points.forEach(pt => {
                        slide.addText(pt.title, { x: txtX, y: textY, w: 4.5, fontSize: 12, bold: true, color: '1C1917' });
                        textY += 0.3;
                        slide.addText(pt.desc, { x: txtX, y: textY, w: 4.5, fontSize: 11, color: '57534E' });
                        textY += 0.5;
                    });
                }

                // Image Placeholder box
                slide.addText("(Image Placeholder)", { 
                    x: imgX, y: 1.5, w: 4, h: 4, 
                    fill: { color: 'E5E5E5' }, align: 'center', color: 'A1A1AA' 
                });
            }
        });

        // Save
        await pres.writeFile({ fileName: "AppleTree_Campaign.pptx" });

    } catch (e) {
        console.error("PPT Generation Error", e);
        alert("Could not generate PPT automatically. Please present using the web view.");
    } finally {
        setIsGenerating(false);
    }
  };

  const navItems = [
    { id: 'philosophy', label: '理念' },
    { id: 'details', label: '产品' },
    { id: 'functions', label: '功能' },
    { id: 'scenarios', label: '场景' },
    { id: 'innovation', label: '亮点' },
  ];

  const scrollToSection = (id: string) => {
     const el = document.getElementById(id);
     el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1 }}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/20 flex gap-4 items-center"
    >
      <ul className="flex items-center gap-6 border-r border-stone-200 pr-6">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => scrollToSection(item.id)}
              className={`text-sm font-medium transition-colors duration-300 ${
                activeSection === item.id 
                  ? 'text-red-700' 
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
      
      <div className="flex items-center gap-3">
        <button
            onClick={() => scrollToSection('usage')}
            className="text-xs font-bold text-stone-900 hover:text-stone-600 transition-colors"
        >
            体验
        </button>
        <button
            onClick={handleExportPPT}
            disabled={isGenerating}
            className="bg-stone-900 text-white px-4 py-1.5 rounded-full text-xs font-bold hover:bg-stone-800 transition-colors disabled:opacity-50"
        >
            {isGenerating ? '导出中...' : '下载 PPT'}
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;