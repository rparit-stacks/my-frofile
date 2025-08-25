import React, { useRef, useEffect } from 'react';

const Abstract3DGrid = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Create animated 3D grid patterns
    const createGridPattern = () => {
      const patterns = [];
      
      // Hexagonal grid pattern
      for (let i = 0; i < 3; i++) {
        const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        pattern.setAttribute('class', 'hex-grid-3d');
        
        const centerX = Math.random() * window.innerWidth;
        const centerY = Math.random() * window.innerHeight;
        const radius = 50 + Math.random() * 100;
        const layers = 3 + Math.floor(Math.random() * 3);
        
        // Create hexagonal pattern
        for (let layer = 1; layer <= layers; layer++) {
          const hexRadius = (radius / layers) * layer;
          const hex = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
          
          let points = '';
          for (let angle = 0; angle < 6; angle++) {
            const x = centerX + hexRadius * Math.cos((angle * Math.PI) / 3);
            const y = centerY + hexRadius * Math.sin((angle * Math.PI) / 3);
            points += `${x},${y} `;
          }
          
          hex.setAttribute('points', points.trim());
          hex.setAttribute('fill', 'none');
          hex.setAttribute('stroke', 'rgba(218, 255, 1, 0.15)');
          hex.setAttribute('stroke-width', '1');
          hex.setAttribute('opacity', String(0.3 / layer));
          
          // Add 3D animation
          const animateTransform = document.createElementNS('http://www.w3.org/2000/svg', 'animateTransform');
          animateTransform.setAttribute('attributeName', 'transform');
          animateTransform.setAttribute('type', 'rotate');
          animateTransform.setAttribute('values', `0 ${centerX} ${centerY}; 360 ${centerX} ${centerY}`);
          animateTransform.setAttribute('dur', `${10 + layer * 2}s`);
          animateTransform.setAttribute('repeatCount', 'indefinite');
          
          hex.appendChild(animateTransform);
          pattern.appendChild(hex);
        }
        
        // Add connecting lines
        for (let line = 0; line < 6; line++) {
          const lineEl = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          const angle = (line * Math.PI) / 3;
          const x1 = centerX;
          const y1 = centerY;
          const x2 = centerX + radius * Math.cos(angle);
          const y2 = centerY + radius * Math.sin(angle);
          
          lineEl.setAttribute('x1', x1);
          lineEl.setAttribute('y1', y1);
          lineEl.setAttribute('x2', x2);
          lineEl.setAttribute('y2', y2);
          lineEl.setAttribute('stroke', 'rgba(218, 255, 1, 0.1)');
          lineEl.setAttribute('stroke-width', '0.5');
          
          // Add pulse animation
          const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
          animate.setAttribute('attributeName', 'opacity');
          animate.setAttribute('values', '0.1;0.3;0.1');
          animate.setAttribute('dur', `${2 + Math.random() * 3}s`);
          animate.setAttribute('repeatCount', 'indefinite');
          
          lineEl.appendChild(animate);
          pattern.appendChild(lineEl);
        }
        
        svg.appendChild(pattern);
        patterns.push(pattern);
      }
      
      // Circular grid patterns
      for (let i = 0; i < 4; i++) {
        const pattern = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        pattern.setAttribute('class', 'circular-grid-3d');
        
        const centerX = Math.random() * window.innerWidth;
        const centerY = Math.random() * window.innerHeight;
        const maxRadius = 30 + Math.random() * 80;
        const rings = 3 + Math.floor(Math.random() * 4);
        const segments = 8 + Math.floor(Math.random() * 8);
        
        // Create concentric circles
        for (let ring = 1; ring <= rings; ring++) {
          const radius = (maxRadius / rings) * ring;
          const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          
          circle.setAttribute('cx', centerX);
          circle.setAttribute('cy', centerY);
          circle.setAttribute('r', radius);
          circle.setAttribute('fill', 'none');
          circle.setAttribute('stroke', 'rgba(218, 255, 1, 0.12)');
          circle.setAttribute('stroke-width', '0.8');
          circle.setAttribute('opacity', String(0.4 / ring));
          
          // Add scale animation
          const animateTransform = document.createElementNS('http://www.w3.org/2000/svg', 'animateTransform');
          animateTransform.setAttribute('attributeName', 'transform');
          animateTransform.setAttribute('type', 'scale');
          animateTransform.setAttribute('values', '1;1.1;1');
          animateTransform.setAttribute('dur', `${3 + ring}s`);
          animateTransform.setAttribute('repeatCount', 'indefinite');
          
          circle.appendChild(animateTransform);
          pattern.appendChild(circle);
        }
        
        // Create radial lines
        for (let segment = 0; segment < segments; segment++) {
          const angle = (2 * Math.PI / segments) * segment;
          const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
          
          line.setAttribute('x1', centerX);
          line.setAttribute('y1', centerY);
          line.setAttribute('x2', centerX + maxRadius * Math.cos(angle));
          line.setAttribute('y2', centerY + maxRadius * Math.sin(angle));
          line.setAttribute('stroke', 'rgba(218, 255, 1, 0.08)');
          line.setAttribute('stroke-width', '0.5');
          
          // Add fade animation
          const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
          animate.setAttribute('attributeName', 'opacity');
          animate.setAttribute('values', '0;0.3;0');
          animate.setAttribute('dur', `${2 + segment * 0.2}s`);
          animate.setAttribute('repeatCount', 'indefinite');
          
          line.appendChild(animate);
          pattern.appendChild(line);
        }
        
        // Add center dot with pulse
        const centerDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        centerDot.setAttribute('cx', centerX);
        centerDot.setAttribute('cy', centerY);
        centerDot.setAttribute('r', '1.5');
        centerDot.setAttribute('fill', 'rgba(218, 255, 1, 0.6)');
        
        const pulseAnimate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        pulseAnimate.setAttribute('attributeName', 'r');
        pulseAnimate.setAttribute('values', '1.5;3;1.5');
        pulseAnimate.setAttribute('dur', '2s');
        pulseAnimate.setAttribute('repeatCount', 'indefinite');
        
        centerDot.appendChild(pulseAnimate);
        pattern.appendChild(centerDot);
        
        svg.appendChild(pattern);
        patterns.push(pattern);
      }
      
      return patterns;
    };

    const patterns = createGridPattern();

    // Handle resize
    const handleResize = () => {
      // Clear existing patterns
      patterns.forEach(pattern => {
        if (svg.contains(pattern)) {
          svg.removeChild(pattern);
        }
      });
      
      // Recreate patterns for new size
      const newPatterns = createGridPattern();
      patterns.splice(0, patterns.length, ...newPatterns);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ 
        opacity: 0.4,
        filter: 'blur(0.5px)'
      }}
    />
  );
};

export default Abstract3DGrid;