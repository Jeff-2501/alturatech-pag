import React, { useEffect, useRef, useState, useCallback, useMemo } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  ChevronRight, 
  Cpu, 
  ArrowUpRight, 
  Terminal, 
  ShoppingBag, 
  Plus, 
  Minus, 
  Target, 
  Network, 
  Globe, 
  HeartHandshake, 
  Bitcoin, 
  Wallet, 
  Languages,
  Activity,
  Layers,
  Zap,
  Clock,
  Loader2
} from 'lucide-react';
import * as THREE from 'three';

// === CONFIGURACIÓN DE ENLACE DE RESERVAS ===
const SETMORE_URL = "https://alturatech.setmore.com/alturatech";

// --- DICCIONARIO DE IDIOMAS CONGELADO (ENTERPRISE VALUE PRESERVATION) ---
const content = Object.freeze({
  es: {
    nav: {
      manifesto: "Manifiesto",
      services: "Servicios",
      alliances: "Alianzas"
    },
    hero: {
      title1: "El estándar absoluto en",
      title2: "Ingeniería B2B",
      desc: "Desarrollamos infraestructura exclusiva para corporaciones y proyectos visionarios que exigen dominar su sector. Acceso estrictamente por aplicación.",
      btn: "Agendar Consultoría"
    },
    manifesto: {
      title1: "Somos arquitectos de",
      title2: "crecimiento digital.",
      desc: "Creemos que la tecnología sin estrategia es ruido, y el marketing sin datos es suerte. En Altura, fusionamos la creatividad humana con la precisión del código para elevar los estándares de la industria.",
      bold: "Construimos para aquellos decididos a liderar."
    },
    services: {
      tag: "// Capacidades",
      title: "Arsenal Tecnológico",
      items: [
        { 
          title: "Ingeniería de Software", 
          desc: "Desarrollo de infraestructura tecnológica robusta. Diseñamos plataformas y arquitecturas a medida para escalar las operaciones de tu corporación."
        },
        { 
          title: "Media Buying & Arbitraje de Audiencias", 
          desc: "Gestión Estratégica de Capital. No nos limitamos a \"lanzar anuncios\"; administramos su inversión publicitaria como un activo financiero de alto rendimiento. Aplicamos ingeniería de datos para identificar y capturar atención cualificada al costo más competitivo del mercado, transformando cada peso invertido en oportunidades de alta rentabilidad para su empresa."
        },
        { 
          title: "Automatización", 
          desc: "Orquestamos flujos de trabajo e integramos Inteligencia Artificial para automatizar la captación, atención y entrega de tus servicios sin errores humanos."
        }
      ],
      vision: {
        tag: "GovTech & Infraestructura Cívica",
        title: "El Código como motor de la Humanidad",
        desc: "Más allá de rentabilizar negocios de élite, nuestra visión es trascendental. Buscamos aliarnos con gobiernos, ONGs e instituciones públicas para desarrollar proyectos a gran escala. Desde nuestra base en Usme y Bogotá, queremos desplegar infraestructura digital que haga avanzar a Colombia y a la humanidad entera. El código debe resolver problemas reales."
      }
    },
    alliances: {
      title: "Tecnologías y Empresas que confían en nosotros"
    },
    faq: {
      title: "Protocolo de Acceso",
      desc: "Comprende nuestro modelo de trabajo exclusivo, criterios de asociación y tiempos de despliegue tecnológico.",
      items: [
        {
          q: "¿Cómo es el proceso de selección para nuevos clientes?",
          a: "Operamos como una firma boutique con cupos limitados. Debes completar nuestra solicitud de acceso. Nuestros arquitectos digitales evaluarán tu infraestructura actual y, si tu perfil preliminar es adecuado, te contactaremos para una sesión privada."
        },
        {
          q: "¿Qué sucede en la consultoría o sesión de evaluación?",
          a: "No es una llamada de ventas. Es una inmersión técnica de 45 minutos donde evaluamos rigurosamente si tu proyecto cumple con nuestros estándares, visión y valores corporativos. Si existe un encaje mutuo, te presentaremos cómo nuestra ingeniería puede transformar tus métricas."
        },
        {
          q: "¿Qué tipo de corporaciones conforman su portafolio?",
          a: "Nos reservamos el derecho de admisión. Nos asociamos con corporaciones B2B, instituciones, startups con capital semilla y entidades gubernamentales que comprenden que el software es una inversión crítica, no un gasto."
        },
        {
          q: "¿Manejan proyectos de impacto social o GovTech?",
          a: "Sí. Es parte de nuestro núcleo. Destinamos parte de nuestra capacidad operativa anual para diseñar infraestructura digital en colaboración con gobiernos e instituciones que buscan resolver desafíos cívicos y humanos a escala."
        }
      ]
    },
    cta: {
      title1: "LA EXCELENCIA NO SE",
      title2: "VENDE.",
      title3: "SE CONSTRUYE.",
      desc: "Trabajamos exclusivamente con un grupo selecto de empresas al año. Completa la aplicación para evaluar si tu infraestructura está lista para nuestra arquitectura.",
      btn: "Agendar Consultoría",
      note: "Revisión de solicitudes en 24-48 horas. Nos reservamos el derecho de asociación."
    },
    foundation: {
      tag: "Fundación Altura Foundation",
      title: "¿Deseas impactar el mundo real?",
      desc: "Nuestra misión trasciende los negocios de élite. Apoyamos proyectos cívicos y educativos en Usme, Bogotá y toda Colombia. Si deseas unirte a nuestra visión y aportar para que el código transforme realidades, tu donación hace la diferencia.",
      methodsTitle: "Vías de Aporte Directo",
      or: "O Crypto"
    },
    footer: {
      desc: "Altura Tech es una firma de infraestructura digital diseñada para empresas B2B. Te permitimos construir sistemas de ventas automatizados y escalar tu negocio con tecnología de élite. Perfecto para empresas decididas a dominar su mercado.",
      linksTitle: "Enlaces Importantes",
      links: [
        { name: "Políticas de Privacidad", url: "#" },
        { name: "Términos y Condiciones", url: "#" },
        { name: "Shop", url: "#" }
      ],
      socialTitle: "Síguenos",
      socialDesc: "Síguenos en nuestras redes sociales para recibir actualizaciones sobre tecnología B2B y estrategias de escala de alto nivel."
    },
    aiDiagnostic: {
      tag: "// Inteligencia de Auditoría",
      title: "AI Infrastructure Auditor",
      desc: "Nuestra Inteligencia Artificial analiza el software, fugas de automatización y deficiencias en flujos de trabajo de tu empresa para diseñar una estrategia de arquitectura optimizada de forma inmediata.",
      fields: {
        name: "Tu Nombre Completo",
        role: "¿Qué cargo tienes en la empresa?",
        company: "Nombre de tu Empresa",
        model: "¿A qué se dedica tu negocio o qué vendes? (Ej: Servicios a otras empresas, venta de software, etc.)",
        bottleneck: "¿Qué proceso o tarea te quita más tiempo o te cuesta más resolver en este momento?",
        tools: "¿Qué programas, aplicaciones o herramientas usan en su día a día? (Ej: WhatsApp, Excel, un CRM)",
        btn: "Iniciar Auditoría Computacional"
      },
      loading: [
        "Iniciando análisis de flujos de trabajo...",
        "Calculando fugas de rendimiento computacional...",
        "Estructurando propuesta de base de datos...",
        "Formateando reporte corporativo final..."
      ],
      results: {
        readiness: "Madurez Digital",
        opportunities: "Fugas e Integraciones detectadas",
        architecture: "Arquitectura Propuesta por Altura",
        analysis: "Evaluación Crítica",
        timeSaved: "Ahorro Estimado de Horas Semanales",
        actionBtn: "Agendar Consultoría de Diagnóstico"
      }
    }
  },
  en: {
    nav: {
      manifesto: "Manifesto",
      services: "Services",
      alliances: "Alliances"
    },
    hero: {
      title1: "The absolute standard in",
      title2: "B2B Engineering",
      desc: "We develop exclusive infrastructure for corporations and visionary projects that demand to dominate their sector. Access strictly by application.",
      btn: "Schedule Consulting"
    },
    manifesto: {
      title1: "We are architects of",
      title2: "digital growth.",
      desc: "We believe technology without strategy is noise, and marketing without data is luck. At Altura, we merge human creativity with code precision to raise industry standards.",
      bold: "We build for those determined to lead."
    },
    services: {
      tag: "// Capabilities",
      title: "Technological Arsenal",
      items: [
        { 
          title: "Software Engineering", 
          desc: "Development of robust technological infrastructure. We design custom platforms and architectures to scale your corporate operations."
        },
        { 
          title: "Media Buying & Audience Arbitrage", 
          desc: "Strategic Capital Management. We don't just 'run ads'; we manage your advertising investment as a high-yield financial asset. We apply data engineering to identify and capture qualified attention at the most competitive market cost, transforming every dollar invested into high-profit opportunities for your company."
        },
        { 
          title: "Automation", 
          desc: "We orchestrate workflows and integrate Artificial Intelligence to automate the acquisition, support, and delivery of your services without human errors."
        }
      ],
      vision: {
        tag: "GovTech & Civic Infrastructure",
        title: "Code as an Engine for Humanity",
        desc: "Beyond making elite businesses profitable, our vision is transcendental. We seek to partner with governments, NGOs, and public institutions to develop large-scale projects. From our base in Usme and Bogotá, we want to deploy digital infrastructure that advances Colombia and all of humanity. Code must solve real problems."
      }
    },
    alliances: {
      title: "Technologies and Companies that trust us"
    },
    faq: {
      title: "Access Protocol",
      desc: "Understand our exclusive working model, partnership criteria, and technological deployment timelines.",
      items: [
        {
          q: "What is the selection process for new clients?",
          a: "We operate as a boutique firm with limited slots. You must complete our access application. Our digital architects will evaluate your current infrastructure, and if your preliminary profile is suitable, we will contact you for a private session."
        },
        {
          q: "What happens in the consulting or evaluation session?",
          a: "It's not a sales call. It's a 45-minute technical deep dive where we rigorously evaluate if your project meets our standards, vision, and corporate values. If there is a mutual fit, we will show you how our engineering can transform your metrics."
        },
        {
          q: "What kind of corporations make up your portfolio?",
          a: "We reserve the right of admission. We partner with B2B corporations, institutions, seed-stage startups, and government entities that understand software is a critical investment, not an expense."
        },
        {
          q: "Do you handle social impact or GovTech projects?",
          a: "Yes. It's part of our core. We allocate part of our annual operational capacity to design digital infrastructure in collaboration with governments and institutions seeking to solve civic and human challenges at scale."
        }
      ]
    },
    cta: {
      title1: "EXCELLENCE IS NOT",
      title2: "SOLD.",
      title3: "IT IS BUILT.",
      desc: "We work exclusively with a select group of companies per year. Complete the application to evaluate if your infrastructure is ready for our architecture.",
      btn: "Schedule Consulting",
      note: "Application review in 24-48 hours. We reserve the right of partnership."
    },
    foundation: {
      tag: "Altura Foundation",
      title: "Do you want to impact the real world?",
      desc: "Our mission transcends elite business. We support civic and educational projects in Usme, Bogotá, and all of Colombia. If you want to join our vision and contribute so that code transforms realities, your donation makes a difference.",
      methodsTitle: "Direct Contribution Channels",
      or: "Or Crypto"
    },
    footer: {
      desc: "Altura Tech is a digital infrastructure agency designed for B2B companies. We enable you to build automated sales systems and scale your business with elite technology. Perfect for companies determined to dominate their market.",
      linksTitle: "Important Links",
      links: [
        { name: "Privacy Policies", url: "#" },
        { name: "Terms and Conditions", url: "#" },
        { name: "Shop", url: "#" }
      ],
      socialTitle: "Follow Us",
      socialDesc: "Follow us on our social networks to receive updates on B2B technology and high-level scaling strategies."
    },
    aiDiagnostic: {
      tag: "// Audit Intelligence",
      title: "AI Infrastructure Auditor",
      desc: "Our Artificial Intelligence analyzes your company's software stack, automation leaks, and workflow bottlenecks to design an optimized architecture strategy instantly.",
      fields: {
        name: "Your Full Name",
        role: "What is your role or position in the company?",
        company: "Company Name",
        model: "How does your business work or what do you sell? (e.g., B2B services, software, e-commerce)",
        bottleneck: "What process or task takes up most of your time or is hardest to solve right now?",
        tools: "What software, programs, or apps do you use daily? (e.g., WhatsApp, Excel, a CRM)",
        btn: "Initiate Computational Audit"
      },
      loading: [
        "Analyzing operational workflows...",
        "Calculating computational leakages...",
        "Structuring database suggestions...",
        "Formatting final corporate diagnostic report..."
      ],
      results: {
        readiness: "Digital Readiness",
        opportunities: "Identified Bottlenecks & Opportunities",
        architecture: "Proposed Altura Architecture",
        analysis: "Critical Assessment",
        timeSaved: "Estimated Weekly Hours Saved",
        actionBtn: "Schedule Diagnostic Consulting"
      }
    }
  }
});

