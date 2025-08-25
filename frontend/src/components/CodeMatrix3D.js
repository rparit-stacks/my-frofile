import React, { useRef, useEffect } from 'react';

const CodeMatrix3D = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating 3D code elements
    const codeElements = [
      'const developer = "Rohit";',
      'class SpringBootApp {',
      '  @Autowired private Service;',
      '  return ResponseEntity.ok();',
      '}',
      'SELECT * FROM projects;',
      'git push origin main',
      '@RestController',
      'public void main() {',
      'System.out.println("Hello");',
      'import java.util.*;',
      'throw new Exception();',
      'List<String> skills = new ArrayList<>();',
      'Optional.ofNullable(data)',
      '@RequestMapping("/api/v1")'
    ];

    const createFloatingCode = () => {
      const codeElement = document.createElement('div');
      codeElement.className = 'floating-code-3d';
      codeElement.textContent = codeElements[Math.floor(Math.random() * codeElements.length)];
      
      // Random positioning
      const startX = Math.random() * window.innerWidth;
      const startY = Math.random() * window.innerHeight;
      const endX = startX + (Math.random() - 0.5) * 400;
      const endY = startY + (Math.random() - 0.5) * 300;
      
      // Random 3D transforms
      const rotateX = Math.random() * 360;
      const rotateY = Math.random() * 360;
      const rotateZ = Math.random() * 360;
      const scale = 0.3 + Math.random() * 0.7;
      
      codeElement.style.cssText = `
        position: absolute;
        left: ${startX}px;
        top: ${startY}px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 12px;
        color: rgba(218, 255, 1, ${0.1 + Math.random() * 0.3});
        background: rgba(218, 255, 1, 0.02);
        border: 1px solid rgba(218, 255, 1, 0.1);
        border-radius: 4px;
        padding: 4px 8px;
        white-space: nowrap;
        pointer-events: none;
        z-index: 1;
        transform: 
          perspective(1000px) 
          translate3d(0, 0, ${Math.random() * 100}px)
          rotateX(${rotateX}deg) 
          rotateY(${rotateY}deg) 
          rotateZ(${rotateZ}deg)
          scale(${scale});
        animation: float3d ${5 + Math.random() * 10}s linear infinite;
        backdrop-filter: blur(1px);
      `;

      // Create keyframes for this specific element
      const keyframes = `
        @keyframes float3d {
          0% {
            transform: 
              perspective(1000px) 
              translate3d(0, 0, ${Math.random() * 100}px)
              rotateX(${rotateX}deg) 
              rotateY(${rotateY}deg) 
              rotateZ(${rotateZ}deg)
              scale(${scale});
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: 
              perspective(1000px) 
              translate3d(${endX - startX}px, ${endY - startY}px, ${Math.random() * 200}px)
              rotateX(${rotateX + 360}deg) 
              rotateY(${rotateY + 360}deg) 
              rotateZ(${rotateZ + 180}deg)
              scale(${scale * 0.5});
            opacity: 0;
          }
        }
      `;

      // Add keyframes to document
      const style = document.createElement('style');
      style.textContent = keyframes;
      document.head.appendChild(style);

      container.appendChild(codeElement);

      // Remove element after animation
      setTimeout(() => {
        if (container.contains(codeElement)) {
          container.removeChild(codeElement);
        }
        if (document.head.contains(style)) {
          document.head.removeChild(style);
        }
      }, 15000);
    };

    // Create initial elements
    for (let i = 0; i < 8; i++) {
      setTimeout(() => createFloatingCode(), i * 2000);
    }

    // Continuously create new elements
    const interval = setInterval(() => {
      createFloatingCode();
    }, 3000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0"
      style={{ 
        perspective: '1000px',
        perspectiveOrigin: '50% 50%'
      }}
    />
  );
};

export default CodeMatrix3D;