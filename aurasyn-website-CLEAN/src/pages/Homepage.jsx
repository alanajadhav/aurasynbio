/**
 * AURASYN.BIO - AWARD-WINNING INTERACTIVE MASTERPIECE
 * Parallax, morphing, animations, live graphics
 * Jaw-dropping UX/UI showcase
 */

import React, { useState, useEffect, useRef } from 'react';

const Homepage = () => {
  const [scrollY, setScrollY] = useState(0);
  const [email, setEmail] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredApp, setHoveredApp] = useState(null);
  const [chatTyping, setChatTyping] = useState({ question: 0, answer: 0 });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Typing effect for ATLAS chat - always playing
  useEffect(() => {
    const questionText = "I've had bad cramps the past 3 cycles, worse on day 2-3. Also anxious around day 23. Is this normal?";
    const answerText = "Day 23 anxiety: likely progesterone drop (luteal phase). Cramps day 2-3: prostaglandin spike. Both patterns normal. Try: magnesium 400mg daily, reduce caffeine days 20-28.";
    
    let qIndex = 0;
    let aIndex = 0;
    let phase = 'question'; // 'question', 'answer', 'pause'
    
    const typeInterval = setInterval(() => {
      if (phase === 'question') {
        if (qIndex < questionText.length) {
          qIndex++;
          setChatTyping({ question: qIndex, answer: 0 });
        } else {
          phase = 'answer';
        }
      } else if (phase === 'answer') {
        if (aIndex < answerText.length) {
          aIndex++;
          setChatTyping({ question: questionText.length, answer: aIndex });
        } else {
          phase = 'pause';
          setTimeout(() => {
            // Reset and loop
            qIndex = 0;
            aIndex = 0;
            phase = 'question';
            setChatTyping({ question: 0, answer: 0 });
          }, 2000);
        }
      }
    }, 40);
    
    return () => clearInterval(typeInterval);
  }, []);

  // Animated cycle phases for RHYTHM
  const [cyclePhase, setCyclePhase] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCyclePhase(prev => (prev + 1) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  // Animated graph data for AXIS
  const [graphData, setGraphData] = useState([50, 55, 53, 58, 62, 65, 68, 72, 75]);
  useEffect(() => {
    const interval = setInterval(() => {
      setGraphData(prev => [...prev.slice(1), Math.random() * 30 + 60]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Breathing animation for UNWIND
  const [breathScale, setBreathScale] = useState(1);
  useEffect(() => {
    const interval = setInterval(() => {
      setBreathScale(1 + Math.sin(Date.now() / 2000) * 0.2);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  // Knot unwinding animation
  const [knotProgress, setKnotProgress] = useState(0);

  const apps = [
    {
      id: 'atlas',
      name: 'ATLAS',
      tagline: 'AI that understands',
      description: '"I have cramps" → "Day 23, progesterone drop. Try magnesium." Conversations that actually help.',
      color: '#1F5C4A',
      visual: 'chat'
    },
    {
      id: 'unwind',
      name: 'UNWIND',
      tagline: 'Find your patterns',
      description: 'Anxiety every month? Track it. Day 24, every cycle. It\'s not random. It\'s data.',
      color: '#1F5C4A',
      visual: 'knot'
    },
    {
      id: 'rhythm',
      name: 'RHYTHM',
      tagline: 'Sync with your cycle',
      description: 'Your hormones change daily. Eat salmon on day 14. HIIT on day 8. Rest on day 2. Your body has a rhythm.',
      color: '#8B1538',
      visual: 'cycle'
    },
    {
      id: 'axis',
      name: 'AXIS',
      tagline: "Layman's terms your health",
      description: 'Your bone density at 60. Heart health at 75. Beautiful graphs that show tomorrow so you can change it today.',
      color: '#8B1538',
      visual: 'graph'
    },
    {
      id: 'sync',
      name: 'SYNC',
      tagline: 'Knowledge is power',
      description: 'Your body is changing. That\'s science, not scary. Education that treats teens like intelligent humans.',
      color: '#8B1538',
      visual: 'teen'
    },
    {
      id: 'you',
      name: 'YOU',
      tagline: 'Your body is a network',
      description: 'Everything talks to everything. See the connections modern medicine ignores.',
      color: '#8B1538',
      visual: 'masterpiece'
    },
    {
      id: 'nucleus',
      name: 'NUCLEUS',
      tagline: 'Your body, your lab',
      description: 'Low-carb during luteal phase? Track it like a scientist. Run real experiments. You are the research.',
      color: '#1F5C4A',
      visual: 'lab'
    }
  ];

  const renderAppVisual = (app) => {
    const isHovered = hoveredApp === app.id;
    
    switch(app.visual) {
      case 'chat':
        const questionText = "I've had bad cramps the past 3 cycles, worse on day 2-3. Also anxious around day 23. Is this normal?";
        const answerText = "Day 23 anxiety: likely progesterone drop (luteal phase). Cramps day 2-3: prostaglandin spike. Both patterns normal. Try: magnesium 400mg daily, reduce caffeine days 20-28.";
        
        const displayQuestion = questionText.slice(0, chatTyping.question);
        const displayAnswer = answerText.slice(0, chatTyping.answer);
        
        return (
          <div style={{ width: '280px', height: '200px', display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center', padding: '10px' }}>
            {chatTyping.question > 0 && (
              <div style={{
                padding: '14px 18px',
                background: '#C5D5CB',
                borderRadius: '18px 18px 18px 4px',
                fontSize: '12px',
                color: '#1B4D3E',
                lineHeight: '1.5',
                maxWidth: '85%',
                animation: 'fadeIn 0.3s ease-out'
              }}>
                {displayQuestion}
                {displayQuestion.length < questionText.length && (
                  <span style={{ opacity: 0.5 }}>|</span>
                )}
              </div>
            )}
            
            {chatTyping.answer > 0 && (
              <div style={{
                padding: '14px 18px',
                background: app.color,
                borderRadius: '18px 18px 4px 18px',
                fontSize: '11px',
                color: '#FFFFFF',
                lineHeight: '1.6',
                maxWidth: '90%',
                alignSelf: 'flex-end',
                animation: 'fadeIn 0.3s ease-out'
              }}>
                {displayAnswer}
                {displayAnswer.length < answerText.length && (
                  <span style={{ opacity: 0.7 }}>|</span>
                )}
              </div>
            )}
          </div>
        );
      
      case 'knot':
        const spread = isHovered ? 1 : 0;
        
        return (
          <svg width="520" height="480" viewBox="0 0 260 240">
            {/* Tight bundled scribble that becomes smooth mountain peaks - BIGGER, LONGER */}
            <path 
              d={`M ${40 - spread * 25} ${120 + (1 - spread) * 30}
                  Q ${55 + (1 - spread) * 40} ${85 + (1 - spread) * 55} ${70 - spread * 15} ${110 + (1 - spread) * 25}
                  Q ${85 + (1 - spread) * 35} ${125 + (1 - spread) * 45} ${100} ${110 - spread * 35}
                  Q ${110 - (1 - spread) * 20} ${80 - spread * 30} ${125} ${110 - spread * 50}
                  Q ${140 + (1 - spread) * 25} ${85 + (1 - spread) * 40} ${155} ${110 - spread * 40}
                  Q ${170 - (1 - spread) * 30} ${125 + (1 - spread) * 35} ${190 + spread * 25} ${110 + (1 - spread) * 20}`}
              fill="none" 
              stroke={app.color} 
              strokeWidth="4" 
              strokeLinecap="round"
              opacity="0.85"
              style={{ transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            
            {/* Additional tight scribbles that disappear to reveal mountains */}
            <path 
              d={`M ${60 + (1 - spread) * 20} ${105 + (1 - spread) * 35}
                  Q ${75 - (1 - spread) * 25} ${120 + (1 - spread) * 50} ${95 + (1 - spread) * 15} ${105 + (1 - spread) * 40}
                  Q ${115 + (1 - spread) * 20} ${90 + (1 - spread) * 55} ${135 - (1 - spread) * 15} ${110 + (1 - spread) * 30}`}
              fill="none" 
              stroke={app.color} 
              strokeWidth="3.5" 
              strokeLinecap="round"
              opacity={(1 - spread) * 0.7}
              style={{ transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            
            <path 
              d={`M ${70 + (1 - spread) * 15} ${115 + (1 - spread) * 25}
                  Q ${90 - (1 - spread) * 20} ${130 + (1 - spread) * 40} ${110 + (1 - spread) * 10} ${115 + (1 - spread) * 25}
                  Q ${125 + (1 - spread) * 15} ${105 + (1 - spread) * 45} ${145} ${115 + (1 - spread) * 20}`}
              fill="none" 
              stroke={app.color} 
              strokeWidth="3" 
              strokeLinecap="round"
              opacity={(1 - spread) * 0.5}
              style={{ transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            
            {/* Mountain baseline appears */}
            <line 
              x1={25 - spread * 15} 
              y1={160 + spread * 35} 
              x2={235 + spread * 15} 
              y2={160 + spread * 35}
              stroke={app.color} 
              strokeWidth="3" 
              opacity={spread * 0.5}
              style={{ transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            
            {/* Center bundle point */}
            <circle 
              cx="130" 
              cy={112 - spread * 10} 
              r={10 - spread * 6} 
              fill={app.color} 
              opacity={0.4 - spread * 0.3}
              style={{ transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
            <circle cx="130" cy={112 - spread * 10} r="3" fill="#C5D5CB" 
              style={{ transition: 'all 1.8s cubic-bezier(0.4, 0, 0.2, 1)' }}/>
          </svg>
        );
      
      case 'cycle':
        // Accurate cycle phases - 28 day cycle
        const dayOfCycle = (Math.floor(cyclePhase / 12.86) % 28) + 1;
        let currentPhase = '';
        let phaseColor = '';
        
        if (dayOfCycle >= 1 && dayOfCycle <= 5) {
          currentPhase = 'Menstrual';
          phaseColor = '#C47B93';
        } else if (dayOfCycle >= 6 && dayOfCycle <= 13) {
          currentPhase = 'Follicular';
          phaseColor = '#D4A5B5';
        } else if (dayOfCycle >= 14 && dayOfCycle <= 16) {
          currentPhase = 'Ovulation';
          phaseColor = '#8B1538';
        } else {
          currentPhase = 'Luteal';
          phaseColor = '#A64866';
        }
        
        return (
          <svg width="400" height="400" viewBox="0 0 200 200">
            {/* Background ring */}
            <circle cx="100" cy="100" r="75" fill="none" stroke="#C5D5CB" strokeWidth="20" opacity="0.2"/>
            
            {/* Menstrual: Days 1-5 (64 degrees = 5/28 * 360) */}
            <circle cx="100" cy="100" r="75" fill="none" 
              stroke="#C47B93" strokeWidth="20" 
              opacity={dayOfCycle <= 5 ? 1 : 0.3}
              strokeDasharray={`${(5/28) * 471} ${471 - (5/28) * 471}`}
              strokeDashoffset="118"
              transform="rotate(-90 100 100)"
              style={{ transition: 'opacity 0.5s' }}
            />
            
            {/* Follicular: Days 6-13 (103 degrees) */}
            <circle cx="100" cy="100" r="75" fill="none" 
              stroke="#D4A5B5" strokeWidth="20" 
              opacity={dayOfCycle >= 6 && dayOfCycle <= 13 ? 1 : 0.3}
              strokeDasharray={`${(8/28) * 471} ${471 - (8/28) * 471}`}
              strokeDashoffset={118 - (5/28) * 471}
              transform="rotate(-90 100 100)"
              style={{ transition: 'opacity 0.5s' }}
            />
            
            {/* Ovulation: Days 14-16 (39 degrees) */}
            <circle cx="100" cy="100" r="75" fill="none" 
              stroke="#8B1538" strokeWidth="20" 
              opacity={dayOfCycle >= 14 && dayOfCycle <= 16 ? 1 : 0.3}
              strokeDasharray={`${(3/28) * 471} ${471 - (3/28) * 471}`}
              strokeDashoffset={118 - (13/28) * 471}
              transform="rotate(-90 100 100)"
              style={{ transition: 'opacity 0.5s' }}
            />
            
            {/* Luteal: Days 17-28 (154 degrees) */}
            <circle cx="100" cy="100" r="75" fill="none" 
              stroke="#A64866" strokeWidth="20" 
              opacity={dayOfCycle >= 17 ? 1 : 0.3}
              strokeDasharray={`${(12/28) * 471} ${471 - (12/28) * 471}`}
              strokeDashoffset={118 - (16/28) * 471}
              transform="rotate(-90 100 100)"
              style={{ transition: 'opacity 0.5s' }}
            />
            
            {/* Center display */}
            <circle cx="100" cy="100" r="55" fill="#C5D5CB"/>
            <text x="100" y="98" textAnchor="middle" fill="#1B4D3E" fontSize="22" fontWeight="700">
              Day {dayOfCycle}
            </text>
            <text x="100" y="116" textAnchor="middle" fill={phaseColor} fontSize="13" fontWeight="600">
              {currentPhase}
            </text>
          </svg>
        );
      
      case 'graph':
        const fluctuatingData = graphData.map((val, i) => {
          const variance = Math.sin(i * 0.5 + Date.now() / 500) * 15;
          return Math.max(20, Math.min(100, val + variance));
        });
        
        return (
          <svg width="400" height="280" viewBox="0 0 200 140" style={{ marginTop: '30px' }}>
            {fluctuatingData.map((val, i) => (
              <rect key={i} x={i * 22} y={140 - val} width="18" height={val} 
                fill="#8B1538" opacity={isHovered ? "0.9" : "0.6"}
                style={{ transition: 'all 0.3s' }}/>
            ))}
            <polyline
              points={fluctuatingData.map((val, i) => `${i * 22 + 9},${140 - val}`).join(' ')}
              fill="none" stroke="#D4A5B5" strokeWidth="3"/>
          </svg>
        );
      
      case 'teen':
        return (
          <svg width="400" height="400" viewBox="0 0 200 200">
            {/* Abstract body shape */}
            <ellipse cx="100" cy="65" rx="35" ry="42" fill="#FFB6D9" opacity="0.4"/>
            <rect x="65" y="95" width="70" height="95" rx="35" fill="#FFB6D9" opacity="0.4"/>
            
            {/* Cute hearts */}
            {[
              { x: 55, y: 55 },
              { x: 145, y: 55 },
              { x: 50, y: 140 },
              { x: 150, y: 140 }
            ].map((pos, i) => (
              <g key={`heart-${i}`} opacity={isHovered ? "1" : "0.6"} style={{ transition: 'opacity 0.3s' }}>
                <path 
                  d={`M ${pos.x} ${pos.y + 4} 
                      L ${pos.x - 5} ${pos.y - 2} 
                      A 3 3 0 0 1 ${pos.x} ${pos.y - 4}
                      A 3 3 0 0 1 ${pos.x + 5} ${pos.y - 2} 
                      Z`}
                  fill="#FF69B4"
                />
              </g>
            ))}
            
            {/* Knowledge points */}
            <circle cx="100" cy="70" r="6" fill="#FF69B4"/>
            <circle cx="85" cy="130" r="6" fill="#FF69B4"/>
            <circle cx="115" cy="130" r="6" fill="#FF69B4"/>
            <circle cx="100" cy="160" r="6" fill="#FF69B4"/>
            
            {/* Connecting lines */}
            <line x1="100" y1="70" x2="85" y2="130" stroke="#FF69B4" strokeWidth="2" opacity="0.3"/>
            <line x1="100" y1="70" x2="115" y2="130" stroke="#FF69B4" strokeWidth="2" opacity="0.3"/>
            <line x1="85" y1="130" x2="100" y2="160" stroke="#FF69B4" strokeWidth="2" opacity="0.3"/>
            <line x1="115" y1="130" x2="100" y2="160" stroke="#FF69B4" strokeWidth="2" opacity="0.3"/>
            
            {/* Cute sparkle stars */}
            {[
              { x: 70, y: 90 },
              { x: 130, y: 90 },
              { x: 80, y: 170 },
              { x: 120, y: 170 }
            ].map((pos, i) => (
              <g key={i} opacity={isHovered ? "1" : "0.5"} style={{ transition: 'opacity 0.3s' }}>
                <line x1={pos.x - 5} y1={pos.y} x2={pos.x + 5} y2={pos.y} stroke="#FFB6D9" strokeWidth="2.5"/>
                <line x1={pos.x} y1={pos.y - 5} x2={pos.x} y2={pos.y + 5} stroke="#FFB6D9" strokeWidth="2.5"/>
                <line x1={pos.x - 3} y1={pos.y - 3} x2={pos.x + 3} y2={pos.y + 3} stroke="#FFB6D9" strokeWidth="2"/>
                <line x1={pos.x - 3} y1={pos.y + 3} x2={pos.x + 3} y2={pos.y - 3} stroke="#FFB6D9" strokeWidth="2"/>
              </g>
            ))}
          </svg>
        );
      
      case 'lab':
        return (
          <svg width="400" height="440" viewBox="0 0 200 220">
            {/* Erlenmeyer flask - narrow neck, wide base */}
            <path d="M 85 40 L 85 90 L 60 170 L 140 170 L 115 90 L 115 40 Z" 
              fill="none" stroke={app.color} strokeWidth="3"/>
            
            {/* Flask opening */}
            <line x1="85" y1="40" x2="115" y2="40" stroke={app.color} strokeWidth="3"/>
            
            {/* Liquid level */}
            <path d="M 72 115 L 65 150 L 135 150 L 128 115 Z" 
              fill={app.color} opacity="0.12"/>
            
            {/* Computational metrics bubbling inside - mix of colors */}
            {[
              { x: 80, y: 140, code: '78%', color: app.color },
              { x: 100, y: 145, code: '0.42', color: '#8B1538' },
              { x: 118, y: 135, code: '↑12', color: app.color }
            ].map((item, i) => {
              const bubbleY = item.y - Math.sin(Date.now() / 800 + i * 2) * 25;
              const opacity = 1 - ((item.y - bubbleY) / 40);
              
              return (
                <text
                  key={i}
                  x={item.x}
                  y={bubbleY}
                  fill={item.color}
                  fontSize="10"
                  fontFamily="monospace"
                  fontWeight="700"
                  textAnchor="middle"
                  opacity={Math.max(0.3, opacity)}
                >
                  {item.code}
                </text>
              );
            })}
            
            {/* Metrics overflowing out - burgundy and green mix */}
            {isHovered && [
              { x: 90, y: 32, code: '+3.2', color: '#8B1538' },
              { x: 100, y: 25, code: '94%', color: app.color },
              { x: 110, y: 30, code: '0.8', color: '#8B1538' }
            ].map((item, i) => (
              <text
                key={`overflow-${i}`}
                x={item.x}
                y={item.y}
                fill={item.color}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
                opacity="0.85"
                style={{ 
                  animation: 'fadeIn 0.5s ease-out',
                  animationDelay: `${i * 0.1}s`,
                  animationFillMode: 'both'
                }}
              >
                {item.code}
              </text>
            ))}
            
            {/* Side metrics - burgundy */}
            <text x="145" y="105" fill="#8B1538" fontSize="8" fontFamily="monospace" opacity="0.5">
              1.7
            </text>
            <text x="145" y="120" fill={app.color} fontSize="8" fontFamily="monospace" opacity="0.5">
              ↑5
            </text>
            <text x="50" y="110" fill="#8B1538" fontSize="8" fontFamily="monospace" opacity="0.5">
              62
            </text>
            <text x="50" y="125" fill={app.color} fontSize="8" fontFamily="monospace" opacity="0.5">
              0.3
            </text>
          </svg>
        );
      
      case 'masterpiece':
        const pulse = Math.sin(Date.now() / 1500) * 0.3 + 0.7;
        
        return (
          <svg width="560" height="720" viewBox="0 0 280 360" style={{ 
            background: '#C5D5CB',
            borderRadius: '20px',
            filter: 'drop-shadow(0 0 40px rgba(139, 21, 56, 0.3))'
          }}>
              <defs>
                <linearGradient id="bodyGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#8B1538" stopOpacity="0.8"/>
                  <stop offset="50%" stopColor="#C5D5CB" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#8B1538" stopOpacity="0.3"/>
                </linearGradient>
                <radialGradient id="panelGlow">
                  <stop offset="0%" stopColor="#8B1538" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#8B1538" stopOpacity="0"/>
                </radialGradient>
              </defs>
              
              {/* Circular platform at feet - 3 rings - CENTERED */}
              <ellipse cx="140" cy="330" rx="80" ry="12" fill="none" stroke="#8B1538" strokeWidth="2" opacity="0.3"/>
              <ellipse cx="140" cy="330" rx="60" ry="9" fill="none" stroke="#1F5C4A" strokeWidth="2" opacity="0.5"/>
              <ellipse cx="140" cy="330" rx="40" ry="6" fill="none" stroke="#8B1538" strokeWidth="2.5" opacity="0.7"/>
              
              {/* Reflection glow */}
              <ellipse cx="140" cy="330" rx="50" ry="8" fill="url(#panelGlow)" opacity="0.4"/>
              
              {/* Holographic scan lines across body - CENTERED */}
              {[0, 1, 2, 3, 4, 5].map(i => (
                <line 
                  key={`scan-${i}`}
                  x1="100" 
                  y1={70 + i * 42 + Math.sin((Date.now() / 800) + i) * 8}
                  x2="180" 
                  y2={70 + i * 42 + Math.sin((Date.now() / 800) + i) * 8}
                  stroke="#1F5C4A" 
                  strokeWidth="0.5" 
                  opacity={0.2 + Math.sin((Date.now() / 1000) + i) * 0.1}
                />
              ))}
              
              {/* CURVY FEMININE BODY */}
              {/* Head */}
              <ellipse cx="140" cy="50" rx="16" ry="22" fill="none" stroke="url(#bodyGlow)" strokeWidth="2.5" opacity={pulse}/>
              <ellipse cx="140" cy="50" rx="13" ry="18" fill="#8B1538" opacity="0.05"/>
              
              {/* Neck */}
              <line x1="140" y1="72" x2="140" y2="82" stroke="url(#bodyGlow)" strokeWidth="1.5" opacity={pulse}/>
              
              {/* Shoulders - curvy */}
              <path d="M 125 82 Q 140 80 155 82" stroke="url(#bodyGlow)" strokeWidth="2.5" fill="none" opacity={pulse}/>
              
              {/* Torso - hourglass curves */}
              {/* Left side - bust → waist → hip */}
              <path 
                d="M 125 82 
                   Q 118 95 120 110
                   Q 122 125 118 140
                   Q 116 155 120 170
                   Q 124 185 128 200"
                stroke="url(#bodyGlow)" 
                strokeWidth="2.5" 
                fill="none"
                opacity={pulse}
              />
              
              {/* Right side - hourglass curve */}
              <path 
                d="M 155 82
                   Q 162 95 160 110
                   Q 158 125 162 140
                   Q 164 155 160 170
                   Q 156 185 152 200"
                stroke="url(#bodyGlow)" 
                strokeWidth="2.5" 
                fill="none"
                opacity={pulse}
              />
              
              {/* Waist - narrowest point */}
              <path d="M 120 140 Q 140 138 160 140" stroke="url(#bodyGlow)" strokeWidth="1.5" fill="none" opacity={pulse * 0.5}/>
              
              {/* Hip curve */}
              <path d="M 128 200 Q 140 203 152 200" stroke="url(#bodyGlow)" strokeWidth="2.5" fill="none" opacity={pulse}/>
              
              {/* Internal glow fill - hourglass shape */}
              <path 
                d="M 125 82 Q 118 95 120 110 Q 122 125 118 140 Q 116 155 120 170 Q 124 185 128 200 Q 140 203 152 200 Q 156 185 160 170 Q 164 155 162 140 Q 158 125 160 110 Q 162 95 155 82 Q 140 80 125 82 Z" 
                fill="url(#bodyGlow)" 
                opacity="0.06"
              />
              
              {/* Legs - slender */}
              <path d="M 132 200 L 130 260 L 128 315" stroke="url(#bodyGlow)" strokeWidth="2" fill="none" opacity={pulse}/>
              <path d="M 148 200 L 150 260 L 152 315" stroke="url(#bodyGlow)" strokeWidth="2" fill="none" opacity={pulse}/>
              
              {/* Digital particle effect on body */}
              {Array.from({length: 50}, (_, i) => {
                const angle = (i * 137.5) % 360;
                const radius = 12 + (i % 3) * 4;
                const x = 140 + Math.cos(angle * Math.PI / 180) * (radius + Math.sin((Date.now() / 2000) + i) * 3);
                const yBase = 55 + (i % 10) * 22;
                const y = yBase + Math.sin((Date.now() / 1500) + i) * 2;
                
                return (
                  <circle 
                    key={`particle-${i}`}
                    cx={x} 
                    cy={y} 
                    r="0.8" 
                    fill="#1F5C4A"
                    opacity={0.3 + Math.sin((Date.now() / 1000) + i) * 0.3}
                  />
                );
              })}
              
              {/* Key health zones with glow */}
              {[
                { x: 140, y: 48, organ: 'brain', color: '#8B1538' },
                { x: 140, y: 125, organ: 'heart', color: '#8B1538' },
                { x: 128, y: 135, organ: 'lung-left', color: '#1F5C4A' },
                { x: 152, y: 135, organ: 'lung-right', color: '#1F5C4A' },
                { x: 140, y: 160, organ: 'gut', color: '#1F5C4A' },
                { x: 140, y: 185, organ: 'reproductive', color: '#8B1538' }
              ].map((zone, i) => (
                <g key={zone.organ}>
                  <circle cx={zone.x} cy={zone.y} r="6" fill={zone.color} opacity="0.15"/>
                  <circle cx={zone.x} cy={zone.y} r="3" fill={zone.color} opacity={pulse}/>
                  <circle cx={zone.x} cy={zone.y} r="1.2" fill="#C5D5CB"/>
                </g>
              ))}
              
            </svg>
        );
      
      default:
        return null;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Send email to backend or email service
    alert(`Thanks! We'll email you at ${email}`);
    setEmail('');
  };

  return (
    <div style={{ 
      background: '#1F5C4A',
      color: '#FFFFFF',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Inter", "Arial", sans-serif',
      overflow: 'hidden',
      position: 'relative'
    }}>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        html {
          scroll-behavior: smooth;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(80px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes letterReveal {
          from { opacity: 0; transform: translateY(30px) rotate(-5deg); }
          to { opacity: 1; transform: translateY(0) rotate(0deg); }
        }
        
        .letter {
          display: inline-block;
          animation: letterReveal 0.5s ease-out forwards;
          opacity: 0;
        }
        
        .app-card {
          transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          transform-style: preserve-3d;
        }
        
        .app-card:hover {
          transform: translateY(-20px) rotateX(5deg) scale(1.02);
          box-shadow: 0 30px 60px rgba(0,0,0,0.3);
        }
        
        @keyframes particle {
          0% { transform: translateY(0) translateX(0); opacity: 1; }
          100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
        }
      `}</style>

      {/* Cursor glow */}
      <div style={{
        position: 'fixed',
        width: '300px',
        height: '300px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(197,213,203,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
        left: mousePos.x - 150,
        top: mousePos.y - 150,
        transition: 'all 0.1s ease-out',
        zIndex: 9999
      }}/>

      {/* Minimal nav */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        padding: '32px 60px',
        background: `rgba(27, 77, 62, ${Math.min(scrollY / 300, 0.95)})`,
        backdropFilter: 'blur(20px)',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        transition: 'all 0.3s'
      }}>
        <div style={{
          fontSize: '16px',
          fontWeight: '600',
          letterSpacing: '3px',
          textTransform: 'lowercase'
        }}>
          aurasyn
        </div>
      </nav>

      {/* HERO with letter animation */}
      <section style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 60px',
        transform: `translateY(${scrollY * 0.5}px)`,
        opacity: 1 - scrollY / 800
      }}>
        <div>
          <h1 style={{
            fontSize: '140px',
            fontWeight: '800',
            lineHeight: '0.95',
            letterSpacing: '-5px'
          }}>
            {'Holistic'.split('').map((letter, i) => (
              <span 
                key={i} 
                className="letter" 
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {letter}
              </span>
            ))}
            <br />
            {'Intelligence'.split('').map((letter, i) => (
              <span 
                key={i} 
                className="letter" 
                style={{ 
                  animationDelay: `${(i + 9) * 0.05}s`,
                  color: '#C5D5CB'
                }}
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>
      </section>

      {/* Platform intro with zooming 3D neural network */}
      <section style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 60px',
        background: '#C5D5CB',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* 3D Layered neural network - ZOOMS IN as you scroll */}
        
        {/* Back layer */}
        <svg style={{
          position: 'absolute',
          width: '120%',
          height: '120%',
          top: '-10%',
          left: '-10%',
          opacity: 0.08 + Math.min(scrollY * 0.0015, 1) * 0.06,
          pointerEvents: 'none',
          transform: `scale(${1 + (scrollY * 0.0005) * 0.9}) translate(${scrollY * 0.03}px, ${scrollY * 0.02}px)`,
          transition: 'transform 0.4s ease-out'
        }}>
          <defs>
            <radialGradient id="nodeGlow3D">
              <stop offset="0%" stopColor="#8B1538" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#8B1538" stopOpacity="0"/>
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {[
            { x: '15%', y: '20%' }, { x: '25%', y: '15%' }, { x: '35%', y: '25%' },
            { x: '45%', y: '18%' }, { x: '55%', y: '22%' }, { x: '65%', y: '17%' },
            { x: '75%', y: '23%' }, { x: '85%', y: '19%' }, { x: '12%', y: '50%' },
            { x: '28%', y: '55%' }, { x: '48%', y: '48%' }, { x: '68%', y: '53%' },
            { x: '88%', y: '50%' }, { x: '18%', y: '80%' }, { x: '38%', y: '85%' },
            { x: '58%', y: '78%' }, { x: '78%', y: '82%' }
          ].map((node, i) => {
            const reveal = Math.min(scrollY * 0.002, 1);
            return (
              <g key={`back-${i}`} opacity={i < 17 * reveal ? 1 : 0} style={{ transition: 'opacity 0.5s' }}>
                <circle cx={node.x} cy={node.y} r="5" fill="#8B1538" opacity="0.5"/>
                {i < 16 && (
                  <line 
                    x1={node.x} y1={node.y}
                    x2={[
                      { x: '15%', y: '20%' }, { x: '25%', y: '15%' }, { x: '35%', y: '25%' },
                      { x: '45%', y: '18%' }, { x: '55%', y: '22%' }, { x: '65%', y: '17%' },
                      { x: '75%', y: '23%' }, { x: '85%', y: '19%' }, { x: '12%', y: '50%' },
                      { x: '28%', y: '55%' }, { x: '48%', y: '48%' }, { x: '68%', y: '53%' },
                      { x: '88%', y: '50%' }, { x: '18%', y: '80%' }, { x: '38%', y: '85%' },
                      { x: '58%', y: '78%' }, { x: '78%', y: '82%' }
                    ][i + 1].x}
                    y2={[
                      { x: '15%', y: '20%' }, { x: '25%', y: '15%' }, { x: '35%', y: '25%' },
                      { x: '45%', y: '18%' }, { x: '55%', y: '22%' }, { x: '65%', y: '17%' },
                      { x: '75%', y: '23%' }, { x: '85%', y: '19%' }, { x: '12%', y: '50%' },
                      { x: '28%', y: '55%' }, { x: '48%', y: '48%' }, { x: '68%', y: '53%' },
                      { x: '88%', y: '50%' }, { x: '18%', y: '80%' }, { x: '38%', y: '85%' },
                      { x: '58%', y: '78%' }, { x: '78%', y: '82%' }
                    ][i + 1].y}
                    stroke="#8B1538" strokeWidth="1" opacity="0.3"
                  />
                )}
              </g>
            );
          })}
        </svg>
        
        {/* Front layer with zoom and reveal */}
        <svg style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          top: 0,
          left: 0,
          opacity: 0.2 + Math.min(scrollY * 0.0015, 1) * 0.08,
          pointerEvents: 'none',
          transform: `scale(${1 + (scrollY * 0.0005)}) translate(${scrollY * -0.05}px, ${scrollY * -0.03}px)`,
          filter: 'url(#glow)',
          transition: 'transform 0.4s ease-out'
        }}>
          {[
            { x: '10%', y: '15%' }, { x: '18%', y: '25%' }, { x: '25%', y: '12%' }, { x: '32%', y: '28%' },
            { x: '40%', y: '18%' }, { x: '48%', y: '32%' }, { x: '55%', y: '15%' }, { x: '63%', y: '26%' },
            { x: '70%', y: '20%' }, { x: '78%', y: '30%' }, { x: '85%', y: '17%' }, { x: '92%', y: '25%' },
            { x: '8%', y: '42%' }, { x: '15%', y: '55%' }, { x: '23%', y: '48%' }, { x: '32%', y: '58%' },
            { x: '40%', y: '45%' }, { x: '50%', y: '52%' }, { x: '60%', y: '47%' }, { x: '68%', y: '56%' },
            { x: '75%', y: '50%' }, { x: '83%', y: '58%' }, { x: '90%', y: '48%' },
            { x: '12%', y: '72%' }, { x: '20%', y: '82%' }, { x: '30%', y: '75%' }, { x: '42%', y: '85%' },
            { x: '52%', y: '78%' }, { x: '62%', y: '88%' }, { x: '72%', y: '75%' }, { x: '82%', y: '82%' },
            { x: '88%', y: '72%' }
          ].map((node, i) => {
            const glowProgress = ((scrollY * 0.7 + i * 40) % 1200) / 1200;
            const isGlowing = Math.abs(glowProgress - 0.5) < 0.18;
            const glowIntensity = 1 - Math.abs(glowProgress - 0.5) / 0.18;
            const reveal = Math.min(scrollY * 0.0015, 1);
            const isRevealed = i < 32 * reveal;
            const nodeColor = i % 3 === 0 ? '#1F5C4A' : '#8B1538'; // Mix dark green and burgundy
            
            return (
              <g key={i} opacity={isRevealed ? 1 : 0} style={{ transition: 'opacity 0.6s' }}>
                <circle 
                  cx={`calc(${node.x} + 2px)`}
                  cy={`calc(${node.y} + 2px)`}
                  r="5" 
                  fill="#0F2922"
                  opacity="0.3"
                />
                
                <circle 
                  cx={node.x} 
                  cy={node.y} 
                  r={isGlowing ? 7 + glowIntensity * 2 : 5} 
                  fill={nodeColor}
                  opacity={isGlowing ? 0.8 + glowIntensity * 0.2 : 0.6}
                  style={{ transition: 'all 0.4s ease-out' }}
                />
                
                {isGlowing && (
                  <circle 
                    cx={node.x} 
                    cy={node.y} 
                    r={12 + glowIntensity * 6} 
                    fill="url(#nodeGlow3D)"
                    opacity={glowIntensity * 0.7}
                  />
                )}
                
                {i < 31 && isRevealed && [i + 1, i + 2, i + 5].filter(j => j < 32 && j < 32 * reveal).map(j => {
                  const targets = [
                    { x: '10%', y: '15%' }, { x: '18%', y: '25%' }, { x: '25%', y: '12%' }, { x: '32%', y: '28%' },
                    { x: '40%', y: '18%' }, { x: '48%', y: '32%' }, { x: '55%', y: '15%' }, { x: '63%', y: '26%' },
                    { x: '70%', y: '20%' }, { x: '78%', y: '30%' }, { x: '85%', y: '17%' }, { x: '92%', y: '25%' },
                    { x: '8%', y: '42%' }, { x: '15%', y: '55%' }, { x: '23%', y: '48%' }, { x: '32%', y: '58%' },
                    { x: '40%', y: '45%' }, { x: '50%', y: '52%' }, { x: '60%', y: '47%' }, { x: '68%', y: '56%' },
                    { x: '75%', y: '50%' }, { x: '83%', y: '58%' }, { x: '90%', y: '48%' },
                    { x: '12%', y: '72%' }, { x: '20%', y: '82%' }, { x: '30%', y: '75%' }, { x: '42%', y: '85%' },
                    { x: '52%', y: '78%' }, { x: '62%', y: '88%' }, { x: '72%', y: '75%' }, { x: '82%', y: '82%' },
                    { x: '88%', y: '72%' }
                  ];
                  const target = targets[j];
                  
                  const lineProgress = ((scrollY * 0.7 + i * 40 + j * 25) % 1200) / 1200;
                  const isLineGlowing = Math.abs(lineProgress - 0.5) < 0.12;
                  const lineIntensity = isLineGlowing ? 1 - Math.abs(lineProgress - 0.5) / 0.12 : 0;
                  const lineColor = (i + j) % 2 === 0 ? '#1F5C4A' : '#8B1538'; // Alternate colors
                  
                  return (
                    <line 
                      key={`${i}-${j}`}
                      x1={node.x} 
                      y1={node.y} 
                      x2={target.x}
                      y2={target.y}
                      stroke={lineColor} 
                      strokeWidth={isLineGlowing ? 2 + lineIntensity * 1.5 : 1.8}
                      opacity={isLineGlowing ? 0.7 + lineIntensity * 0.3 : 0.35}
                      style={{ transition: 'all 0.4s ease-out' }}
                    />
                  );
                })}
              </g>
            );
          })}
        </svg>

        <div style={{ maxWidth: '900px', textAlign: 'center', color: '#1B4D3E', position: 'relative', zIndex: 1 }}>
          <p style={{
            fontSize: '40px',
            lineHeight: '1.4',
            fontWeight: '400',
            letterSpacing: '-0.5px',
            marginBottom: '8px'
          }}>
            Your health is an
          </p>
          <p style={{
            fontSize: '68px',
            lineHeight: '1.2',
            fontWeight: '700',
            color: '#8B1538',
            letterSpacing: '-1px'
          }}>
            interconnected system
          </p>
        </div>
      </section>

      {/* APPS with interactive visuals */}
      <section style={{
        padding: '200px 60px',
        background: '#1B4D3E',
        position: 'relative',
        zIndex: 3
      }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '100px' }}>
            {apps.map((app, idx) => (
              <div
                key={app.id}
                className="app-card"
                onMouseEnter={() => setHoveredApp(app.id)}
                onMouseLeave={() => setHoveredApp(null)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: idx % 2 === 0 ? '1fr 1.5fr' : '1.5fr 1fr',
                  gap: '80px',
                  alignItems: 'center',
                  padding: '60px',
                  minHeight: '600px',
                  background: '#C5D5CB',
                  borderRadius: '32px',
                  border: `3px solid rgba(139, 21, 56, 0.3)`,
                  boxShadow: hoveredApp === app.id ? `0 20px 60px rgba(139, 21, 56, 0.15)` : '0 10px 30px rgba(0,0,0,0.08)'
                }}
              >
                {idx % 2 === 0 ? (
                  <>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      minHeight: '500px',
                      width: '100%'
                    }}>
                      {renderAppVisual(app)}
                    </div>
                    <div style={{ color: '#1B4D3E' }}>
                      <h3 style={{
                        fontSize: '64px',
                        fontWeight: '800',
                        color: '#1F5C4A',
                        letterSpacing: '-2px',
                        marginBottom: '16px',
                        lineHeight: '1'
                      }}>
                        {app.name}
                      </h3>
                      <p style={{
                        fontSize: '22px',
                        fontWeight: '600',
                        color: '#8B1538',
                        marginBottom: '24px',
                        fontStyle: 'italic',
                        letterSpacing: '-0.3px'
                      }}>
                        {app.tagline}
                      </p>
                      <p style={{
                        fontSize: '20px',
                        lineHeight: '1.6',
                        letterSpacing: '-0.2px',
                        color: '#1F5C4A'
                      }}>
                        {app.description}
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ color: '#1B4D3E' }}>
                      <h3 style={{
                        fontSize: '64px',
                        fontWeight: '800',
                        color: '#1F5C4A',
                        letterSpacing: '-2px',
                        marginBottom: '16px',
                        lineHeight: '1'
                      }}>
                        {app.name}
                      </h3>
                      <p style={{
                        fontSize: '22px',
                        fontWeight: '600',
                        color: '#8B1538',
                        marginBottom: '24px',
                        fontStyle: 'italic',
                        letterSpacing: '-0.3px'
                      }}>
                        {app.tagline}
                      </p>
                      <p style={{
                        fontSize: '20px',
                        lineHeight: '1.6',
                        letterSpacing: '-0.2px',
                        color: '#1F5C4A'
                      }}>
                        {app.description}
                      </p>
                    </div>
                    <div style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      minHeight: '500px',
                      width: '100%'
                    }}>
                      {renderAppVisual(app)}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WAITLIST */}
      <section style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '160px 60px',
        background: '#C5D5CB'
      }}>
        <div style={{ maxWidth: '600px', textAlign: 'center', color: '#1B4D3E' }}>
          <h2 style={{
            fontSize: '56px',
            fontWeight: '700',
            marginBottom: '56px',
            letterSpacing: '-1px',
            color: '#1F5C4A'
          }}>
            subscribe for updates
          </h2>

          <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: '0 auto' }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              style={{
                width: '100%',
                padding: '20px 28px',
                background: '#FFFFFF',
                border: '3px solid #1F5C4A',
                borderRadius: '12px',
                fontSize: '18px',
                color: '#1B4D3E',
                outline: 'none',
                textAlign: 'center',
                fontWeight: '500',
                marginBottom: '16px'
              }}
            />
            <button type="submit" style={{
              width: '100%',
              padding: '20px',
              background: '#8B1538',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '12px',
              fontSize: '18px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s'
            }}>
              subscribe
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '60px',
        background: '#1B4D3E',
        textAlign: 'center'
      }}>
        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginBottom: '16px' }}>
          research@aurasyn.bio
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>
          © 2025 Aurasyn
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