// --- COMPONENTE DE NAVEGACIÓN ---
const Navbar = React.memo(({ lang, setLang }) => {
  const [scrolled, setScrolled] = useState(false);
  const t = content[lang].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 px-6 md:px-12 h-24 flex items-center justify-between transition-all duration-300 ${scrolled ? 'bg-[#0B0C10]/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`}>
      <div className="flex items-center gap-3">
        <span className="font-['League_Spartan',sans-serif] font-black text-2xl tracking-tighter text-white uppercase select-none cursor-default">
          ALTURA TECH
        </span>
      </div>
      
      <div className="hidden lg:flex items-center gap-10 font-['DM_Sans',sans-serif] text-[#C5C6C7] text-xs uppercase tracking-[0.2em]">
        <a href="#manifiesto" className="hover:text-[#66FCF1] transition-colors">{t.manifesto}</a>
        <a href="#servicios" className="hover:text-[#66FCF1] transition-colors">{t.services}</a>
        <a href="#ai-auditor" className="hover:text-[#66FCF1] transition-colors text-[#66FCF1] flex items-center gap-1.5 font-bold">
          <Zap size={12} className="animate-pulse" /> AI Auditor
        </a>
        <a href="#alianzas" className="hover:text-[#66FCF1] transition-colors">{t.alliances}</a>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        <button 
          onClick={() => setLang(prev => prev === 'es' ? 'en' : 'es')}
          className="flex items-center gap-2 text-[#C5C6C7] hover:text-[#66FCF1] transition-colors font-['DM_Sans',sans-serif] text-xs uppercase tracking-[0.2em]"
          title="Cambiar idioma / Change language"
        >
          <Languages size={16} />
          <span className="font-bold">{lang === 'es' ? 'ENG' : 'ESP'}</span>
        </button>
      </div>
    </nav>
  );
});

