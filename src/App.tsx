import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpenText,
  Github,
  Mail,
  Rss,
  X,
} from 'lucide-react';

type Article = {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  date: string;
  read: string;
  url: string;
};

type Signal = {
  label: string;
  value: string;
  href?: string;
  status: 'LIVE' | 'READY' | 'SOON';
};

type Project = {
  code: string;
  name: string;
  period: string;
  result: string;
};

const ARTICLES: Article[] = [
  {
    id: '01',
    title: '一文读懂 Harness Engineering 的核心内容',
    subtitle: '超越提示与上下文工程的关键',
    tag: 'Agentic Workflow',
    date: '2026.06',
    read: '公众号',
    url: 'https://mp.weixin.qq.com/s/Vf69-DkaVrJ6VgnDMb8hpQ',
  },
  {
    id: '02',
    title: 'GUI已死，CLI当立？终端复兴与 GUI 的"降级"',
    subtitle: 'AI 时代原生软件的演进',
    tag: 'AI Evolution',
    date: '2026.05',
    read: '公众号',
    url: 'https://mp.weixin.qq.com/s/nvS3MMe3Lyw3FuZNaT_dlw',
  },
  {
    id: '03',
    title: 'Clawdbot + Skills：超级个体时代',
    subtitle: 'Claude Skills 重塑生产力曲线',
    tag: 'Workflow',
    date: '2026.04',
    read: '公众号',
    url: 'https://mp.weixin.qq.com/s/aQfUlb-mVpHUc5PXY0iesg',
  },
  {
    id: '04',
    title: '微信封杀、45 亿豪赌与数字自由',
    subtitle: '大模型入口竞争与产品分发重组',
    tag: 'AI Industry',
    date: '2026.02',
    read: '公众号',
    url: 'https://mp.weixin.qq.com/s/UXLqe-nKZ3Q2mN3bs63Omw',
  },
];

const SIGNALS: Signal[] = [
  { label: 'GitHub', value: 'haoyu-qi', href: 'https://github.com/haoyu-qi', status: 'LIVE' },
  { label: 'Twitter / X', value: '@imqihy', href: 'https://x.com/imqihy', status: 'LIVE' },
  { label: 'Email', value: 'haoyu-qi@foxmail.com', href: 'mailto:haoyu-qi@foxmail.com', status: 'READY' },
  { label: 'Website', value: 'qihaoyu.cn', href: 'https://qihaoyu.cn', status: 'LIVE' },
  { label: 'WeChat Official', value: '公众号文章已接入', href: '#writing', status: 'READY' },
  { label: 'Product Notes', value: 'AI 通信与 Agent 架构', href: '#writing', status: 'LIVE' },
  { label: 'Career Log', value: '10 年产品与项目经验', href: '#video', status: 'READY' },
];

const WORK_LINES = [
  '华平 AI 产品线建设',
  'U8 融合通信产品线升级',
  '景德镇重点目标低空防御项目',
  '政企与医疗视频平台项目集',
];

const EXPERIENCES = [
  {
    period: '2024.05 至今',
    company: '华平信息技术股份有限公司',
    role: '产品经理 / 产品部副经理',
    focus: 'U8 融合通信产品线 · AI 产品线建设',
    detail: '负责产品规划、需求定义、定制开发和跨部门推进，主导 AI 架构转型、内部 AI 培训与多模态平台落地。',
  },
  {
    period: '2023.12 - 2024.05',
    company: '深圳惠通 / 华为 PM',
    role: '产品经理 / 华为项目 PM',
    focus: '5G-A 通感一体化标杆项目',
    detail: '作为景德镇运营商业务单人 PM，闭环管理商机孵化、方案汇报、资源协调与项目交付，实现超亿元收入确认。',
  },
  {
    period: '2021.03 - 2023.10',
    company: '神州数码',
    role: '系统工程师 / 区域售前支持',
    focus: '云视频会议与政企融合通信',
    detail: '支撑华中政企、医疗、教育客户，完成重点项目方案汇报、招投标支持、渠道培训与实施协同。',
  },
  {
    period: '2018.03 - 2021.03',
    company: '江西宏达泰和信息技术有限公司',
    role: '技术经理',
    focus: '音视频产品线技术支持',
    detail: '覆盖云视频会议系统、外设设备、显示系统、售前方案、实施交付与售后运维，建立标准化服务体系。',
  },
  {
    period: '2016.09 - 2018.03',
    company: '齐泰古建有限公司',
    role: '项目经理 / 主管',
    focus: '古建雕刻项目与 3D 建模',
    detail: '完成 20 个以上大型古建雕刻项目定位、方案设计、3D 建模和落地管理，沉淀可复用方案库。',
  },
];

