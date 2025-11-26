import React, { useRef, useState, useEffect } from 'react';

interface DrawToUnlockProps {
  onUnlock: () => void;
}

export const DrawToUnlock: React.FC<DrawToUnlockProps> = ({ onUnlock }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [message, setMessage] = useState("Draw the letter 'C' to unlock");
  const [errorShake, setErrorShake] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Store the path points {x, y}
  const points = useRef<{x: number, y: number}[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas size to match display size
    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.clientWidth;
        canvas.height = parent.clientHeight;
        
        // Set context styles
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.lineWidth = 6;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.strokeStyle = '#f472b6'; // pink-400
          ctx.shadowBlur = 10;
          ctx.shadowColor = '#ec4899';
        }
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    if (isSuccess) return;
    setIsDrawing(true);
    points.current = [];
    setMessage("Drawing...");
    
    const { x, y } = getCoords(e);
    points.current.push({ x, y });
    
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(x, y);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || isSuccess) return;
    e.preventDefault(); // Prevent scrolling on touch

    const { x, y } = getCoords(e);
    points.current.push({ x, y });

    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const endDrawing = () => {
    if (!isDrawing || isSuccess) return;
    setIsDrawing(false);
    
    const ctx = canvasRef.current?.getContext('2d');
    ctx?.closePath();

    validateDrawing();
  };

  const getCoords = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }

    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const validateDrawing = () => {
    const p = points.current;
    if (p.length < 10) {
      resetCanvas("Too short! Try again.");
      return;
    }

    // Heuristic for 'C':
    const xs = p.map(pt => pt.x);
    const ys = p.map(pt => pt.y);
    
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const width = maxX - minX;

    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    const height = maxY - minY;

    if (width < 50 || height < 50) {
      resetCanvas("Draw bigger please!");
      return;
    }

    const startPt = p[0];
    const endPt = p[p.length - 1];

    const isStartRight = startPt.x > minX + (width * 0.4);
    const isEndRight = endPt.x > minX + (width * 0.4);
    const hasLeftCurve = (startPt.x - minX > width * 0.3) && (endPt.x - minX > width * 0.3);
    const isTopDown = startPt.y < endPt.y;

    if (isStartRight && isEndRight && hasLeftCurve && isTopDown) {
      // SUCCESS!
      setIsSuccess(true);
      setMessage(""); // Clear text
      
      // Delay unlock to show the pop-up
      setTimeout(() => {
        onUnlock();
      }, 2000);
    } else {
      resetCanvas("Not quite a 'C'. Try again!");
    }
  };

  const resetCanvas = (msg: string) => {
    setMessage(msg);
    setErrorShake(true);
    setTimeout(() => setErrorShake(false), 500);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    
    if (canvas && ctx) {
      // Simple fade simulation by clearing after a delay
      setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        // Reset styles
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = '#f472b6';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#ec4899';
      }, 500);
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center w-full max-w-md mx-auto ${errorShake ? 'animate-bounce' : ''}`}>
      <div className="relative w-full aspect-square bg-white/10 backdrop-blur-md rounded-3xl border-2 border-white/20 shadow-2xl overflow-hidden group">
        
        {/* SUCCESS POP-UP */}
        {isSuccess && (
           <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm animate-pop-in">
              <span className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-pink-400 to-purple-400 drop-shadow-2xl filter brightness-125">
                C
              </span>
              <span className="text-2xl md:text-3xl font-bold text-white mt-4 drop-shadow-lg tracking-wide">
                for CHINNI 😊
              </span>
           </div>
        )}

        {/* Instruction Overlay */}
        {!isSuccess && (
          <div className="absolute top-4 left-0 right-0 text-center pointer-events-none select-none z-10">
            <p className={`text-xl font-bold transition-colors duration-300 ${message.includes('Perfect') ? 'text-green-400' : 'text-pink-200'}`}>
              {message}
            </p>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="w-full h-full touch-none cursor-crosshair active:cursor-grabbing"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={endDrawing}
          onMouseLeave={endDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={endDrawing}
        />
        
        {/* Guide visual hint (faint C) */}
        {!isDrawing && points.current.length === 0 && !isSuccess && (
           <div className="absolute inset-0 pointer-events-none opacity-20 flex items-center justify-center">
              <span className="text-[200px] font-serif text-white group-hover:opacity-30 transition-opacity">C</span>
           </div>
        )}
      </div>
      
      {!isSuccess && <p className="mt-4 text-gray-400 text-sm">Draw inside the box</p>}
    </div>
  );
};
