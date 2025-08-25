import React, { useRef, useEffect } from 'react';

const Enhanced3DBackground = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let codeBlocks = [];
    let circularGrids = [];

    // Resize canvas
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    // Initialize 3D particles
    const initParticles = () => {
      particles = [];
      const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000));
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 500,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          vz: (Math.random() - 0.5) * 0.3,
          size: Math.random() * 3 + 1,
          opacity: Math.random() * 0.6 + 0.2,
          hue: Math.random() * 60 + 60,
          pulse: Math.random() * Math.PI * 2
        });
      }
    };

    // Initialize floating code blocks
    const initCodeBlocks = () => {
      codeBlocks = [];
      const codeSnippets = [
        'class BackendDev {',
        '  public void code() {',
        '    return "Java";',
        '  }',
        '}',
        '@RestController',
        '@RequestMapping("/api")',
        'SpringBoot.run();',
        'SELECT * FROM skills;',
        'git commit -m "feat"'
      ];

      for (let i = 0; i < 8; i++) {
        codeBlocks.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 300 + 100,
          vx: (Math.random() - 0.5) * 0.3,
          vy: (Math.random() - 0.5) * 0.2,
          vz: Math.sin(i) * 0.1,
          rotX: Math.random() * Math.PI,
          rotY: Math.random() * Math.PI,
          rotZ: Math.random() * Math.PI,
          rotVx: (Math.random() - 0.5) * 0.01,
          rotVy: (Math.random() - 0.5) * 0.01,
          rotVz: (Math.random() - 0.5) * 0.01,
          text: codeSnippets[i],
          opacity: Math.random() * 0.3 + 0.1,
          scale: Math.random() * 0.5 + 0.5
        });
      }
    };

    // Initialize circular grids
    const initCircularGrids = () => {
      circularGrids = [];
      
      for (let i = 0; i < 5; i++) {
        circularGrids.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          z: Math.random() * 400 + 200,
          radius: Math.random() * 100 + 50,
          rings: Math.floor(Math.random() * 4) + 3,
          segments: Math.floor(Math.random() * 12) + 8,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.02,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          vz: (Math.random() - 0.5) * 0.1,
          opacity: Math.random() * 0.2 + 0.1,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.03 + 0.01
        });
      }
    };

    // 3D projection
    const project3D = (x, y, z, fov = 800) => {
      const scale = fov / (fov + z);
      return {
        x: canvas.width / 2 + (x - canvas.width / 2) * scale,
        y: canvas.height / 2 + (y - canvas.height / 2) * scale,
        scale: scale
      };
    };

    // Draw 3D particles with connections
    const drawParticles = () => {
      // Draw connections first
      ctx.strokeStyle = 'rgba(218, 255, 1, 0.1)';
      ctx.lineWidth = 0.5;
      
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        const proj1 = project3D(p1.x, p1.y, p1.z);
        
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const distance = Math.sqrt(
            Math.pow(p1.x - p2.x, 2) + 
            Math.pow(p1.y - p2.y, 2) + 
            Math.pow(p1.z - p2.z, 2)
          );

          if (distance < 150) {
            const proj2 = project3D(p2.x, p2.y, p2.z);
            const alpha = Math.max(0, (150 - distance) / 150 * 0.2);
            
            ctx.strokeStyle = `rgba(218, 255, 1, ${alpha * Math.min(proj1.scale, proj2.scale)})`;
            ctx.beginPath();
            ctx.moveTo(proj1.x, proj1.y);
            ctx.lineTo(proj2.x, proj2.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(particle => {
        const projected = project3D(particle.x, particle.y, particle.z);
        const size = particle.size * projected.scale;
        
        particle.pulse += 0.05;
        const pulseSize = size + Math.sin(particle.pulse) * 0.5;
        
        ctx.globalAlpha = particle.opacity * projected.scale;
        ctx.fillStyle = `hsl(${particle.hue}, 100%, 75%)`;
        ctx.beginPath();
        ctx.arc(projected.x, projected.y, pulseSize, 0, Math.PI * 2);
        ctx.fill();

        // Add glow effect
        ctx.shadowColor = `hsl(${particle.hue}, 100%, 75%)`;
        ctx.shadowBlur = 10 * projected.scale;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      ctx.globalAlpha = 1;
    };

    // Draw floating 3D code blocks
    const drawCodeBlocks = () => {
      ctx.font = '14px JetBrains Mono, monospace';
      ctx.textAlign = 'center';
      
      codeBlocks.forEach(block => {
        const projected = project3D(block.x, block.y, block.z);
        
        ctx.save();
        ctx.translate(projected.x, projected.y);
        ctx.scale(projected.scale * block.scale, projected.scale * block.scale);
        
        // Apply 3D rotation effect
        const rotScale = Math.cos(block.rotX) * Math.cos(block.rotY);
        ctx.scale(Math.abs(rotScale), Math.abs(rotScale));
        
        ctx.globalAlpha = block.opacity * projected.scale * Math.abs(rotScale);
        
        // Draw code background
        const textWidth = ctx.measureText(block.text).width;
        const padding = 8;
        
        ctx.fillStyle = 'rgba(218, 255, 1, 0.05)';
        ctx.fillRect(-textWidth/2 - padding, -10, textWidth + padding * 2, 20);
        
        // Draw border
        ctx.strokeStyle = 'rgba(218, 255, 1, 0.2)';
        ctx.lineWidth = 1;
        ctx.strokeRect(-textWidth/2 - padding, -10, textWidth + padding * 2, 20);
        
        // Draw text
        ctx.fillStyle = 'rgba(218, 255, 1, 0.8)';
        ctx.fillText(block.text, 0, 5);
        
        ctx.restore();
      });
    };

    // Draw 3D circular grids
    const drawCircularGrids = () => {
      circularGrids.forEach(grid => {
        const projected = project3D(grid.x, grid.y, grid.z);
        
        ctx.save();
        ctx.translate(projected.x, projected.y);
        ctx.scale(projected.scale, projected.scale);
        ctx.rotate(grid.rotation);
        
        grid.pulse += grid.pulseSpeed;
        const pulseRadius = grid.radius + Math.sin(grid.pulse) * 10;
        
        ctx.globalAlpha = grid.opacity * projected.scale;
        ctx.strokeStyle = 'rgba(218, 255, 1, 0.3)';
        ctx.lineWidth = 1;

        // Draw concentric circles
        for (let ring = 1; ring <= grid.rings; ring++) {
          const radius = (pulseRadius / grid.rings) * ring;
          ctx.beginPath();
          ctx.arc(0, 0, radius, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Draw radial lines
        for (let segment = 0; segment < grid.segments; segment++) {
          const angle = (Math.PI * 2 / grid.segments) * segment;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(angle) * pulseRadius, Math.sin(angle) * pulseRadius);
          ctx.stroke();
        }

        // Draw center dot
        ctx.fillStyle = 'rgba(218, 255, 1, 0.6)';
        ctx.beginPath();
        ctx.arc(0, 0, 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      });
    };

    // Update particles
    const updateParticles = () => {
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;

        // Boundary checks with 3D depth
        if (particle.x < -50 || particle.x > canvas.width + 50) particle.vx *= -1;
        if (particle.y < -50 || particle.y > canvas.height + 50) particle.vy *= -1;
        if (particle.z < -200 || particle.z > 600) particle.vz *= -1;

        // Keep in bounds
        particle.x = Math.max(-50, Math.min(canvas.width + 50, particle.x));
        particle.y = Math.max(-50, Math.min(canvas.height + 50, particle.y));
        particle.z = Math.max(-200, Math.min(600, particle.z));
      });
    };

    // Update code blocks
    const updateCodeBlocks = () => {
      codeBlocks.forEach(block => {
        block.x += block.vx;
        block.y += block.vy;
        block.z += block.vz;
        
        block.rotX += block.rotVx;
        block.rotY += block.rotVy;
        block.rotZ += block.rotVz;

        // Boundary checks
        if (block.x < -100 || block.x > canvas.width + 100) block.vx *= -1;
        if (block.y < -100 || block.y > canvas.height + 100) block.vy *= -1;
        if (block.z < 50 || block.z > 500) block.vz *= -1;

        block.x = Math.max(-100, Math.min(canvas.width + 100, block.x));
        block.y = Math.max(-100, Math.min(canvas.height + 100, block.y));
        block.z = Math.max(50, Math.min(500, block.z));
      });
    };

    // Update circular grids
    const updateCircularGrids = () => {
      circularGrids.forEach(grid => {
        grid.x += grid.vx;
        grid.y += grid.vy;
        grid.z += grid.vz;
        grid.rotation += grid.rotationSpeed;

        // Boundary checks
        if (grid.x < -200 || grid.x > canvas.width + 200) grid.vx *= -1;
        if (grid.y < -200 || grid.y > canvas.height + 200) grid.vy *= -1;
        if (grid.z < 100 || grid.z > 700) grid.vz *= -1;

        grid.x = Math.max(-200, Math.min(canvas.width + 200, grid.x));
        grid.y = Math.max(-200, Math.min(canvas.height + 200, grid.y));
        grid.z = Math.max(100, Math.min(700, grid.z));
      });
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      updateParticles();
      updateCodeBlocks();
      updateCircularGrids();
      
      drawCircularGrids();
      drawCodeBlocks();
      drawParticles();
      
      animationRef.current = requestAnimationFrame(animate);
    };

    // Initialize
    resizeCanvas();
    initParticles();
    initCodeBlocks();
    initCircularGrids();
    animate();

    // Handle resize
    const handleResize = () => {
      resizeCanvas();
      initParticles();
      initCodeBlocks();
      initCircularGrids();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
};

export default Enhanced3DBackground;