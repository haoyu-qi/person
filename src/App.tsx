/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { 
  Cpu, 
  Network, 
  Radio, 
  Briefcase, 
  ArrowRight, 
  Linkedin, 
  Github, 
  ExternalLink,
  Menu,
  X,
  ChevronRight,
  Code2,
  Rocket,
  ShieldCheck,
  Globe,
  Video,
  CheckCircle
} from 'lucide-react';

// --- Types ---
interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  stats: { label: string; value: string }[];
  tags: string[];
  image: string;
}

interface Article {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  url: string;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: '01',
    category: '5G-A',
    title: '5G-A 低空安防防御系统',
    description: '景德镇国家级标杆项目：实现城市级空域安全监控与实时防御闭环。',
    stats: [{ label: '确认收入', value: '1 亿+' }],
    tags: ['Innovation', 'Governmental'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200',
  },
  {
    id: '02',
    category: 'AI Product',
    title: 'AI 产品线底层架构重构',
    description: '通过优化推理引擎与调度逻辑，全面提升自研大模型在私有化场景的资源效能。',
    stats: [
      { label: 'VRAM Saved', value: '30%' },
      { label: 'Efficiency Up', value: '50%' }
    ],
    tags: ['Agentic', 'Architecture'],
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200',
  }
];

const ARTICLES: Article[] = [
  {
    id: 'a4',
    category: 'Agentic Workflow',
    title: '一文读懂 Harness Engineering 的核心内容',
    subtitle: '超越提示与上下文工程的关键',
    description: '驾驭工程（Harness Engineering）是 AI Agent 走向生产环境的核心，本文深度解析其作为生产级 AI 应用开发范式的意义。',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800',
    url: 'https://mp.weixin.qq.com/s/Vf69-DkaVrJ6VgnDMb8hpQ'
  },
  {
    id: 'a1',
    category: 'AI Evolution',
    title: 'GUI已死，CLI当立？终端复兴与 GUI 的"降级"',
    subtitle: 'AI 时代原生软件的演进',
    description: '图形界面统治了三十年，但现在风向变了，感觉我们又回到了命令行。探索从 DOS Shell 到 AI Agent 终端的演进路径。',
    image: 'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&q=80&w=800',
    url: 'https://mp.weixin.qq.com/s/nvS3MMe3Lyw3FuZNaT_dlw'
  },
  {
    id: 'a2',
    category: 'Agentic Workflow',
    title: 'Clawdbot + Skills：超级个体时代',
    subtitle: 'Claude Skills 重塑生产力曲线',
    description: '超级个体时代真的落地了么？深入分析 Anthropic 正式发布的 Claude Skills 对未来工作流的深远影响。',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    url: 'https://mp.weixin.qq.com/s/aQfUlb-mVpHUc5PXY0iesg'
  },
  {
    id: 'a3',
    category: 'AI Industry',
    title: '微信封杀、45 亿豪赌与数字自由',
    subtitle: 'AI 春节档真相：大模型的入口决战',
    description: '2026 年的春节，国产大模型不仅是在技术秀肌肉，更是一场关于未来十年流量入口的生死决战。',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800',
    url: 'https://mp.weixin.qq.com/s/UXLqe-nKZ3Q2mN3bs63Omw'
  }
];

// --- Components ---

