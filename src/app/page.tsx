'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Wedding Date
const WEDDING_DATE = new Date('2025-06-15T18:00:00');

// Sample data
const MEMORIES = [
  { id: 1, src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600', alt: 'Wedding Moment 1' },
  { id: 2, src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600', alt: 'Couple Photo 1' },
  { id: 3, src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600', alt: 'Wedding Moment 2' },
  { id: 4, src: 'https://images.unsplash.com/photo-1464375117522-1311d6a5b81f?w=600', alt: 'Couple Photo 2' },
  { id: 5, src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=600', alt: 'Wedding Moment 3' },
  { id: 6, src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=600', alt: 'Couple Photo 3' },
];

const DATE_TIMELINE = [
  { date: 'June 2020', title: 'First Message', description: 'The conversation that started it all', image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=300' },
  { date: 'August 2020', title: 'First Meet', description: 'When we first met in person', image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=300' },
  { date: 'September 2020', title: 'First Date', description: 'Our official first date', image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=300' },
  { date: 'December 2020', title: 'First I Love You', description: 'When we both knew', image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300' },
  { date: 'June 2025', title: 'The Proposal', description: 'The beginning of forever', image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=300' },
];

const INITIAL_MESSAGES = [
  { id: 1, text: "Hey! I really enjoyed talking to you yesterday 😊", sender: 'him', time: '10:30 PM' },
  { id: 2, text: "Oh hi! Me too! You're so funny 😄", sender: 'her', time: '10:32 PM' },
  { id: 3, text: "So... would you like to grab coffee sometime?", sender: 'him', time: '10:33 PM' },
  { id: 4, text: "I'd love that! How about this weekend?", sender: 'her', time: '10:35 PM' },
];

const INITIAL_WISHES = [
  { id: 1, name: 'Sarah & Ahmed', message: 'Wishing you both a lifetime of love and happiness! ❤️', date: '2025-01-15' },
  { id: 2, name: 'Mohamed', message: 'Congratulations! May your journey together be beautiful.', date: '2025-01-14' },
  { id: 3, name: 'Fatima', message: 'So excited for your special day! 💕', date: '2025-01-13' },
];

const LOVESTORY_LINK = 'https://www.tiktok.com/@luvonline?_r=1&_t=ZS-94C5EfPbqGT';

// Components
function WelcomePage({ onEnter }: { onEnter: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-primary to-primary/95"
    >
      {/* Subtle overlay */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(https://images.unsplash.com/photo-1519741497674-611481863552?w=1920)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-primary/60" />

      <div className="relative z-10 text-center text-white px-6">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-great text-3xl md:text-4xl text-secondary mb-4"
        >
          You&apos;re Invited
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-playfair text-2xl md:text-3xl text-accent/90 mb-2"
        >
          أنتم مدعوون
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="font-playfair text-4xl md:text-5xl font-semibold mb-12"
        >
          Sarah & Ahmed
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={onEnter}
          className="font-playfair text-lg px-10 py-4 rounded-full border-2 border-secondary text-secondary hover:bg-secondary hover:text-primary transition-colors"
        >
          افتح الدعوة
        </motion.button>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="mt-4 text-white/70 font-cormorant text-sm"
        >
          Open invitation
        </motion.p>
      </div>
    </motion.section>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-couple-holding-hands-in-the-sunset-40427-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 gradient-overlay" />
      </div>

      {/* Content */}
      <motion.div 
        style={{ y, opacity }}
        className="relative z-10 text-center text-white px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="font-great text-4xl md:text-6xl mb-4 text-secondary">Save The Date</p>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="font-playfair text-5xl md:text-8xl font-semibold mb-6 tracking-wide"
        >
          From Hello <span className="font-great text-4xl md:text-6xl">&</span> Forever
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="font-cormorant text-xl md:text-2xl text-accent"
        >
          Sarah & Ahmed
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="mt-12 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center text-white/80"
          >
            <span className="text-sm font-cormorant mb-2">Scroll to begin</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function FirstMessage() {
  const [visibleMessages, setVisibleMessages] = useState<number[]>([]);

  useEffect(() => {
    const timers = INITIAL_MESSAGES.map((msg, index) => 
      setTimeout(() => setVisibleMessages(prev => [...prev, msg.id]), index * 1500)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-background to-blush flex items-center">
      <div className="max-w-4xl mx-auto px-4 w-full">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="font-great text-3xl text-rose-gold mb-4">It Started With A Message</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">First Message</h2>
        </motion.div>

        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-xl">
          <div className="space-y-4 min-h-[400px]">
            <AnimatePresence>
              {INITIAL_MESSAGES.map((msg, index) => (
                visibleMessages.includes(msg.id) && (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className={`chat-bubble ${msg.sender === 'him' ? 'received' : 'sent'}`}
                  >
                    <p className="font-cormorant text-lg">{msg.text}</p>
                    <span className="text-xs opacity-60 mt-1 block">{msg.time}</span>
                  </motion.div>
                )
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function FirstMeet() {
  return (
    <section className="min-h-screen py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-great text-3xl text-rose-gold mb-4">When It Became Real</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">First Meet</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="map-placeholder h-[400px] rounded-2xl flex items-center justify-center"
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="font-playfair text-2xl text-primary">Downtown Café</p>
              <p className="font-cormorant text-text-secondary">Cairo, Egypt</p>
            </div>
          </motion.div>

          {/* Polaroids */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: -5 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="polaroid float-animation"
              style={{ '--rotation': '-5deg' } as React.CSSProperties}
            >
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400" 
                alt="First meet"
                className="w-full h-48 object-cover"
              />
              <p className="font-cormorant text-center text-sm mt-2 text-text-secondary">August 2020</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 5 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
              className="polaroid float-animation-delay"
              style={{ '--rotation': '5deg' } as React.CSSProperties}
            >
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400" 
                alt="First meet 2"
                className="w-full h-48 object-cover"
              />
              <p className="font-cormorant text-center text-sm mt-2 text-text-secondary">The beginning</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FirstDateTimeline() {
  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-background to-accent overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-great text-3xl text-rose-gold mb-4">Our Journey</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">First Date Timeline</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-secondary/30 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {DATE_TIMELINE.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col md:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="flex-1 text-center md:text-right">
                  <span className="font-great text-2xl text-secondary">{item.date}</span>
                  <h3 className="font-playfair text-2xl text-primary">{item.title}</h3>
                  <p className="font-cormorant text-text-secondary">{item.description}</p>
                </div>
                
                <div className="w-4 h-4 rounded-full bg-secondary shadow-lg z-10" />
                
                <div className="flex-1">
                  <motion.div
                    whileHover={{ scale: 1.05, rotate: Math.random() * 4 - 2 }}
                    className="polaroid w-48 mx-auto"
                  >
                    <img 
                      src={item.image}
                      alt={item.title}
                      className="w-full h-32 object-cover"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecialMemories() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  return (
    <section className="min-h-screen py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-great text-3xl text-rose-gold mb-4">Cherished Moments</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">Special Memories</h2>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {MEMORIES.map((memory, index) => (
            <motion.div
              key={memory.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedImage(index)}
              className="cursor-pointer image-zoom-container aspect-square rounded-xl overflow-hidden"
            >
              <img 
                src={memory.src}
                alt={memory.alt}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                className="relative max-w-4xl w-full"
                onClick={e => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute -top-12 right-0 text-white text-xl hover:text-secondary"
                >
                  ✕ Close
                </button>
                <img 
                  src={MEMORIES[selectedImage].src.replace('w=600', 'w=1200')}
                  alt={MEMORIES[selectedImage].alt}
                  className="w-full h-auto rounded-lg"
                />
                <div className="flex justify-between mt-4">
                  <button
                    onClick={() => setSelectedImage(prev => prev !== null && prev > 0 ? prev - 1 : MEMORIES.length - 1)}
                    className="text-white hover:text-secondary font-cormorant text-xl"
                  >
                    ← Previous
                  </button>
                  <button
                    onClick={() => setSelectedImage(prev => prev !== null && prev < MEMORIES.length - 1 ? prev + 1 : 0)}
                    className="text-white hover:text-secondary font-cormorant text-xl"
                  >
                    Next →
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function KatbKetab() {
  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-background via-gold/10 to-background">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-great text-3xl text-gold mb-4">The Sacred Bond</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">Katb Ketab</h2>
        </motion.div>

        {/* Golden Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative p-8 md:p-12"
        >
          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-gold rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-gold rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-gold rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-gold rounded-br-lg" />

          {/* Ring Animation */}
          <div className="flex justify-center mb-8">
            <div className="ring-container">
              <div className="ring" />
              <div className="ring" />
              <div className="ring" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-20 h-20 bg-gold rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-great text-2xl">💍</span>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="text-center space-y-4">
            <p className="font-cormorant text-2xl text-text-secondary">
              In the presence of our loved ones
            </p>
            <h3 className="font-playfair text-3xl text-primary">
              عقد القران (مراسم الزواج)
            </h3>
            <p className="font-cormorant text-xl text-text-secondary">
              Will be held on
            </p>
            <p className="font-playfair text-4xl text-gold">
              June 15, 2025
            </p>
            <p className="font-cormorant text-xl text-text-secondary">
              At Grand Nile Hotel, Cairo
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WeddingDay() {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [rsvpForm, setRsvpForm] = useState({ name: '', attendance: 'yes', meals: 'chicken', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE.getTime() - now;
      
      setCountdown({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const addToCalendar = () => {
    const startDate = WEDDING_DATE.toISOString().replace(/-|:|\.\d{3}/g, '');
    const endDate = new Date(WEDDING_DATE.getTime() + 3 * 60 * 60 * 1000).toISOString().replace(/-|:|\.\d{3}/g, '');
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sarah+%26+Ahmed%27s+Wedding&dates=${startDate}/${endDate}&details=Join+us+to+celebrate+our+love!&location=Grand+Nile+Hotel,+Cairo`;
    window.open(calendarUrl, '_blank');
  };

  return (
    <section className="min-h-screen py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-great text-3xl text-rose-gold mb-4">The Big Day</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">Our Wedding Day</h2>
        </motion.div>

        {/* Countdown */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {Object.entries(countdown).map(([key, value]) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flip-card h-32"
            >
              <div className="flip-card-inner bg-primary text-white rounded-xl">
                <div className="flip-card-front flex flex-col items-center justify-center">
                  <span className="font-playfair text-4xl md:text-5xl">{value}</span>
                  <span className="font-cormorant text-lg capitalize">{key}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* RSVP Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-2xl text-primary mb-6">تأكيد الحضور</h3>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 p-8 rounded-xl text-center"
              >
                <span className="text-4xl">✅</span>
                <p className="font-cormorant text-xl mt-4">شكراً لتأكيدك! ننتظركم</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="الاسم"
                  required
                  value={rsvpForm.name}
                  onChange={e => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl font-cormorant focus:outline-none focus:border-secondary"
                />
                <select
                  value={rsvpForm.attendance}
                  onChange={e => setRsvpForm({ ...rsvpForm, attendance: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl font-cormorant focus:outline-none focus:border-secondary"
                >
                  <option value="yes">سأحضر بفرح</option>
                  <option value="no">مع الأسف لن أستطيع الحضور</option>
                </select>
                <select
                  value={rsvpForm.meals}
                  onChange={e => setRsvpForm({ ...rsvpForm, meals: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl font-cormorant focus:outline-none focus:border-secondary"
                >
                  <option value="chicken">دجاج</option>
                  <option value="beef">لحم</option>
                  <option value="vegetarian">نباتي</option>
                </select>
                <textarea
                  placeholder="رسالتك (اختياري)"
                  rows={3}
                  value={rsvpForm.message}
                  onChange={e => setRsvpForm({ ...rsvpForm, message: e.target.value })}
                  className="w-full p-4 border border-gray-200 rounded-xl font-cormorant focus:outline-none focus:border-secondary resize-none"
                />
                <button
                  type="submit"
                  className="w-full bg-secondary text-white py-4 rounded-xl font-playfair hover:bg-gold-dark transition-colors"
                >
                  إرسال التأكيد
                </button>
              </form>
            )}
          </motion.div>

          {/* Map & Calendar */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="map-placeholder h-64 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <svg className="w-12 h-12 text-secondary mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="font-playfair text-xl text-primary">Grand Nile Hotel</p>
                <p className="font-cormorant text-text-secondary">Cairo, Egypt</p>
              </div>
            </div>

            <button
              onClick={addToCalendar}
              className="w-full flex items-center justify-center gap-2 border-2 border-secondary text-secondary py-3 rounded-xl font-playfair hover:bg-secondary hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Add to Calendar
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function GuestWishes() {
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [newWish, setNewWish] = useState({ name: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWish.name && newWish.message) {
      setWishes([{ ...newWish, id: Date.now(), date: new Date().toISOString().split('T')[0] }, ...wishes]);
      setNewWish({ name: '', message: '' });
    }
  };

  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-background to-blush">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-great text-3xl text-rose-gold mb-4">Share Your Love</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-primary">Guest Wishes</h2>
        </motion.div>

        {/* Add Wish Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-lg mb-12"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            value={newWish.name}
            onChange={e => setNewWish({ ...newWish, name: e.target.value })}
            className="w-full p-3 border border-gray-200 rounded-lg font-cormorant mb-4 focus:outline-none focus:border-secondary"
          />
          <textarea
            placeholder="Your wishes for the couple..."
            required
            rows={3}
            value={newWish.message}
            onChange={e => setNewWish({ ...newWish, message: e.target.value })}
            className="w-full p-3 border border-gray-200 rounded-lg font-cormorant mb-4 focus:outline-none focus:border-secondary resize-none"
          />
          <button
            type="submit"
            className="w-full bg-rose-gold text-white py-3 rounded-lg font-playfair hover:bg-rose-gold/80 transition-colors"
          >
            Leave Your Wish 💕
          </button>
        </motion.form>

        {/* Wishes Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {wishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
            >
              <p className="font-cormorant text-lg text-text-secondary mb-4">"{wish.message}"</p>
              <div className="flex justify-between items-center">
                <span className="font-playfair text-primary">{wish.name}</span>
                <motion.span
                  whileHover={{ scale: 1.2 }}
                  className="text-rose-gold cursor-pointer"
                >
                  ❤️
                </motion.span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Viral CTA - عجبك التجربة */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="font-cormorant text-text-secondary mb-2">عجبك التجربة؟</p>
          <a
            href={LOVESTORY_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-playfair text-secondary hover:text-rose-gold transition-colors"
          >
            Made with LoveStory ❤️
            <span className="text-primary font-cormorant">— اعمل دعوتك</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function MadeWithLoveStory() {
  return (
    <section className="py-12 bg-primary border-t border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto px-4 text-center"
      >
        <p className="font-great text-2xl md:text-3xl text-secondary mb-2">Made with LoveStory ❤️</p>
        <a
          href={LOVESTORY_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block font-playfair text-accent hover:text-secondary transition-colors border border-accent/50 hover:border-secondary px-6 py-2 rounded-full mt-2"
        >
          Create yours — اعمل دعوتك
        </a>
      </motion.div>
    </section>
  );
}

function FinalEnding({ onConfetti }: { onConfetti: () => void }) {
  useEffect(() => {
    onConfetti();
  }, [onConfetti]);

  return (
    <section className="min-h-screen py-20 bg-primary flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-center px-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mb-8"
        >
          <img 
            src="https://images.unsplash.com/photo-1519741497674-611481863552?w=400"
            alt="Couple"
            className="w-48 h-48 rounded-full mx-auto object-cover border-4 border-gold"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="font-great text-4xl md:text-6xl text-gold mb-6"
        >
          Thank You
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3 }}
          className="font-playfair text-3xl md:text-5xl text-white mb-4"
        >
          From Hello To Forever
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="font-cormorant text-xl text-white/80 max-w-xl mx-auto"
        >
          Your presence at our wedding means the world to us.<br />
          We can't wait to celebrate this special moment with you!
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}
          className="mt-12"
        >
          <p className="font-great text-3xl text-secondary">Sarah & Ahmed</p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Navigation() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = ['hero', 'message', 'meet', 'timeline', 'memories', 'katb', 'wedding', 'wishes', 'ending'];
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-1/2 right-6 -translate-y-1/2 z-40 hidden md:block">
      <div className="flex flex-col gap-3">
        {['message', 'meet', 'timeline', 'memories', 'katb', 'wedding', 'wishes', 'ending'].map((section, index) => (
          <a
            key={section}
            href={`#${section}`}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === section ? 'bg-secondary scale-125' : 'bg-gray-300 hover:bg-secondary'
            }`}
            title={section.charAt(0).toUpperCase() + section.slice(1)}
          />
        ))}
      </div>
    </nav>
  );
}

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const [fireConfetti, setFireConfetti] = useState(false);

  const triggerConfetti = () => {
    setFireConfetti(true);
  };

  return (
    <main className="bg-background">
      <AnimatePresence mode="wait">
        {!hasEntered && (
          <WelcomePage key="welcome" onEnter={() => setHasEntered(true)} />
        )}
      </AnimatePresence>

      {hasEntered && (
        <>
          <Navigation />
          <div id="hero">
        <Hero />
      </div>
      
      <div id="message">
        <FirstMessage />
      </div>
      
      <div id="meet">
        <FirstMeet />
      </div>
      
      <div id="timeline">
        <FirstDateTimeline />
      </div>
      
      <div id="memories">
        <SpecialMemories />
      </div>
      
      <div id="katb">
        <KatbKetab />
      </div>
      
      <div id="wedding">
        <WeddingDay />
      </div>
      
      <div id="wishes">
        <GuestWishes />
      </div>
      
      <div id="ending">
        <FinalEnding onConfetti={triggerConfetti} />
      </div>

      <MadeWithLoveStory />
        </>
      )}

      {fireConfetti && typeof window !== 'undefined' && (
        <script dangerouslySetInnerHTML={{
          __html: `
            (function() {
              var colors = ['#c9a959', '#b76e79', '#f5e6d3', '#1a1a2e'];
              var confettiCount = 150;
              var confettiElements = [];
              
              for (var i = 0; i < confettiCount; i++) {
                var confetti = document.createElement('div');
                confetti.className = 'confetti-piece';
                confetti.style.left = Math.random() * 100 + 'vw';
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
                confetti.style.animationDelay = Math.random() * 2 + 's';
                confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
                document.body.appendChild(confetti);
                confettiElements.push(confetti);
              }
              
              setTimeout(function() {
                confettiElements.forEach(function(c) {
                  c.remove();
                });
              }, 5000);
            })();
          `
        }} />
      )}
    </main>
  );
}