const METRICS = [
  { value: '1亿+', label: '5G-A 低空防御标杆项目收入确认' },
  { value: '50%+', label: 'AI Coding 与自动化工作流效率提升' },
  { value: '30%', label: 'AI 转型培训与流程规范效率提升' },
  { value: '20+', label: '医疗、政企、教育音视频项目落地' },
];

const PROJECTS: Project[] = [
  {
    code: 'P01',
    name: '华平 AI 产品线建设',
    period: '2024.05 - 2026.03',
    result: '语音识别、视频分析、态势平台与一键部署能力落地，支撑私有化环境交付。',
  },
  {
    code: 'P02',
    name: 'U8 融合通信产品线升级',
    period: '2024.05 - 2026.03',
    result: '多端交互、端到端语音控制、服务改造与多端应用重构。',
  },
  {
    code: 'P03',
    name: '景德镇重点目标低空防御项目',
    period: '2024.01 - 2024.05',
    result: '5G-A 通感一体、雷达探测与 AI 视频分析融合，形成全国标杆案例。',
  },
  {
    code: 'P04',
    name: '政企与医疗视频平台项目集',
    period: '2021.06 - 2023.10',
    result: '支撑省政协、省法院、医院远程会诊、县域卫健委远程指挥调度等项目。',
  },
];

const KEYWORDS = [
  'AI 产品架构',
  'Agentic Workflow',
  'MCP / Skills',
  'Vibe Coding',
  '多模态视频分析',
  '语音识别',
  '5G-A 通感一体',
  '低空安防',
  '融合通信',
  '政企交付',
];

const CERTS = [
  'PMP 项目管理认证',
  '云视讯中级技术认证',
  '腾讯云从业认证',
  'AWS 云从业认证',
  '腾讯会议认证工程师',
  '罗技协作解决方案专家',
  'POLY 产品顾问专家',
  'AVAYA 售前工程师',
];

const terminalLines = [
  '$ qhy build --reliable-ai-product',
  '10:12:01  reading business context',
  '10:12:02  mapping infrastructure',
  '10:12:03  composing agent workflow',
  '10:12:05  checking delivery risk',
  '10:12:07  writing product narrative',
  '10:12:08  shipping field-ready system',
];

function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (reduce || !('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function useTerminalProgress() {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('');
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const full = terminalLines.join('\n');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let start = 0;
    let active = false;

    const render = (now: number) => {
      if (!active) return;
      if (!start) start = now;
      const elapsed = (now - start) % 7600;
      const pct = Math.min(100, Math.round((elapsed / 6800) * 100));
      setProgress(pct);
      setText(full.slice(0, Math.max(1, Math.floor(full.length * Math.min(1, pct / 92)))));
      frame = requestAnimationFrame(render);
    };

    const run = () => {
      if (reduce) {
        setProgress(100);
        setText(full);
        return;
      }
      if (!active) {
        active = true;
        start = 0;
        frame = requestAnimationFrame(render);
      }
    };

    const stop = () => {
      active = false;
      if (frame) cancelAnimationFrame(frame);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) run();
        else stop();
      },
      { threshold: 0.25 },
    );
    observer.observe(root);

    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  return { rootRef, progress, text };
}

