import React from 'react';
import { motion } from 'framer-motion';
import { SectionData } from '../types';
import { BookOpen, Users, School, Lightbulb, TreeDeciduous, ScanLine } from 'lucide-react';

interface Props {
  data: SectionData;
}

const getImagePlaceholder = (type: string) => {
  // Using picsum as instructed for placeholders, with distinct sizes to prevent caching same image
  switch (type) {
    case 'tree': return 'https://picsum.photos/800/800?random=1';
    case 'book': return 'https://picsum.photos/800/800?random=2';
    case 'people': return 'https://picsum.photos/800/800?random=3';
    case 'classroom': return 'https://picsum.photos/800/800?random=4';
    case 'abstract': return 'https://picsum.photos/800/800?random=5';
    default: return 'https://picsum.photos/800/800?random=6';
  }
};

const SectionLayout: React.FC<Props> = ({ data }) => {
  const isCenter = data.alignment === 'center';
  const isRight = data.alignment === 'right';

  // Specific handling for the last QR code section
  if (data.imageType === 'qrcode') {
     return (
        <section id={data.id} className="min-h-screen w-full flex items-center justify-center bg-stone-900 text-white py-20 snap-start">
             <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">{data.title}</h2>
                    <p className="text-xl text-stone-300 mb-10">{data.subtitle}</p>
                    
                    <div className="bg-white p-4 rounded-3xl inline-block shadow-2xl">
                        {/* Placeholder for user provided QR code. In a real scenario, this would be the actual image asset */}
                         <img 
                            src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://example.com/appletree" 
                            alt="Product QR Code" 
                            className="w-64 h-64 md:w-80 md:h-80 object-contain"
                         />
                    </div>
                    
                    <div className="mt-8 max-w-xl mx-auto text-stone-400">
                        {data.content.map((p, i) => (
                            <p key={i} className="mb-4">{p}</p>
                        ))}
                    </div>
                </motion.div>
             </div>
        </section>
     )
  }

  return (
    <section id={data.id} className="min-h-screen w-full flex items-center justify-center py-20 px-6 relative overflow-hidden snap-start">
        {/* Background blobs based on alignment */}
        <div className={`absolute w-[400px] h-[400px] rounded-full blur-3xl opacity-20 -z-10
            ${isRight ? 'bg-red-200 left-0 top-20' : 'bg-green-200 right-0 bottom-20'}
        `} />

      <div className={`container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${isRight ? 'md:grid-flow-dense' : ''}`}>
        
        {/* Visual Side */}
        <motion.div 
           className={`${isCenter ? 'md:col-span-2 order-last mt-10' : isRight ? 'md:order-last' : 'md:order-first'}`}
           initial={{ opacity: 0, x: isRight ? 50 : -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
           viewport={{ once: true, margin: "-10%" }}
        >
            {isCenter ? (
                // Center layout typically uses a grid of cards or points
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {data.points?.map((point, idx) => (
                        <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 hover:shadow-md transition-shadow">
                            <h4 className="text-lg font-bold text-stone-800 mb-3 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                                {point.title}
                            </h4>
                            <p className="text-stone-600 text-sm leading-relaxed">{point.desc}</p>
                        </div>
                    ))}
                </div>
            ) : (
                // Side by side layout uses image
                <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] group">
                    <img 
                        src={getImagePlaceholder(data.imageType)} 
                        alt={data.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
            )}
        </motion.div>

        {/* Text Side */}
        <motion.div 
            className={`${isCenter ? 'md:col-span-2 text-center' : ''}`}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-10%" }}
        >
            <h2 className="text-3xl md:text-5xl font-bold text-stone-900 mb-2">{data.title}</h2>
            {data.subtitle && (
                <h3 className="text-xl md:text-2xl text-red-700 font-serif italic mb-8 opacity-80">{data.subtitle}</h3>
            )}
            
            <div className={`space-y-6 text-lg text-stone-600 leading-relaxed font-light ${isCenter ? 'max-w-3xl mx-auto' : ''}`}>
                {data.content.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                ))}
            </div>

            {/* If not center aligned, show points as a list here */}
            {!isCenter && data.points && (
                <ul className="mt-8 space-y-4">
                    {data.points.map((point, idx) => (
                        <li key={idx} className="flex gap-4 items-start">
                             <div className="mt-1 min-w-[24px] h-6 flex items-center justify-center rounded-full bg-stone-100 text-stone-500 text-xs">
                                {idx + 1}
                             </div>
                             <div>
                                 <strong className="block text-stone-800 font-semibold mb-1">{point.title}</strong>
                                 <span className="text-stone-500 text-sm">{point.desc}</span>
                             </div>
                        </li>
                    ))}
                </ul>
            )}
        </motion.div>

      </div>
    </section>
  );
};

export default SectionLayout;