// --- HERO 3D (VANILLA THREE.JS CON RECOLECTOR DE BASURA ESTRICTO) ---
const Hero3D = React.memo(({ lang }) => {
  const mountRef = useRef(null);
  const t = content[lang].hero;

  useEffect(() => {
    if (!mountRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 10;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    scene.add(ambientLight);
    
    const pinkLight = new THREE.PointLight(0xff007f, 4, 30);
    pinkLight.position.set(0, 5, 2);
    scene.add(pinkLight);

    const cyanLight = new THREE.PointLight(0x66FCF1, 4, 30);
    cyanLight.position.set(-5, -2, 5);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0x8A2BE2, 3, 30);
    purpleLight.position.set(5, -5, -2);
    scene.add(purpleLight);

    const mainGroup = new THREE.Group();
    const baseTargetX = window.innerWidth > 1024 ? 3 : 0; 
    mainGroup.position.x = baseTargetX;
    scene.add(mainGroup);

    // 1. ESTRELLAS / ESPACIO PROFUNDO
    const starsGeo = new THREE.BufferGeometry();
    const starsCount = 3000;
    const starsPos = new Float32Array(starsCount * 3);
    for(let i=0; i<starsCount*3; i+=3) {
      starsPos[i] = (Math.random() - 0.5) * 60;
      starsPos[i+1] = (Math.random() - 0.5) * 60;
      starsPos[i+2] = (Math.random() - 0.5) * 60;
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPos, 3));
    const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.03, transparent: true, opacity: 0.6 });
    const starsMesh = new THREE.Points(starsGeo, starsMat);
    mainGroup.add(starsMesh);

    // 2. NUBE DE GEOMETRÍA ABSTRACTA
    const cloudGroup = new THREE.Group();
    mainGroup.add(cloudGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.5, 1);
    const coreMat = new THREE.MeshStandardMaterial({ 
      color: 0x0B0C10, 
      wireframe: true, 
      emissive: 0xff007f, 
      emissiveIntensity: 0.4 
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cloudGroup.add(coreMesh);

    const coreSolidMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.2 });
    const coreSolidMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.4, 0), coreSolidMat);
    cloudGroup.add(coreSolidMesh);

    const fragments = [];
    const fragmentCount = 35;
    for(let i = 0; i < fragmentCount; i++) {
      const geo = Math.random() > 0.5 
        ? new THREE.TetrahedronGeometry(Math.random() * 0.6 + 0.2, 0)
        : new THREE.OctahedronGeometry(Math.random() * 0.5 + 0.2, 0);
      
      const mat = new THREE.MeshStandardMaterial({
        color: Math.random() > 0.5 ? 0x66FCF1 : 0x8A2BE2,
        wireframe: Math.random() > 0.4,
        transparent: true,
        opacity: 0.8,
        metalness: 0.5
      });
      
      const frag = new THREE.Mesh(geo, mat);
      const radius = 2 + Math.random() * 3.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      frag.position.x = radius * Math.sin(phi) * Math.cos(theta);
      frag.position.y = radius * Math.sin(phi) * Math.sin(theta);
      frag.position.z = radius * Math.cos(phi);
      
      frag.userData = {
        rx: (Math.random() - 0.5) * 0.02,
        ry: (Math.random() - 0.5) * 0.02,
        rz: (Math.random() - 0.5) * 0.02,
        floatSpeed: Math.random() * 1.5 + 0.5,
        initialY: frag.position.y
      };
      
      fragments.push(frag);
      cloudGroup.add(frag);
    }

    // 3. ONDAS INFERIORES
    const waveGeo = new THREE.PlaneGeometry(40, 40, 60, 60);
    const waveMat = new THREE.PointsMaterial({ 
      color: 0x66FCF1, 
      size: 0.04, 
      transparent: true, 
      opacity: 0.4 
    });
    const waveMesh = new THREE.Points(waveGeo, waveMat);
    waveMesh.rotation.x = -Math.PI / 2;
    waveMesh.position.y = -4; 
    mainGroup.add(waveMesh);

    let targetX = baseTargetX; 
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const onDocumentMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      
      targetX = baseTargetX + (mouseX * 4); 
      targetY = (mouseY * 3);
    };
    document.addEventListener('mousemove', onDocumentMouseMove, { passive: true });

    const onWindowResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onWindowResize, { passive: true });

    const clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mainGroup.position.x += (targetX - mainGroup.position.x) * 0.03;
      mainGroup.position.y += (targetY - mainGroup.position.y) * 0.03;
      
      mainGroup.rotation.y += (mouseX * 0.3 - mainGroup.rotation.y) * 0.05;
      mainGroup.rotation.x += (-mouseY * 0.3 - mainGroup.rotation.x) * 0.05;

      coreMesh.rotation.y += 0.005;
      coreMesh.rotation.x += 0.002;
      coreSolidMesh.rotation.y -= 0.004;

      fragments.forEach(f => {
        f.rotation.x += f.userData.rx;
        f.rotation.y += f.userData.ry;
        f.rotation.z += f.userData.rz;
        f.position.y = f.userData.initialY + Math.sin(elapsedTime * f.userData.floatSpeed) * 0.3;
      });

      const positions = waveGeo.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        const x = positions[i];
        const y = positions[i + 1];
        positions[i + 2] = Math.sin(x * 0.3 + elapsedTime * 1.5) * 0.8 + Math.cos(y * 0.3 + elapsedTime * 1.2) * 0.8;
      }
      waveGeo.attributes.position.needsUpdate = true;
      starsMesh.rotation.y = elapsedTime * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      window.removeEventListener('resize', onWindowResize);
      if (mountRef.current && renderer.domElement.parentNode) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      
      starsGeo.dispose(); starsMat.dispose();
      coreGeo.dispose(); coreMat.dispose();
      coreSolidMat.dispose();
      waveGeo.dispose(); waveMat.dispose();
      fragments.forEach(f => {
        f.geometry.dispose();
        f.material.dispose();
      });
    };
  }, []);

  return (
    <section className="relative w-full h-screen bg-[#05050A] overflow-hidden flex items-center">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-[#ff007f]/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-1/4 w-[40%] h-[60%] bg-[#66FCF1]/10 blur-[180px] rounded-full" />
        <div className="absolute top-1/3 left-[-10%] w-[40%] h-[40%] bg-[#8A2BE2]/15 blur-[150px] rounded-full" />
      </div>

      <div ref={mountRef} className="absolute inset-0 z-10 pointer-events-auto" />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 pointer-events-none">
        <div className="w-full lg:w-[55%] pt-10 pointer-events-auto">
          <h1 className="animate-fade-in-up opacity-0 font-['League_Spartan',sans-serif] text-5xl md:text-7xl lg:text-[5rem] font-bold text-white uppercase leading-[0.95] mb-6 tracking-tighter drop-shadow-2xl">
            {t.title1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-300 to-[#ff007f]">
              {t.title2}
            </span>
          </h1>

          <p className="animate-fade-in-up delay-200 opacity-0 font-['DM_Sans',sans-serif] text-[#C5C6C7] text-lg md:text-xl max-w-lg mb-10 leading-relaxed drop-shadow-md">
            {t.desc}
          </p>

          <div className="animate-fade-in-up delay-400 opacity-0 flex flex-wrap gap-5">
            <a href={SETMORE_URL} target="_blank" rel="noopener noreferrer" className="relative group overflow-hidden px-8 py-4 bg-gradient-to-r from-[#8A2BE2] to-[#ff007f] font-bold font-['League_Spartan',sans-serif] text-white text-lg uppercase tracking-wider rounded flex items-center gap-3 transition-all hover:scale-105 shadow-[0_0_25px_rgba(255,0,127,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff007f] to-[#66FCF1] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -inset-1 bg-gradient-to-r from-[#8A2BE2] to-[#66FCF1] blur opacity-30 group-hover:opacity-60 transition duration-500 group-hover:duration-200" />
              <span className="relative flex items-center gap-2">
                {t.btn} <Sparkles size={18} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
});

// --- MANIFIESTO ---
const Manifesto = React.memo(({ lang }) => {
  const t = content[lang].manifesto;
  return (
    <section id="manifiesto" className="py-24 px-6 md:px-12 bg-[#05050A] border-t border-white/5 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 h-1/2 bg-[#66FCF1]/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="flex items-center justify-center gap-2 text-[#66FCF1] mb-8 font-mono text-sm tracking-widest opacity-70">
          <Terminal size={16} />
          <span>root@altura:~$ cat manifesto.txt</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-['League_Spartan',sans-serif] font-bold text-white uppercase leading-tight mb-8">
          {t.title1} <br className="hidden md:block"/>
          {t.title2}
        </h2>
        <p className="font-['DM_Sans',sans-serif] text-[#C5C6C7] text-lg md:text-2xl leading-relaxed">
          {t.desc} 
          <br/><br/>
          <span className="text-white font-bold">{t.bold}</span>
        </p>
      </div>
    </section>
  );
});

// --- SERVICIOS ---
const Services = React.memo(({ lang }) => {
  const t = content[lang].services;
  
  const icons = useMemo(() => [
    <Cpu className="text-[#66FCF1]" key="cpu" />,
    <Target className="text-[#66FCF1]" key="target" />,
    <Network className="text-[#66FCF1]" key="network" />
  ], []);

  return (
    <section id="servicios" className="py-24 px-6 md:px-12 max-w-7xl mx-auto z-20 relative">
      <div className="mb-16 md:text-center">
        <h2 className="text-[#66FCF1] font-mono text-sm mb-4 uppercase tracking-[0.3em] opacity-70">{t.tag}</h2>
        <h3 className="text-white text-4xl md:text-5xl font-['League_Spartan',sans-serif] font-bold uppercase">{t.title}</h3>
      </div>

      <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
        {t.items.map((s, i) => (
          <div key={i} className="group p-6 lg:p-8 bg-[#C5C6C7]/5 border border-white/10 rounded-xl hover:border-[#66FCF1]/50 transition-all backdrop-blur-sm relative overflow-hidden flex flex-col items-center text-center h-full">
            <div className="mb-6 bg-[#0B0C10] w-16 h-16 flex items-center justify-center rounded-2xl border border-white/5 group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(102,252,241,0.2)] transition-all duration-300 shrink-0">
              {React.cloneElement(icons[i], { size: 32 })}
            </div>
            <h4 className="text-white text-[1.25rem] lg:text-xl font-['League_Spartan',sans-serif] font-bold mb-4 uppercase tracking-tight">{s.title}</h4>
            <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] text-sm lg:text-base leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity flex-grow">{s.desc}</p>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#66FCF1]/5 rounded-tl-full translate-x-16 translate-y-16 blur-2xl group-hover:bg-[#66FCF1]/20 transition-all pointer-events-none" />
          </div>
        ))}

        <div className="md:col-span-3 mt-4 group p-8 lg:p-12 bg-gradient-to-br from-[#8A2BE2]/10 to-[#66FCF1]/5 border border-[#8A2BE2]/30 rounded-xl hover:border-[#ff007f]/50 transition-all backdrop-blur-md relative overflow-hidden flex flex-col md:flex-row items-center gap-8">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[loading_2s_infinite] pointer-events-none" />
          
          <div className="flex-shrink-0 bg-[#0B0C10] w-20 h-20 flex items-center justify-center rounded-2xl border border-[#8A2BE2]/40 shadow-[0_0_30px_rgba(138,43,226,0.3)] group-hover:scale-105 transition-all duration-500 z-10">
            <Globe className="text-[#ff007f]" size={40} />
          </div>
          
          <div className="flex-1 z-10 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-[#ff007f] mb-3 font-mono text-xs uppercase tracking-widest font-bold">
              <span className="w-2 h-2 rounded-full bg-[#ff007f] animate-pulse"></span>
              {t.vision.tag}
            </div>
            <h4 className="text-white text-3xl font-['League_Spartan',sans-serif] font-bold mb-4 uppercase tracking-tighter">
              {t.vision.title}
            </h4>
            <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] leading-relaxed text-lg opacity-90">
              {t.vision.desc}
            </p>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff007f]/10 rounded-bl-full translate-x-20 -translate-y-20 blur-3xl group-hover:bg-[#ff007f]/20 transition-all" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#66FCF1]/10 rounded-tr-full -translate-x-10 translate-y-10 blur-2xl transition-all" />
        </div>
      </div>
    </section>
  );
});

// --- CUSTOM CORE HOOK FOR AI DIAGNOSTIC BUSINESS LOGIC ---
const useAiAuditor = (lang, translation) => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [auditReport, setAuditReport] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let interval;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % translation.loading.length);
      }, 2500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isLoading, translation.loading.length]);

  const runAudit = useCallback(async (formData) => {
    const { name, role, company, model, bottleneck, tools } = formData;
    if (!name || !role || !company || !model || !bottleneck || !tools) return;

    setIsLoading(true);
    setErrorMessage('');
    setAuditReport(null);

    const systemInstructionPrompt = `Act as the Chief Technology Officer and Principal Enterprise Architect at Altura Tech. Your goal is to provide a highly technical, completely realistic, and value-packed B2B architecture audit. Analyze the provided company and representative details and return a structured assessment highlighting automation leaks, custom software solutions, and estimated leverage. Address the user directly using their name and position in a highly professional, high-ticket manner. Be concise, extremely professional, and avoid generic marketing advice; focus on engineering, databases, integrations, APIs, and media buying capital management.
    Respond strictly in ${lang === 'es' ? 'Spanish' : 'English'}.
    You MUST output valid JSON structure match exactly the schema provided.`;

    const userPrompt = `Generate a diagnostic report for the following business profile:
    - Sender Name: ${name}
    - Role/Position: ${role}
    - Company Name: ${company}
    - Business Model: ${model}
    - Bottleneck: ${bottleneck}
    - Current Tools/Tech Stack: ${tools}
    `;

    const payload = {
      contents: [{ parts: [{ text: userPrompt }] }],
      systemInstruction: {
        parts: [{ text: systemInstructionPrompt }]
      },
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            analysis: { type: "STRING" },
            opportunities: {
              type: "ARRAY",
              items: { type: "STRING" }
            },
            architecture: { type: "STRING" },
            readinessScore: { type: "NUMBER" },
            timeSaved: { type: "STRING" }
          },
          required: ["analysis", "opportunities", "architecture", "readinessScore", "timeSaved"]
        }
      }
    };

    const fetchWithRetry = async (url, options, retries = 3, delay = 1000) => {
      try {
        const res = await fetch(url, options);
        if (!res.ok) {
          if (res.status === 429 && retries > 0) {
            await new Promise((resolve) => setTimeout(resolve, delay));
            return fetchWithRetry(url, options, retries - 1, delay * 2);
          }
          throw new Error(`API status ${res.status}`);
        }
        return res;
      } catch (err) {
        if (retries > 0) {
          await new Promise((resolve) => setTimeout(resolve, delay));
          return fetchWithRetry(url, options, retries - 1, delay * 2);
        }
        throw err;
      }
    };

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY || "";
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

      const response = await fetchWithRetry(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      
      if (rawText) {
        const parsedReport = JSON.parse(rawText);
        setAuditReport(parsedReport);

        // === TELEGRAM BOT DISPATCH PIPELINE ===
        const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
        const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
        
        if (botToken && chatId) {
          const textMessage = `🚨 <b>NUEVO LEAD EN ALTURA TECH</b> 🚨\n\n` +
                              `👤 <b>Nombre:</b> ${name}\n` +
                              `💼 <b>Cargo:</b> ${role}\n` +
                              `🏢 <b>Empresa:</b> ${company}\n` +
                              `📊 <b>Modelo:</b> ${model}\n` +
                              `⚠️ <b>Cuello de Botella:</b> ${bottleneck}\n` +
                              `🛠️ <b>Herramientas:</b> ${tools}\n\n` +
                              `🤖 <b>ANÁLISIS DE IA ALTURA:</b>\n` +
                              `📈 <b>Score de Madurez:</b> ${parsedReport.readinessScore}%\n` +
                              `⏱️ <b>Tiempo Estimado de Ahorro:</b> ${parsedReport.timeSaved}\n\n` +
                              `📝 <b>Análisis Crítico:</b>\n${parsedReport.analysis}\n\n` +
                              `🏗️ <b>Arquitectura Propuesta:</b>\n${parsedReport.architecture}`;
          try {
            await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                chat_id: chatId,
                text: textMessage,
                parse_mode: 'HTML'
              })
            });
          } catch (tgErr) {
            console.error("Error dispatching Telegram webhook alert:", tgErr);
          }
        }
      } else {
        throw new Error("No payload content resolved.");
      }
    } catch (error) {
      console.error("Gemini API computation failure:", error);
      setErrorMessage(
        lang === 'es' 
          ? "La conexión con el núcleo neural falló. Reintentando de manera asíncrona..." 
          : "Audit neural connection throttled. Retrying asynchronously..."
      );
    } finally {
      setIsLoading(false);
    }
  }, [lang, translation.loading.length]);

  return { isLoading, loadingStep, auditReport, errorMessage, runAudit, setAuditReport };
};