const ArrowLink = ({ href, children }: { href: string; children: string }) => (
  <a className="arrow-link" href={href}>
    {children}
    <ArrowUpRight size={16} strokeWidth={1.7} />
  </a>
);

const Nav = () => (
  <header className="nav">
    <a className="nav__brand" href="#hero">
      Qi
    </a>
    <nav className="nav__links" aria-label="主导航">
      <a href="#about">ABOUT</a>
      <span>·</span>
      <a href="#writing">WRITING</a>
      <span>·</span>
      <a href="#video">EXPERIENCE</a>
      <span>·</span>
      <a href="#build">BUILD</a>
      <span>·</span>
      <a href="#contact">CONTACT</a>
      <b>10Y</b>
      <a href="https://github.com/haoyu-qi" target="_blank" rel="noreferrer" aria-label="GitHub">
        <Github size={17} />
      </a>
    </nav>
  </header>
);

const Chrome = () => (
  <>
    <div className="rail" aria-hidden="true">
      <i />
      <i />
      <i />
    </div>
    <span className="cross cross--tr" aria-hidden="true" />
    <span className="cross cross--bl" aria-hidden="true" />
    <span className="cross cross--br" aria-hidden="true" />
  </>
);

const Hero = () => (
  <section className="hero" id="hero">
    <div className="hero__left">
      <h1 className="hero__wordmark" data-reveal>
        Haoyu
      </h1>
      <div className="hero__lower">
        <p className="kicker" data-reveal>
          <span />
          AI product architecture × field delivery
        </p>
        <p className="hero__slogan" data-reveal>
          10 年产品与项目经验
          <br />
          让 AI 能力从演示走向企业级交付
        </p>
        <div className="hero__metrics" data-reveal>
          {METRICS.slice(0, 2).map((metric) => (
            <div key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </div>
          ))}
        </div>
        <div className="hero__cta" data-reveal>
          <ArrowLink href="#writing">查看文章</ArrowLink>
          <ArrowLink href="#contact">联系我</ArrowLink>
        </div>
      </div>
    </div>
    <div className="hero__right" data-reveal>
      <figure className="portrait">
        <img src="/avatar.jpg" alt="齐浩宇头像" />
        <span className="corner corner--tl" />
        <span className="corner corner--br" />
      </figure>
    </div>
  </section>
);