const ParticleBg = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: 0, y: 0, radius: 150 });
  const ripples = useRef<{ x: number, y: number, r: number, maxR: number, strength: number }[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;

    class Particle {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      density: number;
      vx: number;
      vy: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = 1.2;
        this.density = (Math.random() * 30) + 1;
        this.vx = 0;
        this.vy = 0;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }

      update() {
        // Friction and return force
        this.vx *= 0.94;
        this.vy *= 0.94;
        this.vx += (this.baseX - this.x) * 0.04;
        this.vy += (this.baseY - this.y) * 0.04;

        // Ambient drift
        this.vx += (Math.random() - 0.5) * 0.01;
        this.vy += (Math.random() - 0.5) * 0.01;

        // Ripples
        ripples.current.forEach(ripple => {
          let dx = this.x - ripple.x;
          let dy = this.y - ripple.y;
          let distance = Math.sqrt(dx * dx + dy * dy);
          
          // Force if near the ripple ring
          const rippleWidth = 100;
          if (Math.abs(distance - ripple.r) < rippleWidth) {
            let force = (1 - Math.abs(distance - ripple.r) / rippleWidth) * ripple.strength;
            let angle = Math.atan2(dy, dx);
            this.vx += Math.cos(angle) * force;
            this.vy += Math.sin(angle) * force;
          }
        });

        // Mouse hover effect (subtle)
        let dx = mouse.current.x - this.x;
        let dy = mouse.current.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.current.radius) {
          let forceDirectionX = dx / distance;
          let forceDirectionY = dy / distance;
          let force = (mouse.current.radius - distance) / mouse.current.radius;
          this.vx -= forceDirectionX * force * 0.5;
          this.vy -= forceDirectionY * force * 0.5;
        }

        this.x += this.vx;
        this.y += this.vy;
      }
    }

    const init = () => {
      if (!canvas) return;
      particles = [];
      const spacing = 25;
      for (let y = 0; y < canvas.height; y += spacing) {
        for (let x = 0; x < canvas.width; x += spacing) {
          particles.push(new Particle(x, y));
        }
      }
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleClick = (e: MouseEvent) => {
      if (!canvas) return;
      ripples.current.push({
        x: e.clientX,
        y: e.clientY - canvas.getBoundingClientRect().top,
        r: 0,
        maxR: Math.max(canvas.width, canvas.height) * 1.2,
        strength: 7
      });
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleClick);
    handleResize();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update ripples
      ripples.current = ripples.current.filter(r => r.r < r.maxR);
      ripples.current.forEach(r => {
        r.r += 10;
        r.strength *= 0.98;
      });

      particles.forEach(p => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleClick);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '专业领域', href: '#expertise' },
    { name: '实践案例', href: '#projects' },
    { name: '履历轨迹', href: '#experience' },
    { name: '行业洞见', href: '#articles' },
    { name: '关于我', href: '#about' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'glass-nav py-4' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="text-xl font-serif font-black text-gold uppercase tracking-widest">
          Qi Haoyu
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-serif font-bold tracking-tight hover:text-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-gold text-obsidian px-8 py-2 font-bold hover:bg-white transition-colors">
            Connect
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full bg-obsidian border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-lg font-serif font-bold"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="bg-gold text-obsidian px-8 py-3 font-bold w-full">
            Connect
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 px-6 md:px-12 overflow-hidden">
      <ParticleBg />
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gold/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-accent/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 space-y-8"
        >
          <div className="space-y-2">
            <span className="text-purple-accent tracking-[0.3em] uppercase text-[0.6875rem] font-bold">
              Product Architect & AI Expert
            </span>
            <h1 className="text-5xl md:text-8xl font-bold leading-tight">
              齐浩宇 | <br />
              <span className="text-gold">AI产品经理</span>
            </h1>
          </div>
          
          <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed font-light">
            从物理世界的逻辑构建，到数字智能的架构编排。深耕融合通信与 AI 领域，致力于通过 Agent 原生思维重塑企业效能。
          </p>

          <div className="flex gap-8 pt-4">
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-gold">10+</span>
              <span className="text-[0.6875rem] uppercase tracking-wider text-white/40">Years Experience</span>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="text-3xl font-serif font-bold text-purple-accent">1亿+</span>
              <span className="text-[0.6875rem] uppercase tracking-wider text-white/40">Project Value</span>
            </div>
          </div>
        </motion.div>

        {/* Avatar Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="md:col-span-5 flex justify-center md:justify-end items-center relative"
        >
          <div className="relative group">
            {/* Glow Background */}
            <div className="absolute inset-0 bg-gold/20 blur-[60px] rounded-full scale-125 group-hover:bg-purple-accent/20 transition-colors duration-1000" />
            
            {/* Main Avatar Circle */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-2 border-gold/30 p-2 overflow-hidden backdrop-blur-sm shadow-2xl shadow-gold/10"
            >
              <div className="w-full h-full rounded-full overflow-hidden border border-white/10">
                <img 
                  src="/avatar.jpg" 
                  alt="Qi Haoyu" 
                  className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800";
                  }}
                />
              </div>
            </motion.div>

            {/* Decorative Orbit Dot */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 -m-4 pointer-events-none"
            >
              <div className="absolute top-0 left-1/2 w-3 h-3 bg-purple-accent rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Expertise = () => {
  return (
    <section id="expertise" className="py-32 px-6 md:px-12 bg-surface-low">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-16">
          <h2 className="text-3xl font-serif font-bold tracking-tight">核心能力架构</h2>
          <div className="h-px flex-1 bg-gold/20" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* AI & Agent Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-2 bg-surface-highest p-8 relative overflow-hidden group"
          >
            <div className="relative z-10 h-full flex flex-col justify-between">
              <div>
                <Cpu className="text-purple-accent mb-6 w-10 h-10" />
                <h3 className="text-2xl font-bold mb-4">AI & Agent 原生重构</h3>
                <p className="text-white/60 text-sm mb-6">
                  产研效率提升 <span className="text-purple-accent font-bold text-lg">50% 以上</span>。基于大模型能力栈实现业务自动化闭环。
                </p>
              </div>
              <div className="bg-obsidian p-4 font-mono text-[10px] text-white/40 rounded-sm border border-white/5">
                <div className="flex gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-red-500/50" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                </div>
                <span className="text-purple-accent">class</span> <span className="text-gold">MCPAgent</span> {'{'}<br />
                &nbsp;&nbsp;<span className="text-purple-accent">constructor</span>(capabilities) {'{'}<br />
                &nbsp;&nbsp;&nbsp;&nbsp;this.context = <span className="text-purple-accent">"Enterprise_Workflow"</span>;<br />
                &nbsp;&nbsp;&nbsp;&nbsp;this.mcp_extension = capabilities;<br />
                &nbsp;&nbsp;{'}'}<br />
                &nbsp;&nbsp;<span className="text-purple-accent">async</span> execute() {'{'} <span className="text-white/20">// Logic...</span> {'}'}<br />
                {'}'}
              </div>
            </div>
            <div className="absolute bottom-0 right-0 opacity-5 group-hover:scale-110 transition-transform duration-700">
              <Cpu size={160} />
            </div>
          </motion.div>

          {/* 5G-A Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-surface-highest p-8 flex flex-col justify-between"
          >
            <div>
              <Radio className="text-gold mb-6 w-10 h-10" />
              <h3 className="text-xl font-bold mb-4">5G-A 创新应用</h3>
            </div>
            <p className="text-white/60 text-sm">
              <span className="text-gold font-bold block text-2xl mb-1">亿元级</span>
              国家标杆项目交付经验，深耕低空安防与融合通信。
            </p>
          </motion.div>

          {/* UC Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-surface-highest p-8 flex flex-col justify-between"
          >
            <div>
              <Network className="text-white/40 mb-6 w-10 h-10" />
              <h3 className="text-xl font-bold mb-4">融合通信 (UC)</h3>
            </div>
            <p className="text-white/60 text-sm">
              千万级并发与私有云部署，支撑超大型政企级实时通信需求。
            </p>
          </motion.div>

          {/* Audio/Video Expert & Project Management Card */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-surface-highest p-8 md:col-span-4 border border-white/5"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
              <div className="md:col-span-8">
                <div className="flex items-center gap-4 mb-8">
                  <Video className="text-purple-accent w-10 h-10" />
                  <h3 className="text-3xl font-bold">音视频专家</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 mb-8">
                  {[
                    "云视讯初级技术认证",
                    "云视讯中级技术认证",
                    "腾讯云从业认证",
                    "AWS 云从业认证",
                    "腾讯会议认证工程",
                    "罗技协作解决方案",
                    "POLY 产品顾问",
                    "AVAYA 售前技术认证"
                  ].map((cert) => (
                    <div key={cert} className="flex items-center gap-3 group/item">
                      <CheckCircle size={14} className="text-gold/60 group-hover/item:text-gold transition-colors" />
                      <span className="text-xs text-white/60 group-hover/item:text-white transition-colors">{cert}</span>
                    </div>
                  ))}
                </div>
                
                <p className="text-[10px] text-purple-accent/60 italic font-serif">
                  “保障极端网络环境下的极致视讯体验，构建智能音视频底座。”
                </p>
              </div>

              <div className="md:col-span-4 bg-obsidian/50 p-6 rounded-sm border border-white/5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <Briefcase className="text-gold w-6 h-6" />
                    <h4 className="text-lg font-bold">项目管理</h4>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-gold/60 font-bold">Certification</span>
                      <p className="text-sm font-bold">PMP 项目管理</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase tracking-widest text-white/20 font-bold">Competencies</span>
                      <ul className="text-xs text-white/60 space-y-2">
                        <li>• 项目生命周期管理</li>
                        <li>• 跨部门协作</li>
                        <li>• 资源整合</li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="mt-8">
                  <div className="h-[2px] w-full bg-gold/10 overflow-hidden">
                    <motion.div 
                      initial={{ x: "-100%" }}
                      animate={{ x: "0%" }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="h-full w-1/2 bg-gold/40"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Business Insights */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="md:col-span-4 bg-obsidian p-8 flex flex-col md:flex-row justify-between items-center gap-12 border border-white/5 mt-4"
          >
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-4">商业洞察与产品全生命周期管理</h3>
              <p className="text-white/60 leading-relaxed">
                10 年产品全生命周期经验，从 0 到 1 闭环产品 definition、研发管理及商业化落地。敏锐捕捉技术拐点，将其转化为业务增长引擎。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 shrink-0">
              <div className="text-center">
                <span className="block text-4xl font-serif font-bold text-gold">10Y</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Experience</span>
              </div>
              <div className="text-center">
                <span className="block text-4xl font-serif font-bold text-purple-accent">30+</span>
                <span className="text-[10px] uppercase tracking-widest text-white/40">Products</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <span className="text-gold tracking-widest uppercase text-xs block mb-4">Case Studies</span>
            <h2 className="text-5xl font-serif font-bold">架构实践案例</h2>
          </div>
          <div className="text-white/40 italic font-serif text-lg">
            "From logic to reality."
          </div>
        </div>

        <div className="space-y-32">
          {PROJECTS.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`group relative grid grid-cols-1 md:grid-cols-12 gap-0 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className={`md:col-span-7 aspect-[16/9] overflow-hidden ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className={`md:col-span-5 bg-surface-low p-12 flex flex-col justify-center shadow-2xl relative z-10 ${index % 2 === 0 ? '-ml-0 md:-ml-24 mt-8 md:mt-24' : '-mr-0 md:-mr-24 mb-8 md:mb-24 order-2 md:order-1'}`}>
                <span className="text-gold font-bold text-xs tracking-[0.3em] uppercase mb-4">
                  Project {project.id} / {project.category}
                </span>
                <h3 className="text-3xl font-bold mb-6">{project.title}</h3>
                <p className="text-white/60 mb-8 leading-relaxed italic">{project.description}</p>
                
                <div className="flex flex-wrap gap-8 mb-8">
                  {project.stats.map((stat) => (
                    <div key={stat.label}>
                      <span className="text-3xl font-serif font-bold text-gold">{stat.value}</span>
                      <span className="block text-[10px] uppercase text-white/40">{stat.label}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] border border-white/10 px-3 py-1 text-white/40 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const skills = [
    { name: 'AI & AGENT ARCHITECTURE', value: 95, color: 'bg-purple-accent' },
    { name: '5G-A & COMMUNICATION', value: 90, color: 'bg-gold' },
    { name: 'PRODUCT MANAGEMENT (LIFECYCLE)', value: 88, color: 'bg-white' },
  ];

  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-surface-low">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Timeline */}
        <div>
          <h2 className="text-3xl font-serif font-bold mb-16 tracking-tight">履历轨迹</h2>
          <div className="space-y-12 relative">
            <div className="absolute left-[3.5px] top-2 bottom-2 w-[1px] bg-white/10" />
            
            <div className="relative pl-10">
              <div className="absolute left-0 top-1.5 w-2 h-2 bg-gold" />
              <span className="text-xs font-bold text-gold tracking-widest block mb-2">2024 - PRESENT</span>
              <h4 className="text-xl font-bold">华平股份</h4>
              <p className="text-white/60 text-sm mt-2">AI产品经理 · 引领 AI 通信与 Agent 架构落地</p>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1.5 w-2 h-2 bg-white/20" />
              <span className="text-xs font-bold text-white/40 tracking-widest block mb-2">2023 - 2024</span>
              <h4 className="text-xl font-bold">深圳惠通 / 华为 PM</h4>
              <p className="text-white/60 text-sm mt-2">项目经理 · 负责 5G-A 国家标杆项目交付</p>
            </div>

            <div className="relative pl-10">
              <div className="absolute left-0 top-1.5 w-2 h-2 bg-white/20" />
              <span className="text-xs font-bold text-white/40 tracking-widest block mb-2">2021 - 2023</span>
              <h4 className="text-xl font-bold">神州数码</h4>
              <p className="text-white/60 text-sm mt-2">产品经理 · 云原生与政企融合通信方案</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="bg-obsidian p-12 relative border border-white/5">
          <h2 className="text-2xl font-serif font-bold mb-12">核心技能域</h2>
          <div className="space-y-8">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between text-xs font-bold tracking-widest">
                  <span>{skill.name}</span>
                  <span className={skill.color.replace('bg-', 'text-')}>{skill.value}%</span>
                </div>
                <div className="h-1 w-full bg-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full ${skill.color}`} 
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 pt-8 border-t border-white/5 grid grid-cols-2 gap-8">
            <div className="text-[10px] leading-relaxed text-white/40 uppercase tracking-widest">
              Keywords: MCP, RAG, WebRTC, Multi-modal LLM, Micro-services, SD-WAN.
            </div>
            <div className="text-[10px] leading-relaxed text-white/40 uppercase tracking-widest">
              Certifications: PMP, Advanced Systems Integration Manager.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Articles = () => {
  return (
    <section id="articles" className="py-32 overflow-hidden">
      <div className="px-6 md:px-12 max-w-7xl mx-auto mb-16">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-serif font-bold tracking-tight">最新洞见</h2>
          <div className="h-px w-24 bg-gold/20" />
        </div>
        <p className="text-white/40 text-sm mt-4 uppercase tracking-[0.2em]">Latest Articles & Insights</p>
      </div>

      <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-8 px-6 md:px-12 pb-12">
        {ARTICLES.map((article) => (
          <motion.article 
            key={article.id}
            className="flex-none w-[320px] md:w-[450px] snap-start group"
          >
            <div className="aspect-[16/10] overflow-hidden mb-8 bg-surface-highest">
              <img 
                src={article.image} 
                alt={article.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-4">
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-gold border border-gold/30 px-2 py-1">
                {article.category}
              </span>
              <div>
                <h3 className="text-2xl font-serif font-bold group-hover:text-gold transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-white/40 mt-1 font-serif italic">{article.subtitle}</p>
              </div>
              <p className="text-sm text-white/60 leading-relaxed line-clamp-2 font-light">
                {article.description}
              </p>
              <a 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase border-b border-white/10 pb-1 hover:border-gold transition-colors"
              >
                Read Article <ArrowRight size={12} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Briefcase className="text-gold mx-auto mb-8 w-12 h-12" />
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12 leading-tight">
          从土木工程的物理建造，<br />到 AI 通信的逻辑编排。
        </h2>
        <div className="space-y-6 text-white/60 text-lg leading-relaxed text-left md:text-center max-w-3xl mx-auto font-light">
          <p>
            跨学科的背景赋予了我独特的宏观视角。我习惯将每一个 AI 产品视为一座精密的建筑：底层设施（Infrastructure）决定了其承重极限，而智能逻辑（Agentic Flow）则是流动的空间灵魂。
          </p>
          <p>
            在 Agent 原生思维的趋势下，我致力于构建更具“确定性”的智能体系统，将复杂的技术架构转化为极致的业务价值。
          </p>
        </div>
        <div className="mt-16 flex justify-center gap-8">
          <a href="#" className="text-xs font-bold tracking-[0.3em] uppercase border-b border-gold text-gold pb-2 hover:opacity-70 transition-opacity">
            Resume PDF
          </a>
          <a href="#" className="text-xs font-bold tracking-[0.3em] uppercase border-b border-purple-accent text-purple-accent pb-2 hover:opacity-70 transition-opacity">
            Project Catalog
          </a>
        </div>
      </div>
      
      {/* Background Watermark */}
      <div className="absolute -bottom-10 -right-20 text-[18rem] font-serif font-black text-white/5 select-none pointer-events-none">
        ARCHITECT
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-obsidian py-20 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
        <div className="space-y-4">
          <div className="text-gold font-serif italic text-2xl">Qi Haoyu</div>
          <div className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] leading-relaxed max-w-xs">
            © 2026 Qi Haoyu. Architecting the Intelligence Layer. All rights reserved. <br />
            Built for the era of Agents. <br />
            <span className="mt-2 block hover:text-gold transition-colors cursor-pointer">赣ICP备2026000735号</span>
          </div>
        </div>
        
        <div className="flex flex-col items-start md:items-end gap-6">
          <div className="flex flex-wrap gap-x-10 gap-y-4 justify-start md:justify-end">
            <a href="#" className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] hover:text-gold transition-colors">LinkedIn</a>
            <a href="https://x.com/imqihy" target="_blank" rel="noopener noreferrer" className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] hover:text-gold transition-colors">Twitter / X</a>
            <a href="#" className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] hover:text-gold transition-colors">微信公众号</a>
            <a href="https://github.com/haoyu-qi" target="_blank" rel="noopener noreferrer" className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] hover:text-gold transition-colors">GitHub</a>
          </div>
          <div className="flex flex-wrap gap-x-10 gap-y-4 justify-start md:justify-end">
            <a href="mailto:haoyu-qi@foxmail.com" className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] hover:text-gold transition-colors">haoyu-qi@foxmail.com</a>
            <a href="tel:15879999449" className="text-white/40 text-[0.6875rem] uppercase tracking-[0.05em] hover:text-gold transition-colors">15879999449</a>
          </div>
          <div className="text-gold/60 text-[10px] tracking-widest">
            SHANGHAI / SHENZHEN / REMOTE
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gold z-[60] origin-left"
        style={{ scaleX }}
      />

      <Navbar />
      <main>
        <Hero />
        <Expertise />
        <Projects />
        <Experience />
        <Articles />
        <About />
      </main>
      <Footer />
    </div>
  );
}