// --- SECCIÓN: AUDITOR DE IA (CORE DIAGNÓSTICO) ---
const AIDiagnosticCore = ({ lang }) => {
  const t = content[lang].aiDiagnostic;
  
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [company, setCompany] = useState('');
  const [model, setModel] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [tools, setTools] = useState('');

  const { isLoading, loadingStep, auditReport, errorMessage, runAudit, setAuditReport } = useAiAuditor(lang, t);

  const handleSubmit = (e) => {
    e.preventDefault();
    runAudit({ name, role, company, model, bottleneck, tools });
  };

  const handleReset = () => {
    setAuditReport(null);
    setName('');
    setRole('');
    setCompany('');
    setModel('');
    setBottleneck('');
    setTools('');
  };

  return (
    <section id="ai-auditor" className="py-24 px-6 md:px-12 bg-[#05050A] border-t border-white/5 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-[#ff007f]/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute right-[-10%] top-10 w-1/4 h-1/3 bg-[#66FCF1]/5 blur-[150px] rounded-full pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-[#66FCF1] mb-4 font-mono text-xs uppercase tracking-widest font-bold">
              <Zap size={14} className="animate-bounce" />
              <span>{t.tag}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-['League_Spartan',sans-serif] font-bold text-white uppercase mb-6 leading-none tracking-tighter">
              {t.title}
            </h2>
            <p className="font-['DM_Sans',sans-serif] text-[#C5C6C7] text-lg leading-relaxed mb-8 opacity-90">
              {t.desc}
            </p>
            
            <div className="border border-white/10 bg-[#C5C6C7]/5 rounded-xl p-6 hidden lg:block backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-4 border-b border-white/5 pb-3">
                <Activity size={18} className="text-[#66FCF1] animate-pulse" />
                <span className="font-mono text-xs text-white/60 uppercase tracking-widest">ALTURA DATA FLOW MODEL</span>
              </div>
              <div className="space-y-3 font-mono text-xs text-[#C5C6C7]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#66FCF1]" />
                  <span>NODE_A: CLIENT_MODEL_ANALYSIS [COMPLETED]</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8A2BE2]" />
                  <span>NODE_B: GEMINI_COGNITIVE_PIPELINE [STANDBY]</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff007f]" />
                  <span>NODE_C: AUTOMATED_ROI_CALCULATION [STANDBY]</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#C5C6C7]/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden shadow-[0_0_50px_rgba(102,252,241,0.02)]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#66FCF1]/5 rounded-bl-full translate-x-12 -translate-y-12 blur-2xl" />
            
            {!auditReport && !isLoading && (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold font-mono uppercase tracking-widest text-white/70">{t.fields.name}</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej: Juan Pérez"
                      className="w-full px-4 py-3 bg-[#0B0C10] border border-white/10 rounded text-white focus:outline-none focus:border-[#66FCF1] transition-colors font-sans"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold font-mono uppercase tracking-widest text-white/70">{t.fields.role}</label>
                    <input 
                      type="text" 
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      placeholder="Ej: Gerente, CEO, Director"
                      className="w-full px-4 py-3 bg-[#0B0C10] border border-white/10 rounded text-white focus:outline-none focus:border-[#66FCF1] transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold font-mono uppercase tracking-widest text-white/70">{t.fields.company}</label>
                    <input 
                      type="text" 
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Nombre de tu Empresa"
                      className="w-full px-4 py-3 bg-[#0B0C10] border border-white/10 rounded text-white focus:outline-none focus:border-[#66FCF1] transition-colors font-sans"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold font-mono uppercase tracking-widest text-white/70">{t.fields.model}</label>
                    <input 
                      type="text" 
                      required
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="Ej: SaaS B2B, Logística, Consultoría"
                      className="w-full px-4 py-3 bg-[#0B0C10] border border-white/10 rounded text-white focus:outline-none focus:border-[#66FCF1] transition-colors font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold font-mono uppercase tracking-widest text-white/70">{t.fields.bottleneck}</label>
                  <textarea 
                    required
                    rows="2"
                    value={bottleneck}
                    onChange={(e) => setBottleneck(e.target.value)}
                    placeholder="Ej: Tareas manuales y cotizaciones por WhatsApp uno por uno..."
                    className="w-full px-4 py-3 bg-[#0B0C10] border border-white/10 rounded text-white focus:outline-none focus:border-[#66FCF1] transition-colors font-sans resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold font-mono uppercase tracking-widest text-white/70">{t.fields.tools}</label>
                  <input 
                    type="text" 
                    required
                    value={tools}
                    onChange={(e) => setTools(e.target.value)}
                    placeholder="Ej: WhatsApp, Excel, un CRM"
                    className="w-full px-4 py-3 bg-[#0B0C10] border border-white/10 rounded text-white focus:outline-none focus:border-[#66FCF1] transition-colors font-sans"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full relative group overflow-hidden px-6 py-4 bg-gradient-to-r from-[#8A2BE2] to-[#ff007f] font-bold font-['League_Spartan',sans-serif] text-white uppercase tracking-wider rounded flex items-center justify-center gap-3 transition-all hover:scale-[1.02] shadow-[0_0_20px_rgba(255,0,127,0.2)]"
                >
                  <span className="relative flex items-center gap-2">
                    {t.fields.btn} <Zap size={16} />
                  </span>
                </button>
              </form>
            )}

            {isLoading && (
              <div className="py-16 flex flex-col items-center justify-center text-center animate-fade-in-up">
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-[#66FCF1]/20 blur-xl rounded-full animate-ping" />
                  <div className="w-16 h-16 rounded-full border-2 border-t-[#66FCF1] border-[#8A2BE2] animate-spin flex items-center justify-center">
                    <Loader2 size={24} className="text-[#66FCF1] animate-pulse" />
                  </div>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#66FCF1] animate-pulse">
                  {t.loading[loadingStep]}
                </p>
              </div>
            )}

            {errorMessage && (
              <div className="p-4 bg-red-900/10 border border-red-500/20 text-red-200 text-xs font-mono rounded text-center mb-4">
                {errorMessage}
                <button 
                  onClick={() => setAuditReport(null)} 
                  className="block mt-2 text-white/60 hover:text-white underline mx-auto"
                >
                  Reintentar Formulario
                </button>
              </div>
            )}

            {auditReport && (
              <div className="space-y-6 animate-fade-in-up">
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-white/10 bg-[#0B0C10] p-4 rounded-xl flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-[#66FCF1] font-mono text-xs uppercase tracking-widest opacity-80 mb-2">
                      <Activity size={14} />
                      <span>{t.results.readiness}</span>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-['League_Spartan',sans-serif] font-black text-white">
                        {auditReport.readinessScore}%
                      </span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded mt-2 overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-[#8A2BE2] to-[#66FCF1] h-full"
                        style={{ width: `${auditReport.readinessScore}%` }}
                      />
                    </div>
                  </div>

                  <div className="border border-white/10 bg-[#0B0C10] p-4 rounded-xl flex flex-col justify-between">
                    <div className="flex items-center gap-2 text-[#ff007f] font-mono text-xs uppercase tracking-widest opacity-80 mb-2">
                      <Clock size={14} />
                      <span>{t.results.timeSaved}</span>
                    </div>
                    <span className="text-xl md:text-2xl font-['League_Spartan',sans-serif] font-bold text-white leading-tight">
                      {auditReport.timeSaved}
                    </span>
                  </div>
                </div>

                <div className="border border-white/5 bg-[#0B0C10] p-5 rounded-xl">
                  <div className="text-[#66FCF1] font-mono text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Terminal size={14} />
                    <span>{t.results.analysis}</span>
                  </div>
                  <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] text-sm leading-relaxed">
                    {auditReport.analysis}
                  </p>
                </div>

                <div className="border border-white/5 bg-[#0B0C10] p-5 rounded-xl">
                  <div className="text-white font-mono text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                    <Layers size={14} className="text-[#8A2BE2]" />
                    <span>{t.results.opportunities}</span>
                  </div>
                  <ul className="space-y-2">
                    {auditReport.opportunities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#C5C6C7]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ff007f] mt-1.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/5 bg-[#0B0C10] p-5 rounded-xl">
                  <div className="text-white font-mono text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                    <Cpu size={14} className="text-[#66FCF1]" />
                    <span>{t.results.architecture}</span>
                  </div>
                  <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] text-sm leading-relaxed">
                    {auditReport.architecture}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <a 
                    href={SETMORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-[#8A2BE2] to-[#ff007f] text-white py-3.5 px-6 font-['League_Spartan',sans-serif] font-bold uppercase tracking-wider rounded text-center text-sm hover:scale-[1.02] shadow-[0_0_20px_rgba(255,0,127,0.2)] transition-all flex items-center justify-center gap-2"
                  >
                    {t.results.actionBtn} <ArrowUpRight size={16} />
                  </a>
                  <button 
                    onClick={handleReset}
                    className="px-6 py-3.5 border border-white/10 text-xs uppercase font-mono tracking-widest rounded hover:bg-white/5 transition-colors"
                  >
                    {lang === 'es' ? 'Nueva Auditoría' : 'New Audit'}
                  </button>
                </div>

              </div>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};

// --- ALIANZAS ---
const Alliances = React.memo(({ lang }) => {
  const t = content[lang].alliances;
  
  const partners = useMemo(() => [
    "GOOGLE CLOUD", "AWS", "META PARTNER", "STRIPE", "VERCEL", 
    "SHOPIFY PLUS", "HUBSPOT", "ZAPIER", "OPENAI", "FIGMA"
  ], []);

  const marqueeItems = useMemo(() => [...partners, ...partners], [partners]);

  return (
    <section id="alianzas" className="py-20 border-y border-white/5 bg-[#05050A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center mb-10">
        <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] text-xs uppercase tracking-[0.4em] opacity-50">
          {t.title}
        </p>
      </div>
      
      <div className="relative flex w-full overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#05050A] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#05050A] to-transparent z-10 pointer-events-none" />
        
        <div className="flex animate-[marquee_40s_linear_infinite] whitespace-nowrap items-center">
          {marqueeItems.map((item, index) => (
            <div 
              key={index} 
              className="mx-12 text-2xl md:text-4xl font-bold font-['League_Spartan',sans-serif] tracking-tighter text-white opacity-20 hover:opacity-100 hover:text-[#66FCF1] transition-all duration-300 cursor-default"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

// --- FAQ ---
const FAQ = React.memo(({ lang }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const t = content[lang].faq;

  const handleToggle = useCallback((i) => {
    setOpenIndex(prev => prev === i ? null : i);
  }, []);

  return (
    <section id="faq" className="py-24 px-6 md:px-12 max-w-4xl mx-auto relative z-10">
      <div className="mb-16 md:text-center">
        <h2 className="text-4xl md:text-6xl font-['League_Spartan',sans-serif] font-bold text-white uppercase drop-shadow-[0_4px_10px_rgba(102,252,241,0.15)] mb-6">
          {t.title}
        </h2>
        <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] text-lg opacity-80 max-w-2xl mx-auto">
          {t.desc}
        </p>
      </div>

      <div className="space-y-4">
        {t.items.map((faq, i) => (
          <div 
            key={i} 
            className="border border-white/10 bg-[#C5C6C7]/5 rounded-xl overflow-hidden transition-all duration-300 hover:border-[#66FCF1]/30 backdrop-blur-sm"
          >
            <button 
              className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none group"
              onClick={() => handleToggle(i)}
            >
              <span className={`font-['League_Spartan',sans-serif] font-bold text-xl transition-colors ${openIndex === i ? 'text-[#66FCF1]' : 'text-white group-hover:text-[#66FCF1]'}`}>
                {faq.q}
              </span>
              <div className={`flex-shrink-0 ml-4 transition-all duration-300 ${openIndex === i ? 'text-[#66FCF1] rotate-180' : 'text-white opacity-50 group-hover:text-[#66FCF1] group-hover:opacity-100'}`}>
                {openIndex === i ? <Minus size={24} /> : <Plus size={24} />}
              </div>
            </button>
            <div 
              className={`px-6 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === i ? 'max-h-48 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <p className="font-['DM_Sans',sans-serif] text-[#C5C6C7] leading-relaxed text-lg">
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
});

// --- CTA FINAL ---
const FinalCTA = React.memo(({ lang }) => {
  const t = content[lang].cta;
  return (
    <section id="contacto" className="py-32 px-6 max-w-5xl mx-auto text-center relative z-20 bg-[#05050A]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#ff007f]/10 blur-[150px] rounded-full pointer-events-none" />
      
      <h2 className="text-5xl md:text-[5.5rem] font-['League_Spartan',sans-serif] font-bold text-white uppercase mb-8 relative z-10 leading-[0.9] tracking-tighter">
        {t.title1} <br />
        {t.title2} <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8A2BE2] to-[#ff007f]">{t.title3}</span>
      </h2>
      
      <p className="text-[#C5C6C7] text-xl mb-12 max-w-2xl mx-auto relative z-10 font-['DM_Sans',sans-serif] opacity-80">
        {t.desc}
      </p>
      
      <a 
        href={SETMORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 bg-gradient-to-r from-[#8A2BE2] to-[#ff007f] text-white px-12 py-6 font-black text-2xl uppercase font-['League_Spartan',sans-serif] rounded shadow-[0_0_30px_rgba(255,0,127,0.3)] hover:shadow-[0_0_50px_rgba(102,252,241,0.6)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 mx-auto w-full md:w-auto inline-flex text-center"
      >
        {t.btn} <ArrowUpRight size={28} />
      </a>
      <p className="mt-6 text-[#C5C6C7] text-sm font-mono opacity-50 relative z-10">{t.note}</p>
    </section>
  );
});

// --- SECCIÓN: FUNDACIÓN ALTURA ---
const FoundationBanner = React.memo(({ lang }) => {
  const t = content[lang].foundation;
  return (
    <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto relative z-20">
      <div className="bg-gradient-to-r from-[#8A2BE2]/10 to-[#ff007f]/10 border border-[#ff007f]/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 backdrop-blur-md relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#ff007f]/10 rounded-bl-full translate-x-20 -translate-y-20 blur-3xl pointer-events-none transition-all duration-700 group-hover:bg-[#ff007f]/20" />

        <div className="flex-1 text-center md:text-left z-10">
          <div className="flex items-center justify-center md:justify-start gap-2 text-[#ff007f] mb-3 font-mono text-xs uppercase tracking-widest font-bold">
            <HeartHandshake size={16} />
            <span>{t.tag}</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-['League_Spartan',sans-serif] font-bold text-white uppercase mb-4 tracking-tighter">
            {t.title}
          </h3>
          <p className="text-[#C5C6C7] font-['DM_Sans',sans-serif] text-base md:text-lg max-w-2xl leading-relaxed">
            {t.desc}
          </p>
        </div>

        <div className="z-10 flex-shrink-0 w-full md:w-[320px] flex flex-col gap-4">
          <h4 className="text-[#C5C6C7] text-xs font-bold uppercase tracking-[0.2em] font-mono mb-1 text-center md:text-left opacity-70">
            {t.methodsTitle}
          </h4>
          
          <button className="w-full px-6 py-4 bg-gradient-to-r from-[#003087] to-[#0079C1] text-white font-bold font-['DM_Sans',sans-serif] text-sm rounded-lg flex items-center justify-between transition-all shadow-[0_0_15px_rgba(0,121,193,0.3)] hover:shadow-[0_0_25px_rgba(0,121,193,0.6)] hover:-translate-y-1">
            <span className="flex items-center gap-2">
              <span className="font-black text-lg italic">PayPal</span>
            </span>
            <ArrowUpRight size={18} className="opacity-70" />
          </button>

          <div className="flex items-center gap-3 opacity-50">
            <div className="h-px bg-white/20 flex-1"></div>
            <span className="text-white text-[10px] uppercase tracking-widest font-mono">{t.or}</span>
            <div className="h-px bg-white/20 flex-1"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="group flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg hover:border-[#F7931A] hover:bg-[#F7931A]/10 transition-all hover:-translate-y-1">
              <Bitcoin size={18} className="text-[#F7931A] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs font-mono tracking-wider">BTC</span>
            </button>
            <button className="group flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 text-white rounded-lg hover:border-[#627EEA] hover:bg-[#627EEA]/10 transition-all hover:-translate-y-1">
              <Wallet size={18} className="text-[#627EEA] group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs font-mono tracking-wider">ETH/USDT</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
});

// --- COMPONENTE FOOTER ---
const Footer = React.memo(({ lang }) => {
  const t = content[lang].footer;
  return (
    <footer className="border-t border-white/10 pt-20 pb-8 px-6 md:px-12 bg-[#05050A] relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        {/* Columna Izquierda: Logo y Descripción */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="font-['League_Spartan',sans-serif] font-black text-3xl tracking-tighter text-white uppercase select-none cursor-default">
              ALTURA TECH
            </span>
          </div>
          <p className="font-['DM_Sans',sans-serif] text-[#C5C6C7] text-sm leading-relaxed pr-0 md:pr-4">
            {t.desc}
          </p>
        </div>

        {/* Columna Central: Enlaces Importantes */}
        <div className="md:px-8">
          <h4 className="text-white font-bold mb-6 font-['League_Spartan',sans-serif] text-lg tracking-wider uppercase">{t.linksTitle}</h4>
          <ul className="space-y-3 font-['DM_Sans',sans-serif] text-[#C5C6C7] text-sm">
            {t.links.map((link, idx) => (
              <li key={idx}><a href={link.url} className="hover:text-[#66FCF1] transition-colors">{link.name}</a></li>
            ))}
          </ul>
        </div>

        {/* Columna Derecha: Redes Sociales */}
        <div>
          <h4 className="text-white font-bold mb-6 font-['League_Spartan',sans-serif] text-lg tracking-wider uppercase">{t.socialTitle}</h4>
          <div className="flex flex-wrap gap-4 mb-6">
            
            {/* LinkedIn Custom SVG inline */}
            <a href="#" className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-[#0B0C10] hover:bg-[#66FCF1] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(102,252,241,0.5)] transition-all">
              <svg className="w-[22px] h-[22px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            
            {/* Instagram Custom SVG inline */}
            <a href="#" className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-[#0B0C10] hover:bg-[#66FCF1] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(102,252,241,0.5)] transition-all">
              <svg className="w-[22px] h-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            
            <a href="#" title="Nuestra Tienda" className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center text-[#0B0C10] hover:bg-[#66FCF1] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(102,252,241,0.5)] transition-all">
              <ShoppingBag size={22} />
            </a>
          </div>
          <p className="font-['DM_Sans',sans-serif] text-[#C5C6C7] text-sm leading-relaxed">
            {t.socialDesc}
          </p>
        </div>
        
      </div>

      <div className="border-t border-white/10 pt-8 mt-8 text-center">
        <p className="text-[#C5C6C7] text-sm font-['DM_Sans',sans-serif]">
          © 2026 ALTURA AGENCY
        </p>
      </div>
    </footer>
  );
});

// --- APPLICATION MAIN CONTROLLER (SENIOR-LEVEL ENGINE) ---
export default function App() {
  const [lang, setLang] = useState('es');

  return (
    <div className="bg-[#05050A] text-white selection:bg-[#66FCF1] selection:text-[#0B0C10] min-h-screen font-['DM_Sans',sans-serif] scroll-smooth">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght=0,400;0,500;0,700;1,400&family=League+Spartan:wght@400;500;700;900&display=swap');
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); } 
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        .delay-200 { animation-delay: 0.2s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-600 { animation-delay: 0.6s; }
        
        html { scroll-behavior: smooth; }
      `}} />

      <Navbar lang={lang} setLang={setLang} />
      <main>
        <Hero3D lang={lang} />
        <Manifesto lang={lang} />
        <Services lang={lang} />
        <AIDiagnosticCore lang={lang} />
        <Alliances lang={lang} />
        <FAQ lang={lang} />
        <FinalCTA lang={lang} />
        <FoundationBanner lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}