const About = () => (
  <section className="about" id="about">
    <div className="about__left">
      <h2 data-reveal>About me</h2>
      <div className="about__bio" data-reveal>
        <p>我是齐浩宇，AI 产品经理、产品架构与融合通信项目交付实践者。</p>
        <p>长期服务政企融合通信、5G-A 低空安防与 AI 产品落地场景，具备从行业需求、方案架构、项目交付到产品化沉淀的完整经验。</p>
        <p>近阶段主导 AI 产品线能力建设，推动 AI 能力从演示验证走向私有化、可部署、可运维的企业级系统。</p>
      </div>

      <div className="metric-grid" data-reveal>
        {METRICS.map((metric) => (
          <div key={metric.label}>
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
          </div>
        ))}
      </div>

      <figure className="blueprint" data-reveal>
        <img src="/avatar.jpg" alt="齐浩宇蓝图头像" />
        <span className="bp-ring" />
        <span className="bp-target bp-target--tl" />
        <span className="bp-target bp-target--tr" />
        <span className="bp-target bp-target--bl" />
        <span className="bp-target bp-target--br" />
        <div className="bp-note bp-note--tl">
          <b>PRODUCT ARCHITECT</b>
          <i />
          <span>AI · COMMUNICATION · DELIVERY</span>
        </div>
        <div className="bp-note bp-note--spec">
          <span>SPEC. QHY-001</span>
          <span>FOCUS: AI PRODUCT / AGENT</span>
          <span>FIELD: 5G-A / UC / AV</span>
          <span>METHOD: MCP / RAG / SKILLS</span>
          <span>VALUE: DEPLOYABLE SYSTEM</span>
        </div>
        <div className="bp-note bp-note--tr">ID // QI HAOYU</div>
        <div className="bp-note bp-note--focus">
          <span>FOCUS</span>
          <span>PRODUCT</span>
          <span>ARCHITECTURE</span>
          <span>DELIVERY</span>
        </div>
        <figcaption>N 31° 14′ 00″ &nbsp; E 121° 28′ 00″</figcaption>
      </figure>
    </div>

    <div className="about__right">
      <div className="flow" data-reveal>
        {[
          ['研', 'RESEARCH'],
          ['架', 'ARCHITECT'],
          ['交', 'DELIVER'],
        ].map(([zh, en], index) => (
          <div className="flow__part" key={zh}>
            <div className="flow__node">
              <strong>{zh}</strong>
              <span>{en}</span>
            </div>
            {index < 2 && <i />}
          </div>
        ))}
      </div>

      <div className="signal" data-reveal>
        <div className="signal__head">
          <h3>全平台信号台</h3>
          <span>LIVE / READY</span>
        </div>
        <ul>
          {SIGNALS.map((signal) => {
            const content = (
              <>
                <span className="signal__logo">{signal.label.slice(0, 1)}</span>
                <span className="signal__label">{signal.label}</span>
                <span className="signal__value">{signal.value}</span>
                <span className="signal__bars" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className={`signal__status signal__status--${signal.status.toLowerCase()}`}>
                  {signal.status}
                </span>
              </>
            );
            return (
              <li key={signal.label}>
                {signal.href ? (
                  <a href={signal.href} target={signal.href.startsWith('#') ? undefined : '_blank'} rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div>{content}</div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  </section>
);

const Writing = () => (
  <section className="writing" id="writing">
    <header className="section-head writing__head">
      <h2 data-reveal>Writing</h2>
      <div className="writing__cats" data-reveal>
        <span>写 · WRITE</span>
        <b>公众号已接入</b>
      </div>
    </header>
    <div className="writing__grid">
      <a className="feature-article" href={ARTICLES[0].url} target="_blank" rel="noreferrer" data-reveal>
        <span className="feature-article__visual">
          <BookOpenText size={74} strokeWidth={1.15} />
          <i>01</i>
        </span>
        <div>
          <span>{ARTICLES[0].tag}</span>
          <h3>{ARTICLES[0].title}</h3>
          <p>{ARTICLES[0].subtitle}</p>
          <em>
            阅读全文 <ArrowUpRight size={16} />
          </em>
        </div>
      </a>

      <div className="article-list">
        {ARTICLES.slice(1).map((article) => (
          <a href={article.url} target="_blank" rel="noreferrer" key={article.id} data-reveal>
            <span className="article-list__idx">{article.id}</span>
            <div>
              <h3>{article.title}</h3>
              <p>{article.tag} · {article.date} · {article.read}</p>
            </div>
            <ArrowUpRight size={18} />
          </a>
        ))}
      </div>
    </div>
  </section>
);

const ExperienceSection = () => (
  <section className="video" id="video">
    <div className="video__stage" data-reveal>
      <div className="video__top">
        <span>
          <i />
          CAREER · ONLINE
        </span>
        <span>2016 - 2026 · FIELD LOG</span>
      </div>

      <div className="video__copy video__copy--experience">
        <p className="video__eyebrow">WORK EXPERIENCE</p>
        <h2>从通信现场，到 AI 产品架构。</h2>
        <p>每一段履历都在处理同一个命题：复杂系统如何被理解、组织、产品化并稳定交付。</p>
      </div>

      <div className="experience-reel" data-reveal>
        {EXPERIENCES.map((item, index) => (
          <article className="experience-card" key={item.company}>
            <span className="experience-card__idx">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <p>{item.period}</p>
              <h3>{item.company}</h3>
              <strong>{item.role}</strong>
              <em>{item.focus}</em>
              <span>{item.detail}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="video__player">
        <span>2016</span>
        <i />
        <b>NOW</b>
      </div>
    </div>
    <div className="video__foot">
      <span data-reveal>历 · EXPERIENCE</span>
      <h2 data-reveal>Career</h2>
    </div>
  </section>
);

const Build = () => {
  const { rootRef, progress, text } = useTerminalProgress();

  return (
    <section className="build" id="build">
      <div className="git-map" aria-hidden="true">
        <span>main</span>
        {WORK_LINES.map((line, index) => (
          <p key={line} style={{ top: `${54 + index * 54}px` }}>
            <i />
            <b>{`qhy-${index + 1}`}</b>
            <em>{line}</em>
          </p>
        ))}
      </div>

      <div className="build__left" data-reveal>
        <span>创 · BUILD</span>
        <h2>Build</h2>
        <p>
          <i />
          重点项目与能力栈
        </p>
        <a href="https://github.com/haoyu-qi" target="_blank" rel="noreferrer">
          关注我的 GitHub <Github size={16} /> <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="terminal" ref={rootRef} data-reveal>
        <div className="terminal__bar">
          <i />
          <i />
          <i />
        </div>
        <pre>{text}</pre>
        <div className="terminal__progress">
          <span>v1.0.0 · {progress >= 100 ? 'compiled' : 'compiling...'}</span>
          <b>
            <i style={{ width: `${progress}%` }} />
          </b>
          <em>{progress}%</em>
        </div>
      </div>

      <div className="project-ledger" data-reveal>
        {PROJECTS.map((project) => (
          <article key={project.code}>
            <span>{project.code}</span>
            <div>
              <h3>{project.name}</h3>
              <p>{project.period}</p>
              <em>{project.result}</em>
            </div>
          </article>
        ))}
      </div>

      <div className="measure" aria-hidden="true">
        <span />
        <b>delivery map</b>
        <em>{progress}%</em>
      </div>
    </section>
  );
};

const Contact = () => (
  <section className="contact" id="contact">
    <div className="contact__center">
      <p data-reveal>
        <span />
        GET IN TOUCH / 联系
        <span />
      </p>
      <h2 data-reveal>Let&apos;s talk.</h2>
      <h3 data-reveal>聊聊 AI 产品架构、Agent 工作流、5G-A 低空安防、融合通信或政企项目交付。</h3>
      <strong data-reveal>
        <i />
        当前开放交流与合作
      </strong>
    </div>
    <div className="marquee" aria-hidden="true">
      <div>
        <span>{KEYWORDS.join(' · ')} · </span>
        <span>{KEYWORDS.join(' · ')} · </span>
      </div>
    </div>
    <div className="cert-strip" data-reveal>
      {CERTS.map((cert) => (
        <span key={cert}>{cert}</span>
      ))}
    </div>
    <div className="contact-bar">
      <a href="mailto:haoyu-qi@foxmail.com">
        <span>EMAIL</span>
        <b>haoyu-qi@foxmail.com</b>
        <Mail size={18} />
      </a>
      <a href="https://x.com/imqihy" target="_blank" rel="noreferrer">
        <span>TWITTER / X</span>
        <b>@imqihy</b>
        <X size={18} />
      </a>
      <a href="https://github.com/haoyu-qi" target="_blank" rel="noreferrer">
        <span>GITHUB</span>
        <b>haoyu-qi</b>
        <Github size={18} />
      </a>
      <a href="#writing">
        <span>WECHAT</span>
        <b>公众号文章</b>
        <Rss size={18} />
      </a>
    </div>
    <footer>
      <span>© 2026 Qi Haoyu · 赣ICP备2026000735号</span>
      <a href="#hero">回到顶部 ↑</a>
    </footer>
  </section>
);

export default function App() {
  useReveal();

  return (
    <>
      <Nav />
      <Chrome />
      <main>
        <Hero />
        <About />
        <Writing />
        <ExperienceSection />
        <Build />
        <Contact />
      </main>
    </>
  );
}
